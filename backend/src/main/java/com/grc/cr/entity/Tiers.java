package com.grc.cr.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "TIERS")
public class Tiers {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "tiers_seq")
    @SequenceGenerator(name = "tiers_seq", sequenceName = "TIERS_SEQ", allocationSize = 1)
    private Long id;

    @Column(name = "reference")
    private String reference;

    @Column(name = "nom")
    private String nom;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getReference() { return reference; }
    public void setReference(String reference) { this.reference = reference; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
}