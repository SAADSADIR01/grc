package com.grc.cr.service;

import com.grc.cr.entity.Agence;
import com.grc.cr.entity.RendezVous;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

public interface AgenceService{
    List<Agence> findAll();
    Optional<Agence> findById(Long Id);
    Agence save(AgenceService AgenceService);

    Optional<Agence> findById();

    Agence Save(AgenceService AgenceService);

    void deleteById(Long Id);




}
