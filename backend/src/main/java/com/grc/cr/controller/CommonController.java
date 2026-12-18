package com.grc.cr.controller;

import com.grc.cr.dto.AgenceDTO;
import com.grc.cr.dto.ObjetEntretienDTO;
import com.grc.cr.service.AdminService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/common")
public class CommonController {

    private static final Logger log = LoggerFactory.getLogger(CommonController.class);

    private final AdminService adminService;

    public CommonController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/agences")
    public ResponseEntity<List<AgenceDTO>> getAgences() {
        List<AgenceDTO> agences = adminService.findAllAgences();
        log.debug("Retrieved {} agences", agences.size());
        return ResponseEntity.ok(agences);
    }

    @GetMapping("/debug-db")
    public ResponseEntity<List<com.grc.cr.dto.UserDTO>> debugDb() {
        return ResponseEntity.ok(adminService.findAllUsers());
    }

    @GetMapping("/objets-entretien")
    public ResponseEntity<List<ObjetEntretienDTO>> getObjetsEntretien() {
        return ResponseEntity.ok(adminService.findAllObjetsEntretien());
    }
}
