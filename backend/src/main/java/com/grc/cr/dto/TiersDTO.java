package com.grc.cr.dto;

public class TiersDTO {
    private Long id;
    private String reference;
    private String nom;

    public TiersDTO() {}

    public TiersDTO(Long id, String reference, String nom) {
        this.id = id;
        this.reference = reference;
        this.nom = nom;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getReference() { return reference; }
    public void setReference(String reference) { this.reference = reference; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
}
