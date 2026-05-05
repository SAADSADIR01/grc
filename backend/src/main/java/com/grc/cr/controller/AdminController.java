package com.grc.cr.controller;

import com.grc.cr.dto.*;
import com.grc.cr.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.core.Authentication;
import java.util.List;
import java.util.Map;
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/debug-roles")
    public ResponseEntity<?> debugRoles(Authentication authentication) {
        if (authentication == null) return ResponseEntity.ok("No authentication");
        return ResponseEntity.ok(Map.of(
                "name", authentication.getName(),
                "authorities", authentication.getAuthorities().toString()
        ));
    }

    @GetMapping("/rdv")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<RendezVousDTO>> getAllRdv() {
        return ResponseEntity.ok(adminService.findAllRdv());
    }

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(adminService.findAllUsers());
    }

    @GetMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.findUserById(id));
    }

    @PostMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserDTO> createUser(@RequestBody CreateUserDTO dto) {
        return ResponseEntity.ok(adminService.createUser(dto));
    }

    @PutMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @RequestBody UpdateUserDTO dto) {
        return ResponseEntity.ok(adminService.updateUser(id, dto));
    }

    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/users/{id}/roles")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> assignRole(@PathVariable Long id, @RequestBody AssignRoleDTO dto) {
        adminService.assignRole(id, dto.getRole());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/agences")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<AgenceDTO>> getAllAgences() {
        return ResponseEntity.ok(adminService.findAllAgences());
    }

    @GetMapping("/cr")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<CompteRenduDTO>> getAllCr() {
        return ResponseEntity.ok(adminService.findAllCr());
    }

    @PutMapping("/rdv/reassign")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RendezVousDTO> reassignRdv(@RequestBody ReassignDTO dto) {
        return ResponseEntity.ok(adminService.reassignRdv(dto.getIdRdv(), dto.getIdUser()));
    }
}