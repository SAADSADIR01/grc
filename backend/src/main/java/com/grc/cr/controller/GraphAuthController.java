package com.grc.cr.controller;

import com.grc.cr.entity.User;
import com.grc.cr.repository.UserRepository;
import com.grc.cr.service.GraphTokenService;
import com.grc.cr.service.UserGraphTokenService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.List;

/**
 * Flow Authorization Code Microsoft pour obtenir un refresh_token.
 *
 * Étape 1 : GET /api/auth/microsoft
 *   → Redirige vers la page de login Microsoft (compte personnel hotmail/outlook.com).
 *
 * Étape 2 : GET /api/auth/microsoft/callback?code=...
 *   → Échange le code contre access_token + refresh_token.
 *   → Affiche le refresh_token → à copier dans application.yml.
 *
 * Ces endpoints sont publics (non protégés par Keycloak).
 * À DÉSACTIVER en production ou à restreindre par IP.
 *
 * ─── Prérequis Azure Portal ──────────────────────────────────────────────
 * 1. App Registration → Authentication → Redirect URIs :
 *    Ajouter  http://localhost:8081/api/auth/microsoft/callback
 * 2. App Registration → Authentication → Supported account types :
 *    "Accounts in any organizational directory AND personal Microsoft accounts"
 * 3. API Permissions → Add Delegated → Calendars.ReadWrite + offline_access → Grant consent
 */
@RestController
@RequestMapping("/api/auth/microsoft")
@Slf4j
public class GraphAuthController {

    // /consumers = comptes personnels Microsoft uniquement (hotmail, outlook.com, live.com)
    // /common    = org + personnel (nécessite aussi l'option "personal accounts" dans Entra)
    private static final String AUTH_URL =
            "https://login.microsoftonline.com/consumers/oauth2/v2.0/authorize";
    private static final String TOKEN_URL =
            "https://login.microsoftonline.com/consumers/oauth2/v2.0/token";
    private static final String SCOPES =
            "https://graph.microsoft.com/Calendars.ReadWrite offline_access";

    private final GraphTokenService     tokenService;
    private final UserGraphTokenService userTokenService;
    private final UserRepository        userRepository;
    private final RestTemplate          restTemplate;

    public GraphAuthController(GraphTokenService tokenService,
                               UserGraphTokenService userTokenService,
                               UserRepository userRepository,
                               RestTemplate restTemplate) {
        this.tokenService     = tokenService;
        this.userTokenService = userTokenService;
        this.userRepository   = userRepository;
        this.restTemplate     = restTemplate;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // GET /api/auth/microsoft/users
    // Page HTML : liste tous les chargés avec statut Microsoft + bouton Lier
    // ─────────────────────────────────────────────────────────────────────────
    @GetMapping("/users")
    public ResponseEntity<String> usersPage(
            @RequestParam(required = false) Long linked) {
        List<User> users = userRepository.findByEnabled(true);

        StringBuilder rows = new StringBuilder();
        for (User u : users) {
            boolean isLinked = u.getMicrosoftRefreshToken() != null
                            && !u.getMicrosoftRefreshToken().isBlank();
            String msEmail = u.getMicrosoftEmail() != null ? u.getMicrosoftEmail() : "";
            String status = isLinked
                ? "<span class='linked'>✅ Lié</span><br><small style='color:#374151'>" + msEmail + "</small>"
                : "<span class='notlinked'>❌ Non lié</span>";
            String btn = isLinked
                ? "<a class='btn-relink' href='/api/auth/microsoft?userId=" + u.getId() + "'>🔄 Relancer</a>"
                : "<a class='btn-link'   href='/api/auth/microsoft?userId=" + u.getId() + "'>🔗 Lier</a>";
            String nom    = u.getNom()    != null ? u.getNom()    : "";
            String prenom = u.getPrenom() != null ? u.getPrenom() : "";
            String email  = u.getEmail()  != null ? u.getEmail()  : "(sans email)";
            rows.append("<tr>")
                .append("<td>").append(u.getId()).append("</td>")
                .append("<td>").append(prenom).append(" ").append(nom).append("</td>")
                .append("<td>").append(email).append("</td>")
                .append("<td>").append(status).append("</td>")
                .append("<td>").append(btn).append("</td>")
                .append("</tr>");
        }

        String banner = (linked != null)
            ? "<div class='banner'>✅ Compte Microsoft lié avec succès pour l'utilisateur #" + linked + " !</div>"
            : "";

        String html = "<!DOCTYPE html><html><head><meta charset='UTF-8'>"
            + "<title>Liaison Calendrier Outlook</title>"
            + "<style>"
            + "body{font-family:sans-serif;max-width:900px;margin:40px auto;padding:20px}"
            + "h1{color:#1e3a5f;font-size:1.4rem;margin-bottom:4px}"
            + "p.sub{color:#6b7280;margin-top:0;margin-bottom:20px;font-size:.9rem}"
            + "table{width:100%;border-collapse:collapse}"
            + "th{background:#1e3a5f;color:#fff;padding:10px 12px;text-align:left;font-weight:600}"
            + "td{padding:9px 12px;border-bottom:1px solid #e5e7eb}"
            + "tr:hover td{background:#f9fafb}"
            + ".linked{color:#16a34a;font-weight:600}"
            + ".notlinked{color:#dc2626;font-weight:600}"
            + ".btn-link{background:#2563eb;color:#fff;padding:5px 14px;border-radius:5px;"
            +            "text-decoration:none;font-size:.85rem}"
            + ".btn-link:hover{background:#1d4ed8}"
            + ".btn-relink{background:#6b7280;color:#fff;padding:5px 14px;border-radius:5px;"
            +              "text-decoration:none;font-size:.85rem}"
            + ".btn-relink:hover{background:#4b5563}"
            + ".banner{background:#dcfce7;border:1px solid #16a34a;color:#15803d;"
            +          "padding:12px 16px;border-radius:6px;margin-bottom:16px;font-weight:600}"
            + "</style></head><body>"
            + banner
            + "<h1>Liaison Calendrier Outlook — Chargés d'Affaires</h1>"
            + "<p class='sub'>Cliquez sur <strong>Lier</strong> puis connectez-vous avec le compte "
            + "Microsoft (@kanedunnllashotmail.onmicrosoft.com) du chargé concerné.</p>"
            + "<table><thead><tr>"
            + "<th>ID</th><th>Nom</th><th>Email</th><th>Statut</th><th>Action</th>"
            + "</tr></thead><tbody>" + rows + "</tbody></table>"
            + "</body></html>";

        return ResponseEntity.ok().contentType(MediaType.TEXT_HTML).body(html);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // GET /api/auth/microsoft?userId={id}
    //   userId = ID de l'utilisateur GRC (chargé d'affaires) dans la base
    //   Sans userId → flux global (refresh_token dans application.yml)
    // ─────────────────────────────────────────────────────────────────────────
    @GetMapping
    public void initiateAuth(@RequestParam(required = false) Long userId,
                             HttpServletResponse response) throws IOException {
        String redirectUri = encode(tokenService.getRedirectUri());
        String scope       = encode(SCOPES);
        // state encode l'userId pour le retrouver au callback
        String state = userId != null ? "user_" + userId : "global";

        String authUrl = AUTH_URL
                + "?client_id="     + tokenService.getClientId()
                + "&response_type=code"
                + "&redirect_uri="  + redirectUri
                + "&scope="         + scope
                + "&response_mode=query"
                + "&prompt=select_account"
                + "&state="         + encode(state);

        log.info("Graph Auth → Redirection (state={}) vers Microsoft", state);
        response.sendRedirect(authUrl);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // GET /api/auth/microsoft/callback?code=...
    // Reçoit le code d'autorisation, échange contre les tokens,
    // met à jour GraphTokenService, affiche le refresh_token.
    // ─────────────────────────────────────────────────────────────────────────
    @GetMapping("/callback")
    public ResponseEntity<String> callback(
            @RequestParam(required = false) String code,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String error,
            @RequestParam(value = "error_description", required = false) String errorDescription) {

        if (error != null) {
            log.error("Graph Auth → Erreur Microsoft : {} — {}", error, errorDescription);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .contentType(MediaType.TEXT_HTML)
                    .body(errorPage(error, errorDescription));
        }

        if (code == null || code.isBlank()) {
            return ResponseEntity.badRequest().body("Paramètre 'code' manquant dans le callback.");
        }

        // Extraire l'userId depuis state
        Long userId = null;
        if (state != null && state.startsWith("user_")) {
            try { userId = Long.parseLong(state.substring(5)); }
            catch (NumberFormatException ignored) {}
        }

        log.info("Graph Auth → Code reçu, échange en cours (state={})...", state);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("grant_type",    "authorization_code");
        form.add("client_id",     tokenService.getClientId());
        form.add("client_secret", tokenService.getClientSecret());
        form.add("code",          code);
        form.add("redirect_uri",  tokenService.getRedirectUri());
        form.add("scope",         SCOPES);

        // Pour les comptes org (onmicrosoft.com), utiliser /common
        String tokenEndpoint = (userId != null)
                ? "https://login.microsoftonline.com/common/oauth2/v2.0/token"
                : TOKEN_URL;

        try {
            ResponseEntity<java.util.Map> resp = restTemplate.postForEntity(
                    tokenEndpoint, new HttpEntity<>(form, headers), java.util.Map.class);

            java.util.Map<?, ?> body = resp.getBody();
            if (body == null) {
                return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body("Réponse vide de Microsoft.");
            }

            String accessToken  = (String) body.get("access_token");
            String refreshToken = (String) body.get("refresh_token");
            Object expiresInObj = body.get("expires_in");
            long   expiresIn    = expiresInObj instanceof Number n ? n.longValue() : 3600L;

            if (refreshToken == null) {
                return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                        .body("Aucun refresh_token reçu. Vérifiez que 'offline_access' est dans les scopes.");
            }

            if (userId != null) {
                // Flux par utilisateur → stocker en base puis retour à la page de gestion
                userTokenService.updateTokenForUser(userId, accessToken, refreshToken, expiresIn);
                log.info("Graph Auth → Token lié à userId={}", userId);
                // Redirect vers la page liste avec message de succès
                return ResponseEntity.status(HttpStatus.FOUND)
                        .header("Location", "/api/auth/microsoft/users?linked=" + userId)
                        .build();
            } else {
                // Flux global → stocker dans GraphTokenService (application.yml)
                tokenService.updateTokens(accessToken, refreshToken, expiresIn);
                log.info("Graph Auth → Token global stocké en mémoire.");
                return ResponseEntity.ok().contentType(MediaType.TEXT_HTML)
                        .body(successPage(refreshToken));
            }

        } catch (HttpClientErrorException e) {
            log.error("Graph Auth → Échec échange code : {} — {}", e.getStatusCode(), e.getResponseBodyAsString());
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body("Échec échange code : " + e.getResponseBodyAsString());
        }
    }

    // ── Pages HTML de réponse ─────────────────────────────────────────────

    private String successPageUser(Long userId, String refreshToken) {
        return "<!DOCTYPE html><html><head><meta charset='UTF-8'>"
             + "<title>Compte Microsoft lié</title>"
             + "<style>body{font-family:sans-serif;max-width:700px;margin:40px auto;padding:20px}"
             + ".ok{color:#16a34a;font-size:1.3rem;font-weight:bold}"
             + "</style></head><body>"
             + "<p class='ok'>✅ Compte Microsoft lié avec succès !</p>"
             + "<p>Le calendrier Outlook de l'utilisateur <strong>#" + userId + "</strong> "
             + "est maintenant synchronisé. Les prochains rendez-vous apparaîtront dans son calendrier.</p>"
             + "<p style='color:#6b7280;font-size:0.85rem'>Le refresh_token est stocké en base de données.</p>"
             + "</body></html>";
    }

    private String successPage(String refreshToken) {
        return "<!DOCTYPE html><html><head><meta charset='UTF-8'>"
             + "<title>Graph Auth — Succès</title>"
             + "<style>body{font-family:sans-serif;max-width:800px;margin:40px auto;padding:20px}"
             + "pre{background:#f4f4f4;padding:16px;border-radius:8px;overflow-x:auto;word-break:break-all}"
             + ".ok{color:#16a34a;font-size:1.3rem;font-weight:bold}"
             + ".step{background:#eff6ff;border-left:4px solid #3b82f6;padding:12px;margin:16px 0}"
             + "</style></head><body>"
             + "<p class='ok'>✅ Authentification Microsoft réussie !</p>"
             + "<p>Le <strong>refresh_token</strong> a été stocké en mémoire. "
             + "La synchronisation Outlook est maintenant opérationnelle.</p>"
             + "<div class='step'><strong>Pour le rendre permanent</strong> (survie au redémarrage), "
             + "copiez ce refresh_token dans <code>application.yml</code> :</div>"
             + "<pre>integration:\n  outlook:\n    refresh-token: " + refreshToken + "</pre>"
             + "<p style='color:#6b7280;font-size:0.85rem'>⚠ Gardez ce token confidentiel — "
             + "il donne accès au calendrier Outlook.</p>"
             + "</body></html>";
    }

    private String errorPage(String error, String description) {
        return "<!DOCTYPE html><html><head><meta charset='UTF-8'><title>Erreur Auth</title>"
             + "<style>body{font-family:sans-serif;max-width:700px;margin:40px auto;padding:20px}"
             + ".err{color:#dc2626;font-size:1.2rem;font-weight:bold}</style></head><body>"
             + "<p class='err'>❌ Erreur Microsoft : " + error + "</p>"
             + "<p>" + (description != null ? description : "") + "</p>"
             + "<p><a href='/api/auth/microsoft'>Réessayer</a></p>"
             + "</body></html>";
    }

    private static String encode(String s) {
        return URLEncoder.encode(s, StandardCharsets.UTF_8);
    }
}
