package com.grc.cr.controller;

import com.grc.cr.dto.GraphEventRequest;
import com.grc.cr.dto.GraphEventResponse;
import com.grc.cr.service.OutlookCalendarService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

/**
 * Endpoints REST Calendar — Microsoft Graph via RestTemplate.
 *
 * Base path : /api/calendar
 *
 * POST   /api/calendar              → créer un événement Outlook
 * DELETE /api/calendar/{eventId}    → supprimer un événement
 * GET    /api/calendar              → lister les événements (30 j par défaut)
 * PUT    /api/calendar/{eventId}    → modifier un événement existant
 */
@RestController
@RequestMapping("/api/calendar")
@Slf4j
public class GraphController {

    private final OutlookCalendarService calendarService;

    public GraphController(OutlookCalendarService calendarService) {
        this.calendarService = calendarService;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // POST /api/calendar
    // Body : GraphEventRequest (JSON)
    // Retourne 201 + GraphEventResponse avec l'id Outlook créé
    // ─────────────────────────────────────────────────────────────────────────
    @PostMapping
    public ResponseEntity<GraphEventResponse> createEvent(@RequestBody GraphEventRequest req) {
        log.info("POST /api/calendar — subject={}", req.getSubject());
        validateCreateRequest(req);
        GraphEventResponse resp = calendarService.createEvent(req);
        return ResponseEntity.status(HttpStatus.CREATED).body(resp);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // DELETE /api/calendar/{eventId}
    // Param optionnel : userId (surcharge le user-id par défaut de application.yml)
    // Retourne 204 No Content (idempotent : 404 Graph est ignoré silencieusement)
    // ─────────────────────────────────────────────────────────────────────────
    @DeleteMapping("/{eventId}")
    public ResponseEntity<Void> deleteEvent(
            @PathVariable String eventId,
            @RequestParam(required = false) String userId) {
        log.info("DELETE /api/calendar/{}", eventId);
        calendarService.deleteEvent(eventId, userId);
        return ResponseEntity.noContent().build();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // GET /api/calendar?userId=...&daysAhead=30
    // Retourne les événements dans la fenêtre [aujourd'hui, aujourd'hui + daysAhead]
    // ─────────────────────────────────────────────────────────────────────────
    @GetMapping
    public ResponseEntity<List<GraphEventResponse>> listEvents(
            @RequestParam(required = false) String userId,
            @RequestParam(defaultValue = "30") int daysAhead) {
        log.info("GET /api/calendar — daysAhead={}", daysAhead);
        return ResponseEntity.ok(calendarService.listEvents(userId, daysAhead));
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PUT /api/calendar/{eventId}
    // Body : GraphEventRequest avec les champs à modifier (PATCH sémantique)
    // ─────────────────────────────────────────────────────────────────────────
    @PutMapping("/{eventId}")
    public ResponseEntity<GraphEventResponse> updateEvent(
            @PathVariable String eventId,
            @RequestBody GraphEventRequest req) {
        log.info("PUT /api/calendar/{} — subject={}", eventId, req.getSubject());
        return ResponseEntity.ok(calendarService.updateEvent(eventId, req));
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Validation basique de la requête de création
    // ─────────────────────────────────────────────────────────────────────────
    private void validateCreateRequest(GraphEventRequest req) {
        if (req.getSubject() == null || req.getSubject().isBlank())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Le champ 'subject' est obligatoire.");
        if (req.getStartDateTime() == null || req.getStartDateTime().isBlank())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Le champ 'startDateTime' est obligatoire (format: yyyy-MM-ddTHH:mm:ss).");
        if (req.getEndDateTime() == null || req.getEndDateTime().isBlank())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Le champ 'endDateTime' est obligatoire (format: yyyy-MM-ddTHH:mm:ss).");
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Gestion des erreurs Graph → réponse JSON lisible
    // ─────────────────────────────────────────────────────────────────────────
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, Object>> handleError(ResponseStatusException ex) {
        return ResponseEntity.status(ex.getStatusCode()).body(Map.of(
                "error",  ex.getReason() != null ? ex.getReason() : ex.getMessage(),
                "status", ex.getStatusCode().value()
        ));
    }
}
