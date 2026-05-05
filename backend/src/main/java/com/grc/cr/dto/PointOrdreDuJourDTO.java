package com.grc.cr.dto;

public class PointOrdreDuJourDTO {
    private Long id;
    private String libelle;
    private Integer ordre;

    public PointOrdreDuJourDTO() {}

    public PointOrdreDuJourDTO(Long id, String libelle, Integer ordre) {
        this.id = id;
        this.libelle = libelle;
        this.ordre = ordre;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getLibelle() { return libelle; }
    public void setLibelle(String libelle) { this.libelle = libelle; }

    public Integer getOrdre() { return ordre; }
    public void setOrdre(Integer ordre) { this.ordre = ordre; }
}
