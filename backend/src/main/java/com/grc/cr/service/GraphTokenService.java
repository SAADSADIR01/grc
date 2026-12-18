package com.grc.cr.service;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.annotation.PostConstruct;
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
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;

/**
 * Gestion du token OAuth2 Microsoft Graph.
 *
 * Mode DELEGATED (prioritaire) : refresh_token → access_token
 *   Utilisé quand integration.outlook.refresh-token est configuré.
 *   Endpoint : /common (supporte les comptes personnels hotmail/outlook.com).
 *   Cas d'usage : aucune licence M365, calendrier personnel hotmail.
 *
 * Mode APP (fallback) : client_credentials → access_token
 *   Nécessite une licence Exchange Online. Échouera sans licence M365.
 */
@Service
@Slf4j
public class GraphTokenService {

    // /consumers = comptes personnels Microsoft uniquement (hotmail, outlook.com, live.com)
    private static final String TOKEN_COMMON = "https://login.microsoftonline.com/consumers/oauth2/v2.0/token";
    private static final String TOKEN_ORG    = "https://login.microsoftonline.com/%s/oauth2/v2.0/token";

    @Value("${integration.outlook.client-id}")
    private String clientId;

    @Value("${integration.outlook.client-secret}")
    private String clientSecret;

    @Value("${integration.outlook.tenant-id}")
    private String tenantId;

    @Value("${integration.outlook.redirect-uri:http://localhost:8081/api/auth/microsoft/callback}")
    private String redirectUri;

    @Value("${integration.outlook.refresh-token:}")
    private String configuredRefreshToken;

    private final RestTemplate restTemplate;

    // ── Cache access token ──────────────────────────────────────────────────
    private String  cachedAccessToken;
    private Instant tokenExpiresAt = Instant.MIN;

    // ── Refresh token courant (peut être mis à jour au runtime) ────────────
    private volatile String currentRefreshToken;

    public GraphTokenService(@Qualifier("graphRestTemplate") RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @PostConstruct
    public void init() {
        if (configuredRefreshToken != null && !configuredRefreshToken.isBlank()) {
            currentRefreshToken = configuredRefreshToken;
            log.info("Graph → Mode DELEGATED activé (refresh_token configuré)");
        } else {
            log.warn("Graph → Aucun refresh_token configuré. Mode client_credentials utilisé."
                   + " Lancez GET /api/auth/microsoft pour obtenir un refresh_token.");
        }
    }

    /** Indique si le mode délégué est actif (refresh_token disponible). */
    public boolean isDelegatedMode() {
        return currentRefreshToken != null && !currentRefreshToken.isBlank();
    }

    /** Retourne un access token valide (depuis le cache ou renouvelé). */
    public synchronized String getAccessToken() {
        if (cachedAccessToken != null && Instant.now().isBefore(tokenExpiresAt)) {
            return cachedAccessToken;
        }
        return isDelegatedMode() ? fetchByRefreshToken() : fetchByClientCredentials();
    }

    /**
     * Appelé par GraphAuthController après l'échange du code d'autorisation.
     * Met à jour le refresh_token en mémoire sans redémarrage.
     */
    public synchronized void updateTokens(String accessToken, String refreshToken, long expiresIn) {
        if (refreshToken != null && !refreshToken.isBlank()) {
            currentRefreshToken = refreshToken;
            log.info("Graph → refresh_token mis à jour en mémoire");
        }
        cachedAccessToken = accessToken;
        tokenExpiresAt    = Instant.now().plusSeconds(expiresIn - 60);
        log.info("Graph → access_token mis à jour, expire dans {}s", expiresIn);
    }

    // ── Fetch via refresh_token (mode DELEGATED — comptes personnels) ──────

    private String fetchByRefreshToken() {
        log.info("Graph → Renouvellement access_token via refresh_token (mode DELEGATED)");

        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("grant_type",    "refresh_token");
        form.add("client_id",     clientId);
        form.add("client_secret", clientSecret);
        form.add("refresh_token", currentRefreshToken);
        form.add("scope",         "https://graph.microsoft.com/Calendars.ReadWrite offline_access");

        return callTokenEndpoint(TOKEN_COMMON, form, true);
    }

    // ── Fetch via client_credentials (mode APP — requiert licence M365) ───

    private String fetchByClientCredentials() {
        log.warn("Graph → Mode client_credentials (nécessite licence Exchange Online)");

        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("grant_type",    "client_credentials");
        form.add("client_id",     clientId);
        form.add("client_secret", clientSecret);
        form.add("scope",         "https://graph.microsoft.com/.default");

        return callTokenEndpoint(String.format(TOKEN_ORG, tenantId), form, false);
    }

    // ── Appel HTTP commun ──────────────────────────────────────────────────

    private String callTokenEndpoint(String url, MultiValueMap<String, String> form, boolean saveRefreshToken) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        try {
            ResponseEntity<TokenResponse> resp = restTemplate.postForEntity(
                    url, new HttpEntity<>(form, headers), TokenResponse.class);

            TokenResponse body = resp.getBody();
            if (body == null || body.accessToken == null) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                        "Réponse token Microsoft vide.");
            }

            cachedAccessToken = body.accessToken;
            tokenExpiresAt    = Instant.now().plusSeconds(body.expiresIn - 60);

            // Le serveur peut émettre un nouveau refresh_token (rotation)
            if (saveRefreshToken && body.refreshToken != null) {
                currentRefreshToken = body.refreshToken;
                log.warn("Graph → refresh_token ROTATÉ — mettez à jour application.yml avant tout redémarrage :\n"
                       + "integration.outlook.refresh-token: {}", body.refreshToken);
            }

            log.info("Graph → token obtenu, expire dans {}s", body.expiresIn);
            return cachedAccessToken;

        } catch (HttpClientErrorException e) {
            String body = e.getResponseBodyAsString();
            log.error("Graph → échec token {} : {}", e.getStatusCode(), body);

            if (e.getStatusCode().value() == 400 && body.contains("invalid_grant")) {
                currentRefreshToken = null; // refresh_token expiré, réinitialiser
                log.warn("Graph → refresh_token invalide/expiré. Relancez GET /api/auth/microsoft");
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                        "Refresh token Microsoft expiré. Relancez l'authentification : GET /api/auth/microsoft");
            }
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                    "Impossible d'obtenir le token Microsoft Graph : " + body, e);
        }
    }

    /** URL de redirection pour le flow Authorization Code. */
    public String getRedirectUri()  { return redirectUri; }
    public String getClientId()     { return clientId; }
    public String getClientSecret() { return clientSecret; }

    // ── DTO réponse token ─────────────────────────────────────────────────

    @Data
    static class TokenResponse {
        @JsonProperty("access_token")  String accessToken;
        @JsonProperty("refresh_token") String refreshToken;
        @JsonProperty("expires_in")    long   expiresIn;
        @JsonProperty("token_type")    String tokenType;
    }
}
