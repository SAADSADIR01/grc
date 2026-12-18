package com.grc.cr.dto;

import lombok.Data;

import java.util.List;

@Data
public class GraphEventRequest {

    /** Sujet de l'événement, ex. "RDV - Tiers ACME" */
    private String subject;

    /**
     * Date/heure de début au format ISO-8601 sans timezone,
     * ex. "2024-06-20T09:00:00". La timezone est fournie séparément.
     */
    private String startDateTime;

    /**
     * Date/heure de fin, même format que startDateTime.
     */
    private String endDateTime;

    /** Timezone IANA, défaut : "Africa/Casablanca" */
    private String timeZone;

    /** Lieu physique ou salle de réunion */
    private String location;

    /** Corps du message en HTML */
    private String bodyHtml;

    /** Liste d'emails des participants (REQUIRED attendees) */
    private List<String> attendees;

    /**
     * Email Microsoft 365 de l'utilisateur dont on gère le calendrier.
     * Si null, l'email est extrait du JWT Keycloak de l'appelant.
     */
    private String userEmail;
}
