package com.grc.cr.service;

import com.grc.cr.entity.Tiers;
import com.grc.cr.repository.TiersRepository; // Import indispensable !
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TiersServiceImpl implements TiersService {

    // On injecte le Repository, et SURTOUT PAS le Service
    private final TiersRepository tiersRepository;

    public TiersServiceImpl(TiersRepository tiersRepository) {
        this.tiersRepository = tiersRepository;
    }

    @Override
    public List<Tiers> findAll() {
        // Retourne la liste des tiers depuis la base de données
        return tiersRepository.findAll();
    }

    @Override
    public Optional<Tiers> findById(Long id) {
        // Cherche un tiers par son ID
        return tiersRepository.findById(id);
    }

    @Override
    public Tiers save(Tiers tiers) {
        // Sauvegarde ou met à jour le tiers
        return tiersRepository.save(tiers);
    }

    @Override
    public void deleteById(Long id) {
        // Supprime le tiers par son ID
        tiersRepository.deleteById(id);
    }
}