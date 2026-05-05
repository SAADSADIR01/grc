package com.grc.cr.service;

import com.grc.cr.entity.RdvObjet;

import java.util.List;
import java.util.Optional;

public interface RdvObjetService {
    List<RdvObjet> findAll();
    Optional<RdvObjet> findById(Long id);
    RdvObjet save(RdvObjet rdvObjet);
    void deleteById(Long id);
}