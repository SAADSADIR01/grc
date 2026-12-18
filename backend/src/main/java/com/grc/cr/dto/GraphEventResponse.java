package com.grc.cr.dto;

import lombok.Data;

@Data
public class GraphEventResponse {

    /** ID unique de l'événement Outlook (à stocker pour pouvoir le supprimer) */
    private String id;

    private String subject;
    private String startDateTime;
    private String endDateTime;
    private String timeZone;
    private String location;

    /** Lien direct vers l'événement dans Outlook Web */
    private String webLink;

    /** Email de l'organisateur */
    private String organizer;

    /** Statut de réponse : "accepted", "tentative", "declined", "none" */
    private String responseStatus;
}
