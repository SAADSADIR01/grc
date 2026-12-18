package com.grc.cr.service;

import com.grc.cr.config.KeycloakProperties;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.keycloak.admin.client.Keycloak;
import org.keycloak.admin.client.resource.UserResource;
import org.keycloak.representations.idm.RoleRepresentation;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class RoleManagementService {

    private final Keycloak keycloak;
    private final KeycloakProperties props;

    /**
     * Liste tous les rôles du realm configuré
     */
    public List<String> listAllRoles() {
        return keycloak.realm(props.getTargetRealm()).roles().list().stream()
                .map(RoleRepresentation::getName)
                .collect(Collectors.toList());
    }

    /**
     * Assigne un rôle à un utilisateur par son ID Keycloak
     */
    public void assignRoleToUser(String userId, String roleName) {
        RoleRepresentation role = keycloak.realm(props.getTargetRealm()).roles().get(roleName).toRepresentation();
        UserResource userResource = keycloak.realm(props.getTargetRealm()).users().get(userId);
        userResource.roles().realmLevel().add(List.of(role));
        log.info("Rôle {} assigné à l'utilisateur {}", roleName, userId);
    }

    /**
     * Retire un rôle d'un utilisateur par son ID Keycloak
     */
    public void removeRoleFromUser(String userId, String roleName) {
        RoleRepresentation role = keycloak.realm(props.getTargetRealm()).roles().get(roleName).toRepresentation();
        UserResource userResource = keycloak.realm(props.getTargetRealm()).users().get(userId);
        userResource.roles().realmLevel().remove(List.of(role));
        log.info("Rôle {} retiré de l'utilisateur {}", roleName, userId);
    }
}
