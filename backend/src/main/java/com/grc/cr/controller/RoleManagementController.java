package com.grc.cr.controller;

import com.grc.cr.service.RoleManagementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/roles")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class RoleManagementController {

    private final RoleManagementService roleService;

    @GetMapping
    public ResponseEntity<List<String>> getAllRoles() {
        return ResponseEntity.ok(roleService.listAllRoles());
    }

    @PostMapping("/user/{userId}/{roleName}")
    public ResponseEntity<Void> assignRole(@PathVariable String userId, @PathVariable String roleName) {
        roleService.assignRoleToUser(userId, roleName);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/user/{userId}/{roleName}")
    public ResponseEntity<Void> removeRole(@PathVariable String userId, @PathVariable String roleName) {
        roleService.removeRoleFromUser(userId, roleName);
        return ResponseEntity.ok().build();
    }
}
