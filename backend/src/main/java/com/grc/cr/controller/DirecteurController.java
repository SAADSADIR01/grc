package com.grc.cr.controller;

import com.grc.cr.dto.*;
import com.grc.cr.service.DirecteurService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/directeur")
@PreAuthorize("hasRole('DIRECTEUR_AGENCE')")
public class DirecteurController {

    private final DirecteurService directeurService;

    public DirecteurController(DirecteurService directeurService) {
        this.directeurService = directeurService;
    }

    @GetMapping("/rdv/agence/{agenceId}")
    public ResponseEntity<List<RendezVousDTO>> getRdvByAgence(@PathVariable Long agenceId) {
        return ResponseEntity.ok(directeurService.findRdvByAgence(agenceId));
    }

    @GetMapping("/rdv/user/{userId}")
    public ResponseEntity<List<RendezVousDTO>> getRdvByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(directeurService.findRdvByUser(userId));
    }

    @PutMapping("/rdv/reassign")
    public ResponseEntity<RendezVousDTO> reassignRdv(@RequestBody ReassignDTO dto) {
        return ResponseEntity.ok(directeurService.reassignRdv(dto.getIdRdv(), dto.getIdUser()));
    }

    @GetMapping("/cr/rdv/{idRdv}")
    public ResponseEntity<CompteRenduDTO> getCrByRdv(@PathVariable Long idRdv) {
        return ResponseEntity.ok(directeurService.findCrByRdv(idRdv));
    }
}
