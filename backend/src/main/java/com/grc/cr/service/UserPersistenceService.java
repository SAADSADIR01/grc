package com.grc.cr.service;

import com.grc.cr.dto.CreateUserDTO;
import com.grc.cr.dto.UserDTO;
import org.springframework.stereotype.Service;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

@Service
public class UserPersistenceService {

    private final DataSource dataSource;

    public UserPersistenceService(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public UserDTO saveUserWithRoles(CreateUserDTO dto, String keycloakId) {
        try (Connection conn = dataSource.getConnection()) {
            conn.setAutoCommit(false);

            // Get next user ID
            long userId;
            try (PreparedStatement ps = conn.prepareStatement(
                    "SELECT APP_USER_SEQ.NEXTVAL FROM DUAL")) {
                ResultSet rs = ps.executeQuery();
                rs.next();
                userId = rs.getLong(1);
            }

            // Insert user
            try (PreparedStatement ps = conn.prepareStatement(
                    "INSERT INTO APP_USER (ID, USERNAME, EMAIL, NOM, PRENOM, PASSWORD, ENABLED, KEYCLOAK_ID) " +
                            "VALUES (?, ?, ?, ?, ?, ?, 1, ?)")) {
                ps.setLong(1, userId);
                ps.setString(2, dto.getUsername());
                ps.setString(3, dto.getEmail() != null ? dto.getEmail() : "");
                ps.setString(4, dto.getNom() != null ? dto.getNom() : "");
                ps.setString(5, dto.getPrenom() != null ? dto.getPrenom() : "");
                ps.setString(6, dto.getPassword() != null ? dto.getPassword() : "");
                ps.setString(7, keycloakId);
                ps.executeUpdate();
            }

            // Insert roles
            if (dto.getRoles() != null) {
                for (String roleName : dto.getRoles()) {
                    long roleId;
                    try (PreparedStatement ps = conn.prepareStatement(
                            "SELECT ID FROM APP_ROLE WHERE NAME = ?")) {
                        ps.setString(1, roleName);
                        ResultSet rs = ps.executeQuery();
                        if (rs.next()) {
                            roleId = rs.getLong(1);
                        } else {
                            try (PreparedStatement ps2 = conn.prepareStatement(
                                    "SELECT APP_ROLE_SEQ.NEXTVAL FROM DUAL")) {
                                ResultSet rs2 = ps2.executeQuery();
                                rs2.next();
                                roleId = rs2.getLong(1);
                            }
                            try (PreparedStatement ps2 = conn.prepareStatement(
                                    "INSERT INTO APP_ROLE (ID, NAME) VALUES (?, ?)")) {
                                ps2.setLong(1, roleId);
                                ps2.setString(2, roleName);
                                ps2.executeUpdate();
                            }
                        }
                    }

                    long urId;
                    try (PreparedStatement ps = conn.prepareStatement(
                            "SELECT USER_ROLE_SEQ.NEXTVAL FROM DUAL")) {
                        ResultSet rs = ps.executeQuery();
                        rs.next();
                        urId = rs.getLong(1);
                    }

                    try (PreparedStatement ps = conn.prepareStatement(
                            "INSERT INTO USER_ROLE (ID, USER_ID, ROLE_ID) VALUES (?, ?, ?)")) {
                        ps.setLong(1, urId);
                        ps.setLong(2, userId);
                        ps.setLong(3, roleId);
                        ps.executeUpdate();
                    }
                }
            }

            conn.commit();
            System.out.println("=== COMMIT JDBC réussi pour userId: " + userId);

            UserDTO userDTO = new UserDTO();
            userDTO.setId(userId);
            userDTO.setUsername(dto.getUsername());
            userDTO.setEmail(dto.getEmail());
            userDTO.setNom(dto.getNom());
            userDTO.setPrenom(dto.getPrenom());
            userDTO.setEnabled(true);
            return userDTO;

        } catch (Exception e) {
            throw new RuntimeException("Erreur insertion Oracle: " + e.getMessage(), e);
        }
    }
}
