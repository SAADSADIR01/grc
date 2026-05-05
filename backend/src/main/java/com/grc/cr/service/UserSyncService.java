package com.grc.cr.service;

import com.grc.cr.entity.User;
import com.grc.cr.repository.UserRepository;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserSyncService {

    private final UserRepository userRepository;

    public UserSyncService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional
    public User syncUser(Jwt jwt) {
        String keycloakId = jwt.getSubject();
        String username = jwt.getClaim("preferred_username");
        String email = jwt.getClaim("email");
        String nom = jwt.getClaim("family_name");
        String prenom = jwt.getClaim("given_name");

        return userRepository.findByKeycloakId(keycloakId)
                .orElseGet(() -> {
                    User user = new User();
                    user.setKeycloakId(keycloakId);
                    user.setUsername(username);
                    user.setEmail(email != null ? email : "");
                    user.setNom(nom != null ? nom : username);
                    user.setPrenom(prenom != null ? prenom : "");
                    user.setEnabled(true);
                    return userRepository.save(user);
                });
    }
}