package com.grc.cr.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "OBJET_ENTRETIEN")
public class ObjetEntretien {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "objet_seq")
    @SequenceGenerator(name = "objet_seq", sequenceName = "OBJET_ENTRETIEN_SEQ", allocationSize = 1)
    private Long id;

    @Column(name = "libelle")
    private String libelle;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getLibelle() { return libelle; }
    public void setLibelle(String libelle) { this.libelle = libelle; }
}