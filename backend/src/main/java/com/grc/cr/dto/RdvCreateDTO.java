package com.grc.cr.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class RdvCreateDTO {
    private LocalDate dateEntretient;
    private LocalDateTime heureDebut;
    private LocalDateTime heureFin;
    private String lieu;
    private String commentaire;
    private Long tiersId;
    private Long userId;
    private Long agenceId;
    private List<Long> objetIds;

    public LocalDate getDateEntretient() { return dateEntretient; }
    public void setDateEntretient(LocalDate dateEntretient) { this.dateEntretient = dateEntretient; }

    public LocalDateTime getHeureDebut() { return heureDebut; }
    public void setHeureDebut(LocalDateTime heureDebut) { this.heureDebut = heureDebut; }

    public LocalDateTime getHeureFin() { return heureFin; }
    public void setHeureFin(LocalDateTime heureFin) { this.heureFin = heureFin; }

    public String getLieu() { return lieu; }
    public void setLieu(String lieu) { this.lieu = lieu; }

    public String getCommentaire() { return commentaire; }
    public void setCommentaire(String commentaire) { this.commentaire = commentaire; }

    public Long getTiersId() { return tiersId; }
    public void setTiersId(Long tiersId) { this.tiersId = tiersId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getAgenceId() { return agenceId; }
    public void setAgenceId(Long agenceId) { this.agenceId = agenceId; }

    public List<Long> getObjetIds() { return objetIds; }
    public void setObjetIds(List<Long> objetIds) { this.objetIds = objetIds; }
}
