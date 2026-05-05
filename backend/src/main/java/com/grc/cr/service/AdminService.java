package com.grc.cr.service;

import com.grc.cr.dto.*;
import com.grc.cr.entity.*;
import com.grc.cr.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final RendezVousRepository rdvRepo;
    private final CompteRenduRepository crRepo;
    private final UserRepository userRepo;
    private final AgenceRepository agenceRepo;
    private final RoleRepository roleRepo;
    private final UserRoleRepository userRoleRepo;
    private final DtoMapper mapper;
    private final KeycloakAdminService keycloakAdminService;
    private final UserPersistenceService userPersistenceService; // ✅ injecté

    public AdminService(RendezVousRepository rdvRepo,
                        CompteRenduRepository crRepo,
                        UserRepository userRepo,
                        AgenceRepository agenceRepo,
                        RoleRepository roleRepo,
                        UserRoleRepository userRoleRepo,
                        DtoMapper mapper,
                        KeycloakAdminService keycloakAdminService,
                        UserPersistenceService userPersistenceService) { // ✅ injecté
        this.rdvRepo = rdvRepo;
        this.crRepo = crRepo;
        this.userRepo = userRepo;
        this.agenceRepo = agenceRepo;
        this.roleRepo = roleRepo;
        this.userRoleRepo = userRoleRepo;
        this.mapper = mapper;
        this.keycloakAdminService = keycloakAdminService;
        this.userPersistenceService = userPersistenceService; // ✅ injecté
    }

    // ─── RDV ─────────────────────────────────────────────────

    public List<RendezVousDTO> findAllRdv() {
        return rdvRepo.findAll().stream()
                .map(mapper::toRdvDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public RendezVousDTO reassignRdv(Long idRdv, Long idUser) {
        RendezVous rdv = rdvRepo.findById(idRdv)
                .orElseThrow(() -> new IllegalArgumentException("RDV introuvable: " + idRdv));
        User user = userRepo.findById(idUser)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable: " + idUser));
        rdv.setUser(user);
        return mapper.toRdvDTO(rdvRepo.save(rdv));
    }

    // ─── COMPTE RENDU ────────────────────────────────────────

    public List<CompteRenduDTO> findAllCr() {
        return crRepo.findAll().stream()
                .map(mapper::toCrDTO)
                .collect(Collectors.toList());
    }

    // ─── AGENCES ─────────────────────────────────────────────

    public List<AgenceDTO> findAllAgences() {
        return agenceRepo.findAll().stream()
                .map(mapper::toAgenceDTO)
                .collect(Collectors.toList());
    }

    // ─── USERS ───────────────────────────────────────────────

    public List<UserDTO> findAllUsers() {
        return userRepo.findAll().stream()
                .map(mapper::toUserDTO)
                .collect(Collectors.toList());
    }

    public UserDTO findUserById(Long id) {
        return userRepo.findById(id)
                .map(mapper::toUserDTO)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable: " + id));
    }

    // ✅ PAS de @Transactional — Keycloak et Oracle séparés
    public UserDTO createUser(CreateUserDTO dto) {
        System.out.println("=== createUser: " + dto.getUsername());
        // 1. Vérifier username en base
        if (userRepo.existsByUsername(dto.getUsername())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Username déjà utilisé");
        }

        // 2. Créer dans Keycloak
        String keycloakId;
        try {
            keycloakAdminService.createKeycloakUser(
                dto.getUsername(), dto.getEmail(),
                dto.getNom(), dto.getPrenom(), dto.getPassword()
            );
        } catch (RuntimeException e) {
            // user existe peut-être déjà dans Keycloak, on continue
        }

        // 3. Récupérer l'ID Keycloak
        keycloakId = keycloakAdminService.getUserKeycloakId(dto.getUsername());
        if (keycloakId == null) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Impossible de récupérer l'ID Keycloak");
        }

        // 4. Assigner rôles dans Keycloak
        if (dto.getRoles() != null) {
            dto.getRoles().forEach(role ->
                keycloakAdminService.assignRealmRole(keycloakId, role));
        }

        // 5. Sauvegarder en Oracle
        System.out.println("=== keycloakId: " + keycloakId);
        UserDTO result = userPersistenceService.saveUserWithRoles(dto, keycloakId);
        System.out.println("=== User sauvegardé: " + result.getId());
        return result;
    }

    @Transactional
    public UserDTO updateUser(Long id, UpdateUserDTO dto) {
        User user = userRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable: " + id));

        if (dto.getUsername() != null) user.setUsername(dto.getUsername());
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) user.setPassword(dto.getPassword());
        if (dto.getNom() != null) user.setNom(dto.getNom());
        if (dto.getPrenom() != null) user.setPrenom(dto.getPrenom());
        if (dto.getEmail() != null) user.setEmail(dto.getEmail());
        if (dto.getEnabled() != null) user.setEnabled(dto.getEnabled());

        if (dto.getAgenceId() != null) {
            user.setAgence(agenceRepo.findById(dto.getAgenceId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "Agence introuvable: " + dto.getAgenceId())));
        }

        if (dto.getRoles() != null && !dto.getRoles().isEmpty()) {
            if (user.getKeycloakId() != null) {
                dto.getRoles().forEach(role ->
                        keycloakAdminService.assignRealmRole(user.getKeycloakId(), role));
            }
            userRoleRepo.deleteByUserId(user.getId());
            saveUserRoles(user, dto.getRoles());
        }

        return mapper.toUserDTO(userRepo.save(user));
    }

    @Transactional
    public void deleteUser(Long id) {
        User user = userRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable: " + id));
        user.setEnabled(false);
        userRepo.save(user);
        if (user.getKeycloakId() != null && !user.getKeycloakId().isBlank()) {
            keycloakAdminService.disableKeycloakUser(user.getKeycloakId());
        }
    }

    @Transactional
    public void assignRole(Long userId, String role) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable: " + userId));
        if (user.getKeycloakId() == null || user.getKeycloakId().isBlank()) {
            throw new IllegalStateException("Utilisateur sans identifiant Keycloak");
        }
        keycloakAdminService.assignRealmRole(user.getKeycloakId(), role);
        saveUserRoles(user, List.of(role));
    }

    // ─── MÉTHODES PRIVÉES ────────────────────────────────────

    private void saveUserRoles(User user, List<String> roles) {
        if (roles == null || roles.isEmpty()) return;
        for (String roleName : roles) {
            Role role = roleRepo.findByName(roleName)
                    .orElseGet(() -> roleRepo.save(buildRole(roleName)));
            UserRole link = new UserRole();
            link.setUser(user);
            link.setRole(role);
            userRoleRepo.save(link);
        }
    }

    private Role buildRole(String roleName) {
        Role role = new Role();
        role.setName(roleName);
        return role;
    }
}