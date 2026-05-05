package com.grc.cr.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class CompteRenduDTO {
    private Long id;
    private Long rdvId;
    private RendezVousDTO rendezVous;
    private String contenu;
    private String statut;
    private LocalDateTime dateCreation;
    private LocalDateTime dateValidation;
    private LocalDate dateProchaineRdv;
    private List<PointOrdreDuJourDTO> pointsOrdreDuJour;
    private Boolean createNextRdv;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getRdvId() { return rdvId; }
    public void setRdvId(Long rdvId) { this.rdvId = rdvId; }

    public RendezVousDTO getRendezVous() { return rendezVous; }
    public void setRendezVous(RendezVousDTO rendezVous) { this.rendezVous = rendezVous; }

    public String getContenu() { return contenu; }
    public void setContenu(String contenu) { this.contenu = contenu; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public LocalDateTime getDateCreation() { return dateCreation; }
    public void setDateCreation(LocalDateTime dateCreation) { this.dateCreation = dateCreation; }

    public LocalDateTime getDateValidation() { return dateValidation; }
    public void setDateValidation(LocalDateTime dateValidation) { this.dateValidation = dateValidation; }

    public LocalDate getDateProchaineRdv() { return dateProchaineRdv; }
    public void setDateProchaineRdv(LocalDate dateProchaineRdv) { this.dateProchaineRdv = dateProchaineRdv; }

    public List<PointOrdreDuJourDTO> getPointsOrdreDuJour() { return pointsOrdreDuJour; }
    public void setPointsOrdreDuJour(List<PointOrdreDuJourDTO> pointsOrdreDuJour) { this.pointsOrdreDuJour = pointsOrdreDuJour; }

    public Boolean getCreateNextRdv() { return createNextRdv; }
    public void setCreateNextRdv(Boolean createNextRdv) { this.createNextRdv = createNextRdv; }
}
