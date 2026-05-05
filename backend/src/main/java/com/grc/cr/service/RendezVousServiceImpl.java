package com.grc.cr.service;

import com.grc.cr.entity.RendezVous;
import com.grc.cr.repository.RendezVousRepository; // N'oubliez pas cet import !
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RendezVousServiceImpl implements RendezVousService {

    // 1. On déclare le Repository au lieu du Service
    private final RendezVousRepository rendezVousRepository;

    // 2. On injecte le Repository dans le constructeur
    public RendezVousServiceImpl(RendezVousRepository rendezVousRepository) {
        this.rendezVousRepository = rendezVousRepository;
    }

    @Override
    public List<RendezVous> findAll() {
        // On retourne les vraies données de la base
        return rendezVousRepository.findAll();
    }

    @Override
    public Optional<RendezVous> findbyId(Long id) {
        return Optional.empty();
    }

    @Override
    public RendezVous save(RendezVous rendezVous) {
        // On sauvegarde l'entité en base
        return rendezVousRepository.save(rendezVous);
    }

    @Override
    public void deleteById(Long idrdv) {
        // On supprime l'entité de la base
        rendezVousRepository.deleteById(idrdv);
    }
}