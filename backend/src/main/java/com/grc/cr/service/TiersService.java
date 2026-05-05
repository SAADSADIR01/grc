package com.grc.cr.service;

import com.grc.cr.entity.Tiers;

import java.util.List;
import java.util.Optional;

public interface TiersService {
    List<Tiers> findAll();
    Optional<Tiers> findById(Long id);
    Tiers save(Tiers tiers);
    void deleteById(Long id);
}