package com.grc.cr.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class RendezVousDTO {
    private Long id;
    private LocalDate dateEntretient;
    private LocalDateTime heureDebut;
    private LocalDateTime heureFin;
    private Integer duree;
    private String lieu;
    private String commentaire;
    private String statut;
    private String motifAnnulation;
    private TiersDTO tiers;
    private UserDTO user;
    private AgenceDTO agence;
    private List<ObjetEntretienDTO> objets;
    private Boolean hasCr;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDate getDateEntretient() { return dateEntretient; }
    public void setDateEntretient(LocalDate dateEntretient) { this.dateEntretient = dateEntretient; }

    public LocalDateTime getHeureDebut() { return heureDebut; }
    public void setHeureDebut(LocalDateTime heureDebut) { this.heureDebut = heureDebut; }

    public LocalDateTime getHeureFin() { return heureFin; }
    public void setHeureFin(LocalDateTime heureFin) { this.heureFin = heureFin; }

    public Integer getDuree() { return duree; }
    public void setDuree(Integer duree) { this.duree = duree; }

    public String getLieu() { return lieu; }
    public void setLieu(String lieu) { this.lieu = lieu; }

    public String getCommentaire() { return commentaire; }
    public void setCommentaire(String commentaire) { this.commentaire = commentaire; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public String getMotifAnnulation() { return motifAnnulation; }
    public void setMotifAnnulation(String motifAnnulation) { this.motifAnnulation = motifAnnulation; }

    public TiersDTO getTiers() { return tiers; }
    public void setTiers(TiersDTO tiers) { this.tiers = tiers; }

    public UserDTO getUser() { return user; }
    public void setUser(UserDTO user) { this.user = user; }

    public AgenceDTO getAgence() { return agence; }
    public void setAgence(AgenceDTO agence) { this.agence = agence; }

    public List<ObjetEntretienDTO> getObjets() { return objets; }
    public void setObjets(List<ObjetEntretienDTO> objets) { this.objets = objets; }

    public Boolean getHasCr() { return hasCr; }
    public void setHasCr(Boolean hasCr) { this.hasCr = hasCr; }
}
