package com.grc.cr.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

import java.util.*;

@Service
public class KeycloakAdminService {

    @Value("${keycloak.admin.url}")
    private String keycloakAdminUrl;

    @Value("${keycloak.admin.realm}")
    private String realm;

    @Value("${keycloak.admin.client-id}")
    private String clientId;

    @Value("${keycloak.admin.client-secret}")
    private String clientSecret;

    private final RestTemplate restTemplate = new RestTemplate();

    private String getAdminToken() {
        String url = keycloakAdminUrl + "/realms/" + realm + "/protocol/openid-connect/token";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String, String> body = new LinkedMultiValueMap<>();
        body.add("grant_type", "client_credentials");
        body.add("client_id", clientId);
        body.add("client_secret", clientSecret);

        HttpEntity<MultiValueMap<String, String>> entity = new HttpEntity<>(body, headers);
        ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.POST, entity, Map.class);

        return (String) response.getBody().get("access_token");
    }

    public String getUserKeycloakId(String username) {
        String token = getAdminToken();
        String url = keycloakAdminUrl + "/admin/realms/" + realm + "/users?username=" + username + "&exact=true";

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);

        HttpEntity<Void> entity = new HttpEntity<>(headers);
        ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, entity, List.class);

        List<Map<String, Object>> users = response.getBody();
        if (users == null || users.isEmpty()) {
            throw new RuntimeException("Utilisateur non trouvé dans Keycloak : " + username);
        }
        return (String) users.get(0).get("id");
    }

    // ─── 2. Vérifier si l'utilisateur existe déjà ────────────
    public boolean userExistsByUsername(String username) {
        String token = getAdminToken();
        String url = keycloakAdminUrl + "/admin/realms/" + realm + "/users?username=" + username + "&exact=true";

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);

        HttpEntity<Void> entity = new HttpEntity<>(headers);
        ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, entity, List.class);

        return response.getBody() != null && !response.getBody().isEmpty();
    }

    // ─── 3. Créer l'utilisateur dans Keycloak ────────────────
    public void createKeycloakUser(String username, String email,
                                   String firstName, String lastName,
                                   String password) {
        // ✅ Vérification avant création
        if (userExistsByUsername(username)) {
            throw new RuntimeException("L'utilisateur '" + username + "' existe déjà dans Keycloak");
        }

        String token = getAdminToken();
        String url = keycloakAdminUrl + "/admin/realms/" + realm + "/users";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(token);

        // ✅ Corps correct avec username obligatoire
        Map<String, Object> userBody = new HashMap<>();
        userBody.put("username", username);       // ← OBLIGATOIRE
        userBody.put("email", email);
        userBody.put("firstName", firstName);
        userBody.put("lastName", lastName);
        userBody.put("enabled", true);
        userBody.put("emailVerified", true);

        // ✅ Mot de passe
        Map<String, Object> credential = new HashMap<>();
        credential.put("type", "password");
        credential.put("value", password);
        credential.put("temporary", false);
        userBody.put("credentials", List.of(credential));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(userBody, headers);

        try {
            restTemplate.exchange(url, HttpMethod.POST, entity, Void.class);
        } catch (HttpClientErrorException.Conflict e) {
            throw new RuntimeException("Utilisateur déjà existant dans Keycloak : " + username);
        } catch (HttpClientErrorException e) {
            throw new RuntimeException("Erreur Keycloak : " + e.getResponseBodyAsString());
        }
    }

    // ─── 4. Assigner un rôle à l'utilisateur ─────────────────
    public void assignRealmRole(String userId, String roleName) {
        String token = getAdminToken();

        // Récupérer le rôle
        String roleUrl = keycloakAdminUrl + "/admin/realms/" + realm + "/roles/" + roleName;
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);

        ResponseEntity<Map> roleResponse = restTemplate.exchange(
                roleUrl, HttpMethod.GET, new HttpEntity<>(headers), Map.class);
        Map<String, Object> role = roleResponse.getBody();

        // Assigner le rôle
        String assignUrl = keycloakAdminUrl + "/admin/realms/" + realm
                + "/users/" + userId + "/role-mappings/realm";
        headers.setContentType(MediaType.APPLICATION_JSON);

        restTemplate.exchange(assignUrl, HttpMethod.POST,
                new HttpEntity<>(List.of(role), headers), Void.class);
    }

    private String getUserId(String username, String token) {
        String url = keycloakAdminUrl + "/admin/realms/" + realm
                + "/users?username=" + username + "&exact=true";

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);

        ResponseEntity<List> response = restTemplate.exchange(
                url, HttpMethod.GET, new HttpEntity<>(headers), List.class);

        List<Map<String, Object>> users = response.getBody();
        if (users == null || users.isEmpty()) {
            throw new RuntimeException("Utilisateur non trouvé : " + username);
        }
        return (String) users.get(0).get("id");
    }

    public void disableKeycloakUser(String keycloakId) {
    }
}