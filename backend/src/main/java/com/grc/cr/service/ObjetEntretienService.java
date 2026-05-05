package com.grc.cr.service;

import com.grc.cr.entity.ObjetEntretien;

import java.util.List;
import java.util.Optional;

public interface ObjetEntretienService {
    List<ObjetEntretien> findAll();
    Optional<ObjetEntretien> findById(Long id);
    ObjetEntretien save(ObjetEntretien objetEntretien);
    void deleteById(Long id);
}