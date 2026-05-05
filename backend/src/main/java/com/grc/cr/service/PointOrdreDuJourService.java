package com.grc.cr.service;

import com.grc.cr.entity.PointOrdreDuJour;

import java.util.List;
import java.util.Optional;

public interface PointOrdreDuJourService {
    List<PointOrdreDuJour> findAll();
    Optional<PointOrdreDuJour> findById(Long id);
    PointOrdreDuJour save(PointOrdreDuJour pointOrdreDuJour);
    void deleteById(Long id);
}