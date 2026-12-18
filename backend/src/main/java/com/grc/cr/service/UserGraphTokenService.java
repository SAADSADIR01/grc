package com.grc.cr.service;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.grc.cr.entity.User;
import com.grc.cr.repository.UserRepository;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Gestion des tokens Microsoft Graph par utilisateur.
 * Chaque chargé d'affaires s'authentifie une fois via /api/auth/microsoft?userId={id}.
 * Son refresh_token est stocké en base (User.microsoftRefreshToken).
 * Son access_token est mis en cache mémoire avec expiration.
 */
@Service
@Slf4j
public class UserGraphTokenService {

    // /common supporte les comptes org (onmicrosoft.com) ET personnels
    private static final String TOKEN_URL =
            "https://login.microsoftonline.com/common/oauth2/v2.0/token";

    @Value("${integration.outlook.client-id}")
    private String clientId;

    @Value("${integration.outlook.client-secret}")
    private String clientSecret;

    @Value("${integration.outlook.redirect-uri}")
    private String redirectUri;

    private final UserRepository userRepository;
    private final RestTemplate   restTemplate;

    // Cache en mémoire : userId → (accessToken, expiresAt)
    private final Map<Long, TokenEntry> cache = new ConcurrentHashMap<>();

    public UserGraphTokenService(UserRepository userRepository,
                                 @Qualifier("graphRestTemplate") RestTemplate restTemplate) {
        this.userRepository = userRepository;
        this.restTemplate   = restTemplate;
    }

    /**
     * Retourne un access_token valide pour cet utilisateur.
     * Lance IllegalStateException si l'utilisateur n'a pas encore authentifié son compte Microsoft.
     */
    public String getAccessTokenForUser(User user) {
        String refreshToken = user.getMicrosoftRefreshToken();
        if (refreshToken == null || refreshToken.isBlank()) {
            throw new IllegalStateException(
                    "L'utilisateur " + user.getEmail() + " n'a pas lié son compte Microsoft. "
                  + "Lancez GET /api/auth/microsoft?userId=" + user.getId());
        }

        TokenEntry entry = cache.get(user.getId());
        if (entry != null && Instant.now().isBefore(entry.expiresAt)) {
            return entry.accessToken;
        }

        return fetchNewToken(user, refreshToken);
    }

    /** Vérifie si l'utilisateur a déjà lié son compte Microsoft. */
    public boolean hasToken(User user) {
        return user.getMicrosoftRefreshToken() != null
            && !user.getMicrosoftRefreshToken().isBlank();
    }

    /**
     * Appelé par GraphAuthController après le callback OAuth2.
     * Sauvegarde le refresh_token en base et met le cache à jour.
     */
    public void updateTokenForUser(Long userId, String accessToken,
                                   String refreshToken, long expiresIn) {
        cache.put(userId, new TokenEntry(accessToken, Instant.now().plusSeconds(expiresIn - 60)));

        userRepository.findById(userId).ifPresent(user -> {
            if (refreshToken != null && !refreshToken.isBlank()) {
                user.setMicrosoftRefreshToken(refreshToken);
            }
            // Récupérer l'email du compte Microsoft via /me
            String msEmail = fetchMicrosoftEmail(accessToken);
            if (msEmail != null) {
                user.setMicrosoftEmail(msEmail);
                log.info("Graph User → compte Microsoft lié : userId={} → {}", userId, msEmail);
            }
            userRepository.save(user);
        });
    }

    /** Appel GET /me pour obtenir l'email du compte Microsoft authentifié. */
    private String fetchMicrosoftEmail(String accessToken) {
        try {
            org.springframework.http.HttpHeaders h = new org.springframework.http.HttpHeaders();
            h.setBearerAuth(accessToken);
            h.setAccept(java.util.List.of(org.springframework.http.MediaType.APPLICATION_JSON));

            @SuppressWarnings("unchecked")
            org.springframework.http.ResponseEntity<java.util.Map> resp = restTemplate.exchange(
                    "https://graph.microsoft.com/v1.0/me?$select=mail,userPrincipalName",
                    org.springframework.http.HttpMethod.GET,
                    new org.springframework.http.HttpEntity<>(h),
                    java.util.Map.class);

            java.util.Map<?, ?> body = resp.getBody();
            if (body == null) return null;
            // mail peut être null pour les comptes perso → fallback sur userPrincipalName
            String mail = (String) body.get("mail");
            return mail != null ? mail : (String) body.get("userPrincipalName");
        } catch (Exception e) {
            log.warn("Graph User → Impossible de récupérer l'email Microsoft : {}", e.getMessage());
            return null;
        }
    }

    public String getClientId()    { return clientId; }
    public String getClientSecret(){ return clientSecret; }
    public String getRedirectUri() { return redirectUri; }

    // ── Renouvellement via refresh_token ──────────────────────────────────

    private String fetchNewToken(User user, String refreshToken) {
        log.info("Graph User → Renouvellement token pour userId={} ({})",
                user.getId(), user.getEmail());

        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("grant_type",    "refresh_token");
        form.add("client_id",     clientId);
        form.add("client_secret", clientSecret);
        form.add("refresh_token", refreshToken);
        form.add("scope",         "https://graph.microsoft.com/Calendars.ReadWrite offline_access");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        try {
            ResponseEntity<TokenResponse> resp = restTemplate.postForEntity(
                    TOKEN_URL, new HttpEntity<>(form, headers), TokenResponse.class);

            TokenResponse body = resp.getBody();
            if (body == null || body.accessToken == null) {
                throw new IllegalStateException("Réponse token vide pour userId=" + user.getId());
            }

            cache.put(user.getId(),
                    new TokenEntry(body.accessToken, Instant.now().plusSeconds(body.expiresIn - 60)));

            // Rotation du refresh_token
            if (body.refreshToken != null) {
                user.setMicrosoftRefreshToken(body.refreshToken);
                userRepository.save(user);
                log.debug("Graph User → refresh_token rotaté pour userId={}", user.getId());
            }

            log.info("Graph User → token obtenu pour userId={}, expire dans {}s",
                    user.getId(), body.expiresIn);
            return body.accessToken;

        } catch (HttpClientErrorException e) {
            String errorBody = e.getResponseBodyAsString();
            log.error("Graph User → échec token userId={} : {} — {}",
                    user.getId(), e.getStatusCode(), errorBody);

            if (e.getStatusCode().value() == 400 && errorBody.contains("invalid_grant")) {
                user.setMicrosoftRefreshToken(null);
                userRepository.save(user);
                log.warn("Graph User → refresh_token invalide pour userId={}. Re-authentification requise.", user.getId());
                throw new IllegalStateException(
                        "Refresh token expiré pour " + user.getEmail()
                      + ". Relancez GET /api/auth/microsoft?userId=" + user.getId());
            }
            throw new IllegalStateException("Erreur token Microsoft pour userId=" + user.getId() + " : " + errorBody, e);
        }
    }

    // ── Structures internes ───────────────────────────────────────────────

    private record TokenEntry(String accessToken, Instant expiresAt) {}

    @Data
    static class TokenResponse {
        @JsonProperty("access_token")  String accessToken;
        @JsonProperty("refresh_token") String refreshToken;
        @JsonProperty("expires_in")    long   expiresIn;
    }
}
