package com.grc.cr.service;

import com.grc.cr.entity.RendezVous;

import java.util.List;
import java.util.Optional;

public class RendezVousServiceImpl implements RendezVousService {

    private final RendezVousService RendezVousService;

    public RendezVousServiceImpl(RendezVousService rendezVousService) {
        RendezVousService = rendezVousService;
    }


    @Override
    public List<RendezVous> findAll() {
        return List.of();
    }

    @Override
    public Optional<RendezVous> findbyId(Long id) {
        return Optional.empty();
    }

    @Override
    public RendezVous save(RendezVous rendezVous) {
        return null;
    }

    @Override
    public void deleteById(Long idrdv) {

    }
}
