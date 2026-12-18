package com.grc.cr.service;

import com.grc.cr.dto.GraphEventRequest;
import com.grc.cr.dto.GraphEventResponse;
import com.grc.cr.entity.RendezVous;
import com.grc.cr.entity.User;
import com.grc.cr.repository.RendezVousRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;

/**
 * Gestion du calendrier Outlook via Microsoft Graph REST API.
 * Utilise RestTemplate — aucun SDK Graph.
 *
 * Toutes les opérations ciblent :
 *   https://graph.microsoft.com/v1.0/users/{userId}/...
 *
 * Le userId par défaut est l'Object ID configuré dans application.yml.
 * Il peut être remplacé par un UPN (email Microsoft 365) par appel.
 */
@Service
@Slf4j
public class OutlookCalendarService {

    private static final String GRAPH_BASE = "https://graph.microsoft.com/v1.0";
    private static final String DEFAULT_TZ = "Africa/Casablanca";

    @Value("${integration.outlook.user-id:}")
    private String defaultUserId;

    private final GraphTokenService     tokenService;
    private final UserGraphTokenService userTokenService;
    private final RestTemplate          restTemplate;
    private final RendezVousRepository  rdvRepository;

    public OutlookCalendarService(GraphTokenService tokenService,
                                  UserGraphTokenService userTokenService,
                                  @Qualifier("graphRestTemplate") RestTemplate restTemplate,
                                  RendezVousRepository rdvRepository) {
        this.tokenService     = tokenService;
        this.userTokenService = userTokenService;
        this.restTemplate     = restTemplate;
        this.rdvRepository    = rdvRepository;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Synchronisation asynchrone d'un RendezVous vers Outlook Calendar
    // ─────────────────────────────────────────────────────────────────────────
    /**
     * Synchronise le RDV dans le calendrier Outlook du chargé d'affaires.
     * Le chargé doit avoir préalablement lié son compte via GET /api/auth/microsoft?userId={id}.
     * Les valeurs nécessaires sont extraites avant l'appel async pour éviter les LazyInitializationException.
     */
    public void syncRdvToCalendarAsync(User charge, RendezVous rdv) {
        if (charge == null) {
            log.warn("Graph → Sync annulée : aucun chargé associé au RDV {}", rdv.getIdrdv());
            return;
        }

        boolean hasUserToken = userTokenService.hasToken(charge);
        boolean isGlobalAppMode = !tokenService.isDelegatedMode();

        if (!hasUserToken && !isGlobalAppMode) {
            log.warn("Graph → Sync annulée : le chargé d'affaires userId={} ({}) n'a pas lié son compte Microsoft "
                   + "et l'application n'est pas configurée en mode client_credentials (token applicatif global).",
                   charge.getId(), charge.getEmail());
            return;
        }

        // Extraire les valeurs avant le thread async (évite LazyInitializationException)
        final Long   userId       = charge.getId();
        final String chargeEmail  = charge.getEmail();
        final Long   rdvId        = rdv.getIdrdv();
        final String tiersNom     = rdv.getTiers() != null ? rdv.getTiers().getNom() : "Client Inconnu";
        final String lieu         = rdv.getLieu() != null ? rdv.getLieu() : "Non spécifié";
        final String typeEntretien= rdv.getTypeEntretien();
        final String commentaire  = rdv.getCommentaire();
        final String startDt      = rdv.getHeureDepart() != null
                ? rdv.getHeureDepart().toString()
                : rdv.getDateEntretient() != null
                        ? rdv.getDateEntretient().atTime(9, 0).toString()
                        : LocalDateTime.now().toString();
        final String endDt        = rdv.getHeureFin() != null
                ? rdv.getHeureFin().toString()
                : rdv.getHeureDepart() != null
                        ? rdv.getHeureDepart().plusHours(1).toString()
                        : rdv.getDateEntretient() != null
                                ? rdv.getDateEntretient().atTime(10, 0).toString()
                                : LocalDateTime.now().plusHours(1).toString();

        CompletableFuture.runAsync(() -> {
            log.info("Graph → Sync calendrier RDV {} pour userId={} ({}) (modeUserToken={} modeAppGlobal={})",
                    rdvId, userId, chargeEmail, hasUserToken, isGlobalAppMode);
            try {
                GraphEventRequest req = new GraphEventRequest();
                req.setUserEmail(chargeEmail);
                req.setSubject("RDV - " + tiersNom);
                req.setStartDateTime(startDt);
                req.setEndDateTime(endDt);
                req.setLocation(lieu);

                StringBuilder body = new StringBuilder("<h3>Détails du Rendez-vous</h3>");
                body.append("<p><b>Client :</b> ").append(tiersNom).append("</p>");
                body.append("<p><b>Lieu :</b> ").append(lieu).append("</p>");
                if (hasText(typeEntretien))
                    body.append("<p><b>Type d'entretien :</b> ").append(typeEntretien).append("</p>");
                if (hasText(commentaire))
                    body.append("<p><b>Commentaires :</b> ").append(commentaire).append("</p>");
                req.setBodyHtml(body.toString());
                req.setAttendees(new ArrayList<>());

                GraphEventResponse created;
                if (hasUserToken) {
                    String accessToken = userTokenService.getAccessTokenForUser(charge);
                    created = createEventWithToken(req, accessToken);
                } else {
                    log.info("Graph → Synchronisation via le token applicatif global (Client Credentials) pour {}", chargeEmail);
                    created = createEvent(req);
                }

                // ── Sauvegarder l'ID d'événement Outlook dans la base de données ──
                if (created != null && created.getId() != null) {
                    rdvRepository.findById(rdvId).ifPresent(r -> {
                        r.setOutlookEventId(created.getId());
                        rdvRepository.save(r);
                        log.info("Graph → outlookEventId={} sauvegardé pour RDV {}", created.getId(), rdvId);
                    });
                }

                log.info("Graph → Sync réussie : RDV {} → calendrier de {} ({})", rdvId, userId, chargeEmail);
            } catch (Exception e) {
                log.error("Graph → Échec sync RDV {} pour userId={} : {}", rdvId, userId, e.getMessage());
            }
        });
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Suppression asynchrone d'un événement Outlook lors de l'annulation d'un RDV
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Supprime l'événement Outlook associé au RDV.
     * 1er essai  : via outlookEventId stocké en base (chemin rapide).
     * Fallback   : recherche l'événement par sujet + date si l'ID est absent
     *              (pour les anciens RDV créés avant la sauvegarde de l'ID).
     */
    public void deleteRdvFromCalendarAsync(User charge, RendezVous rdv) {
        if (charge == null) {
            log.warn("Graph → Suppression annulée : aucun chargé associé au RDV {}", rdv.getIdrdv());
            return;
        }

        final boolean hasUserToken    = userTokenService.hasToken(charge);
        final boolean isGlobalAppMode = !tokenService.isDelegatedMode();

        if (!hasUserToken && !isGlobalAppMode) {
            log.warn("Graph → Suppression annulée : aucun token disponible pour userId={}", charge.getId());
            return;
        }

        // Extraire toutes les valeurs avant le thread async
        final Long   rdvId          = rdv.getIdrdv();
        final Long   userId         = charge.getId();
        final String chargeEmail    = charge.getEmail();
        final String storedEventId  = rdv.getOutlookEventId();
        final String tiersNom       = rdv.getTiers() != null ? rdv.getTiers().getNom() : "Client Inconnu";
        final String rdvSubject     = "RDV - " + tiersNom;
        final String searchDateStr  = rdv.getDateEntretient() != null
                ? rdv.getDateEntretient().toString() : LocalDateTime.now().toLocalDate().toString();

        CompletableFuture.runAsync(() -> {
            log.info("Graph → Suppression calendrier RDV {} userId={} (storedEventId={})",
                    rdvId, userId, storedEventId != null ? storedEventId : "absent");
            try {
                // ── Étape 1 : utiliser l'ID stocké ou chercher par sujet ──
                String eventIdToDelete = storedEventId;

                if (eventIdToDelete == null || eventIdToDelete.isBlank()) {
                    log.info("Graph → Fallback : recherche de '{}' dans le calendrier de {}",
                            rdvSubject, chargeEmail);
                    eventIdToDelete = findEventIdBySubject(
                            charge, rdvSubject, searchDateStr, hasUserToken, chargeEmail);

                    if (eventIdToDelete == null) {
                        log.warn("Graph → Aucun événement '{}' trouvé — rien à supprimer (RDV {})",
                                rdvSubject, rdvId);
                        return;
                    }
                    log.info("Graph → Événement trouvé par fallback : id={}", eventIdToDelete);
                }

                // ── Étape 2 : suppression ──
                if (hasUserToken) {
                    String accessToken = userTokenService.getAccessTokenForUser(charge);
                    deleteEventWithToken(eventIdToDelete, accessToken);
                } else {
                    deleteEvent(eventIdToDelete, chargeEmail);
                }

                // ── Étape 3 : nettoyer l'ID en base ──
                final String finalId = eventIdToDelete;
                rdvRepository.findById(rdvId).ifPresent(r -> {
                    if (finalId.equals(r.getOutlookEventId())) {
                        r.setOutlookEventId(null);
                        rdvRepository.save(r);
                    }
                });

                log.info("Graph → Événement Outlook supprimé avec succès pour RDV {}", rdvId);
            } catch (Exception e) {
                log.error("Graph → Échec suppression événement Outlook pour RDV {} : {}", rdvId, e.getMessage());
            }
        });
    }

    /**
     * Cherche un événement dans le calendrier par sujet sur la journée du RDV.
     * Retourne l'ID de l'événement trouvé, ou null si introuvable.
     */
    @SuppressWarnings("unchecked")
    private String findEventIdBySubject(User charge, String subject,
                                        String dateStr, boolean hasUserToken, String chargeEmail) {
        try {
            String baseUrl = hasUserToken
                    ? GRAPH_BASE + "/me"
                    : GRAPH_BASE + userPath(chargeEmail);

            String url = UriComponentsBuilder
                    .fromHttpUrl(baseUrl + "/calendarView")
                    .queryParam("startDateTime", dateStr + "T00:00:00Z")
                    .queryParam("endDateTime",   dateStr + "T23:59:59Z")
                    .queryParam("$select", "id,subject")
                    .queryParam("$top", 50)
                    .toUriString();

            HttpHeaders h;
            if (hasUserToken) {
                h = new HttpHeaders();
                h.setBearerAuth(userTokenService.getAccessTokenForUser(charge));
                h.setAccept(List.of(MediaType.APPLICATION_JSON));
                h.set("Prefer", "outlook.timezone=\"" + DEFAULT_TZ + "\"");
            } else {
                h = authHeaders();
            }

            ResponseEntity<Map> resp = restTemplate.exchange(
                    url, HttpMethod.GET, new HttpEntity<>(h), Map.class);

            if (resp.getBody() == null) return null;
            List<Map<String, Object>> items =
                    (List<Map<String, Object>>) resp.getBody().get("value");
            if (items == null) return null;

            return items.stream()
                    .filter(item -> subject.equalsIgnoreCase((String) item.get("subject")))
                    .map(item -> (String) item.get("id"))
                    .findFirst()
                    .orElse(null);

        } catch (Exception e) {
            log.warn("Graph → Erreur recherche événement '{}' : {}", subject, e.getMessage());
            return null;
        }
    }

    /** Suppression via token personnel (mode délégué) — DELETE /me/events/{id} */
    private void deleteEventWithToken(String eventId, String accessToken) {
        String url = GRAPH_BASE + "/me/events/" + eventId;
        log.info("Graph → DELETE event (user token) url={}", url);

        HttpHeaders h = new HttpHeaders();
        h.setBearerAuth(accessToken);
        h.setAccept(List.of(MediaType.APPLICATION_JSON));

        try {
            restTemplate.exchange(url, HttpMethod.DELETE, new HttpEntity<>(h), Void.class);
            log.info("Graph → Événement {} supprimé (user token)", eventId);
        } catch (HttpClientErrorException e) {
            if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
                log.warn("Graph → Événement {} déjà supprimé ou introuvable, skip", eventId);
                return;
            }
            throw translateError("supprimer", e);
        }
    }

    /** Ancienne signature conservée pour compatibilité — redirige vers la nouvelle */
    public void syncRdvToCalendarAsync(String email, RendezVous rdv) {
        log.warn("Graph → syncRdvToCalendarAsync(email) déprécié — utilisez syncRdvToCalendarAsync(User, RendezVous)");
        syncRdvToCalendarAsync(rdv.getUser(), rdv);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // POST events — Créer un événement Outlook
    // Mode délégué  → /me/events
    // Mode app      → /users/{userId}/events
    // ─────────────────────────────────────────────────────────────────────────

    /** Créer un événement en utilisant un token externe (token du chargé). */
    private GraphEventResponse createEventWithToken(GraphEventRequest req, String accessToken) {
        String url = GRAPH_BASE + "/me/events";
        log.info("Graph → CREATE event (user token) url={} subject={}", url, req.getSubject());

        try {
            HttpHeaders h = new HttpHeaders();
            h.setBearerAuth(accessToken);
            h.setContentType(MediaType.APPLICATION_JSON);
            h.setAccept(List.of(MediaType.APPLICATION_JSON));
            h.set("Prefer", "outlook.timezone=\"" + DEFAULT_TZ + "\"");

            ResponseEntity<Map> resp = restTemplate.exchange(
                    url, HttpMethod.POST,
                    new HttpEntity<>(buildPayload(req), h),
                    Map.class);
            log.info("Graph → événement créé HTTP {}", resp.getStatusCode());
            return parseEvent(resp.getBody());
        } catch (HttpClientErrorException | HttpServerErrorException e) {
            log.error("Graph → CREATE (user token) erreur : {}", e.getMessage());
            throw translateError("créer", e);
        }
    }

    public GraphEventResponse createEvent(GraphEventRequest req) {
        String url = GRAPH_BASE + userPath(req.getUserEmail()) + "/events";
        log.info("Graph → CREATE event url={} subject={}", url, req.getSubject());

        try {
            ResponseEntity<Map> resp = restTemplate.exchange(
                    url, HttpMethod.POST,
                    new HttpEntity<>(buildPayload(req), authHeaders()),
                    Map.class);
            log.info("Graph → événement créé HTTP {}", resp.getStatusCode());
            return parseEvent(resp.getBody());
        } catch (HttpClientErrorException | HttpServerErrorException e) {
            log.error("Graph → CREATE erreur : {} — {}",
                    e instanceof HttpClientErrorException hce ? hce.getStatusCode() : "5xx",
                    e instanceof HttpClientErrorException hce ? hce.getResponseBodyAsString() : e.getMessage());
            throw translateError("créer", e);
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // DELETE /users/{userId}/events/{eventId} — Supprimer un événement
    // ─────────────────────────────────────────────────────────────────────────

    public void deleteEvent(String eventId) {
        deleteEvent(eventId, null);
    }

    public void deleteEvent(String eventId, String userId) {
        String url = GRAPH_BASE + userPath(userId) + "/events/" + eventId;
        log.info("Graph → DELETE event url={}", url);

        try {
            restTemplate.exchange(url, HttpMethod.DELETE,
                    new HttpEntity<>(authHeaders()), Void.class);
            log.info("Graph → événement {} supprimé", eventId);
        } catch (HttpClientErrorException e) {
            if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
                // Idempotent : déjà supprimé, on ignore silencieusement
                log.warn("Graph → événement {} introuvable, skip suppression", eventId);
                return;
            }
            throw translateError("supprimer", e);
        } catch (HttpServerErrorException e) {
            throw translateError("supprimer", e);
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // GET /users/{userId}/calendarView — Lister les événements
    // ─────────────────────────────────────────────────────────────────────────

    public List<GraphEventResponse> listEvents(int daysAhead) {
        return listEvents(null, daysAhead);
    }

    @SuppressWarnings("unchecked")
    public List<GraphEventResponse> listEvents(String userId, int daysAhead) {
        String start = LocalDate.now() + "T00:00:00Z";
        String end   = LocalDate.now().plusDays(Math.max(1, daysAhead)) + "T23:59:59Z";

        String url = UriComponentsBuilder
                .fromHttpUrl(GRAPH_BASE + userPath(userId) + "/calendarView")
                .queryParam("startDateTime", start)
                .queryParam("endDateTime",   end)
                .queryParam("$select", "id,subject,start,end,location,webLink,organizer,responseStatus")
                .queryParam("$top",     100)
                .queryParam("$orderby", "start/dateTime asc")
                .toUriString();

        log.info("Graph → LIST events [{}] +{}j", daysAhead);

        try {
            ResponseEntity<Map> resp = restTemplate.exchange(
                    url, HttpMethod.GET,
                    new HttpEntity<>(authHeaders()),
                    Map.class);

            List<Map<String, Object>> items =
                    (List<Map<String, Object>>) resp.getBody().get("value");

            return items == null ? Collections.emptyList()
                    : items.stream().map(this::parseEvent).collect(Collectors.toList());

        } catch (HttpClientErrorException | HttpServerErrorException e) {
            throw translateError("lister", e);
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PATCH /users/{userId}/events/{eventId} — Modifier un événement
    // ─────────────────────────────────────────────────────────────────────────

    public GraphEventResponse updateEvent(String eventId, GraphEventRequest req) {
        String url = GRAPH_BASE + userPath(req.getUserEmail()) + "/events/" + eventId;
        log.info("Graph → PATCH event url={}", url);

        try {
            ResponseEntity<Map> resp = restTemplate.exchange(
                    url, HttpMethod.PATCH,
                    new HttpEntity<>(buildPayload(req), authHeaders()),
                    Map.class);
            return parseEvent(resp.getBody());
        } catch (HttpClientErrorException | HttpServerErrorException e) {
            throw translateError("modifier", e);
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Helpers privés
    // ─────────────────────────────────────────────────────────────────────────

    private HttpHeaders authHeaders() {
        HttpHeaders h = new HttpHeaders();
        h.setBearerAuth(tokenService.getAccessToken());
        h.setContentType(MediaType.APPLICATION_JSON);
        h.setAccept(List.of(MediaType.APPLICATION_JSON));
        // Graph retourne les dates dans la timezone demandée
        h.set("Prefer", "outlook.timezone=\"" + DEFAULT_TZ + "\"");
        return h;
    }

    private String resolveUserId(String userIdOrEmail) {
        return (userIdOrEmail != null && !userIdOrEmail.isBlank())
                ? userIdOrEmail : defaultUserId;
    }

    /**
     * Retourne le segment d'URL utilisateur selon le mode OAuth actif.
     * Mode délégué (refresh_token) → "/me"           (token scopé à l'utilisateur connecté)
     * Mode app (client_credentials) → "/users/{uid}" (requiert licence Exchange)
     */
    private String userPath(String userIdOrEmail) {
        if (tokenService.isDelegatedMode()) {
            return "/me";
        }
        return "/users/" + resolveUserId(userIdOrEmail);
    }

    private Map<String, Object> buildPayload(GraphEventRequest req) {
        String tz = hasText(req.getTimeZone()) ? req.getTimeZone() : DEFAULT_TZ;

        Map<String, Object> p = new LinkedHashMap<>();
        p.put("subject", req.getSubject());
        p.put("start",   Map.of("dateTime", req.getStartDateTime(), "timeZone", tz));
        p.put("end",     Map.of("dateTime", req.getEndDateTime(),   "timeZone", tz));

        if (hasText(req.getLocation()))
            p.put("location", Map.of("displayName", req.getLocation()));

        if (hasText(req.getBodyHtml()))
            p.put("body", Map.of("contentType", "HTML", "content", req.getBodyHtml()));

        if (req.getAttendees() != null && !req.getAttendees().isEmpty()) {
            List<Map<String, Object>> attendees = req.getAttendees().stream()
                    .filter(email -> email != null && email.contains("@"))
                    .map(email -> Map.<String, Object>of(
                            "emailAddress", Map.of("address", email),
                            "type", "required"))
                    .collect(Collectors.toList());
            if (!attendees.isEmpty()) p.put("attendees", attendees);
        }

        p.put("isReminderOn", true);
        p.put("reminderMinutesBeforeStart", 15);
        return p;
    }

    @SuppressWarnings("unchecked")
    private GraphEventResponse parseEvent(Map<String, Object> m) {
        GraphEventResponse r = new GraphEventResponse();
        r.setId((String) m.get("id"));
        r.setSubject((String) m.get("subject"));
        r.setWebLink((String) m.get("webLink"));

        Map<String, Object> start = (Map<String, Object>) m.get("start");
        Map<String, Object> end   = (Map<String, Object>) m.get("end");
        if (start != null) { r.setStartDateTime((String) start.get("dateTime")); r.setTimeZone((String) start.get("timeZone")); }
        if (end   != null)   r.setEndDateTime((String) end.get("dateTime"));

        Map<String, Object> loc = (Map<String, Object>) m.get("location");
        if (loc != null) r.setLocation((String) loc.get("displayName"));

        Map<String, Object> org = (Map<String, Object>) m.get("organizer");
        if (org != null) {
            Map<String, Object> ea = (Map<String, Object>) org.get("emailAddress");
            if (ea != null) r.setOrganizer((String) ea.get("address"));
        }

        Map<String, Object> rs = (Map<String, Object>) m.get("responseStatus");
        if (rs != null) r.setResponseStatus(String.valueOf(rs.get("response")).toLowerCase());

        return r;
    }

    private ResponseStatusException translateError(String action, Exception e) {
        if (e instanceof HttpClientErrorException hce) {
            int code = hce.getStatusCode().value();
            log.error("Graph → échec [{}] HTTP {} : {}", action, code, hce.getResponseBodyAsString());

            HttpStatus mapped = switch (code) {
                case 400 -> HttpStatus.BAD_REQUEST;
                case 401 -> HttpStatus.UNAUTHORIZED;
                case 403 -> HttpStatus.FORBIDDEN;
                case 404 -> HttpStatus.NOT_FOUND;
                case 429 -> HttpStatus.TOO_MANY_REQUESTS;
                default  -> HttpStatus.BAD_GATEWAY;
            };
            String msg = switch (code) {
                case 401 -> "Token Microsoft Graph invalide ou expiré.";
                case 403 -> "Permission refusée — vérifiez Calendars.ReadWrite (Application) dans Entra ID.";
                case 404 -> "Utilisateur " + defaultUserId + " introuvable dans Microsoft 365.";
                case 429 -> "Limite Graph dépassée, réessayez dans quelques secondes.";
                default  -> "Erreur Graph [" + action + "] HTTP " + code;
            };
            return new ResponseStatusException(mapped, msg, hce);
        }
        log.error("Graph → erreur serveur [{}] : {}", action, e.getMessage());
        return new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                "Erreur serveur Graph : " + e.getMessage(), e);
    }

    private static boolean hasText(String s) { return s != null && !s.isBlank(); }
}
