package com.grc.cr.entity;

import java.time.LocalDateTime;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
@Entity
@Table(name="Rendez_vous")
public class RendezVous {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_RDV")
    private Long idrdv;

    @Column(name = "date_entretient")
    private LocalDateTime dateEntretient;

    @Column(name="heure_debut")
    private LocalDateTime heuredebut;
    @Column(name = "HEURE_FIN")
    private LocalDateTime heureFin;

    @Column(name = "DUREE")
    private Integer duree;

    @Column(name = "LIEU")
    private String lieu;

    @Column(name = "COMMENTAIRE")
    private String commentaire;

    @Column(name = "STATUT")
    private String statut;

    @Column(name = "MOTIF_ANNULATION")
    private String motifAnnulation;
public Long getIdrdv(){
    return idrdv;
}
public void setIdrdv(Long idrv){
    this.idrdv=idrv;
  }
public LocalDateTime getdateEntretient(){
    return dateEntretient;
}
public void setDateEntretient(LocalDateTime dateEntretient){
    this.dateEntretient=dateEntretient;
}
    public LocalDateTime getHeureDepart() {
        return heuredebut;
    }

    public void setHeureDepart(LocalDateTime heuredebut) {
        this.heuredebut = heuredebut;
    }

    public LocalDateTime getHeureFin() {
        return heureFin;
    }

    public void setHeureFin(LocalDateTime heureFin) {
        this.heureFin = heureFin;
    }

    public Integer getDuree() {
        return duree;
    }

    public void setDuree(Integer duree) {
        this.duree = duree;
    }

    public String getLieu() {
        return lieu;
    }

    public void setLieu(String lieu) {
        this.lieu = lieu;
    }

    public String getCommentaire() {
        return commentaire;
    }

    public void setCommentaire(String commentaire) {
        this.commentaire = commentaire;
    }

    public String getStatut() {
        return statut;
    }

    public void setStatut(String statut) {
        this.statut = statut;
    }

    public String getMotifAnnulation() {
        return motifAnnulation;
    }

    public void setMotifAnnulation(String motifAnnulation) {
        this.motifAnnulation = motifAnnulation;
    }
}
