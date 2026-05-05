package com.grc.cr.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "RENDEZ_VOUS")
public class RendezVous {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "rdv_seq")
    @SequenceGenerator(name = "rdv_seq", sequenceName = "RENDEZ_VOUS_SEQ", allocationSize = 1)
    @Column(name = "ID_RDV")
    private Long idrdv;

    @Column(name = "date_entretient")
    private LocalDate dateEntretient;

    @Column(name = "heure_debut")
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

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tiers_id")
    private Tiers tiers;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "agence_id")
    private Agence agence;

    public Long getIdrdv() { return idrdv; }
    public void setIdrdv(Long idrdv) { this.idrdv = idrdv; }

    public LocalDate getDateEntretient() { return dateEntretient; }
    public void setDateEntretient(LocalDate dateEntretient) { this.dateEntretient = dateEntretient; }

    public LocalDateTime getHeureDepart() { return heuredebut; }
    public void setHeureDepart(LocalDateTime heuredebut) { this.heuredebut = heuredebut; }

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

    public Tiers getTiers() { return tiers; }
    public void setTiers(Tiers tiers) { this.tiers = tiers; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Agence getAgence() { return agence; }
    public void setAgence(Agence agence) { this.agence = agence; }
}
