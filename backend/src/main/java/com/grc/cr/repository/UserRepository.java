package com.grc.cr.repository;

import com.grc.cr.entity.User;
import jakarta.persistence.QueryHint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.QueryHints;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // J'ai conservé cette version de findByUsername qui inclut vos QueryHints
    @QueryHints(@QueryHint(name = "jakarta.persistence.cache.retrieveMode", value = "BYPASS"))
    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByKeycloakId(String keycloakId);

    Optional<User> findByKeycloakId(String keycloakId);

    List<User> findByAgenceId(Long agenceId);

    List<User> findByEnabled(Boolean enabled);
}