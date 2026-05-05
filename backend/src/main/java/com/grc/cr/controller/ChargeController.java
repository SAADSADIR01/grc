package com.grc.cr.controller;

import com.grc.cr.dto.*;
import com.grc.cr.service.ChargeService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/charge")
@PreAuthorize("hasRole('CHARGE_AFFAIRE')")
public class ChargeController {

    private final ChargeService chargeService;

    public ChargeController(ChargeService chargeService) {
        this.chargeService = chargeService;
    }

    @GetMapping("/rdv/user/{userId}")
    public ResponseEntity<List<RendezVousDTO>> getMyRdv(@PathVariable Long userId) {
        return ResponseEntity.ok(chargeService.findMyRdv(userId));
    }

    @GetMapping("/rdv/{id}")
    public ResponseEntity<RendezVousDTO> getRdvById(@PathVariable Long id) {
        return ResponseEntity.ok(chargeService.findRdvById(id));
    }

    @PostMapping("/rdv")
    public ResponseEntity<RendezVousDTO> createRdv(@RequestBody RdvCreateDTO dto) {
        return ResponseEntity.ok(chargeService.createRdv(dto));
    }

    @PutMapping("/rdv/{id}")
    public ResponseEntity<RendezVousDTO> updateRdv(@PathVariable Long id,
                                                    @RequestBody RdvCreateDTO dto) {
        return ResponseEntity.ok(chargeService.updateRdv(id, dto));
    }

    @PutMapping("/rdv/{id}/annuler")
    public ResponseEntity<RendezVousDTO> cancelRdv(@PathVariable Long id,
                                                    @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(chargeService.cancelRdv(id, body.get("motif")));
    }

    @PostMapping("/cr")
    public ResponseEntity<CompteRenduDTO> createCr(@RequestBody CompteRenduDTO dto) {
        return ResponseEntity.ok(chargeService.createCr(dto));
    }

    @GetMapping("/cr/{id}")
    public ResponseEntity<CompteRenduDTO> getCrById(@PathVariable Long id) {
        return ResponseEntity.ok(chargeService.findCrById(id));
    }

    @GetMapping("/cr/rdv/{idRdv}")
    public ResponseEntity<CompteRenduDTO> getCrByRdv(@PathVariable Long idRdv) {
        return ResponseEntity.ok(chargeService.findCrByRdv(idRdv));
    }

    @PutMapping("/cr/{id}")
    public ResponseEntity<CompteRenduDTO> updateCr(@PathVariable Long id,
                                                    @RequestBody CompteRenduDTO dto) {
        return ResponseEntity.ok(chargeService.updateCr(id, dto));
    }

    @GetMapping("/tiers/search")
    public ResponseEntity<List<TiersDTO>> searchTiers(@RequestParam String q) {
        return ResponseEntity.ok(chargeService.searchTiers(q));
    }

    @GetMapping("/objets")
    public ResponseEntity<List<ObjetEntretienDTO>> getObjets() {
        return ResponseEntity.ok(chargeService.findAllObjets());
    }

    @PutMapping("/cr/{crId}/poj")
    public ResponseEntity<List<PointOrdreDuJourDTO>> managePOJ(@PathVariable Long crId,
                                                                @RequestBody List<PointOrdreDuJourDTO> points) {
        return ResponseEntity.ok(chargeService.managePOJ(crId, points));
    }

    @ExceptionHandler({IllegalArgumentException.class, IllegalStateException.class})
    public ResponseEntity<Map<String, String>> handleBusiness(RuntimeException ex) {
        return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
    }
}
