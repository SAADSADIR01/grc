package com.grc.cr.service;

import com.grc.cr.entity.Agence;
import com.grc.cr.repository.AgenceRepository; // Make sure you import your repository
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AgenceServiceImpl implements AgenceService {

    // Inject the REPOSITORY, not the Service
    private final AgenceRepository agenceRepository;

    public AgenceServiceImpl(AgenceRepository agenceRepository) {
        this.agenceRepository = agenceRepository;
    }

    @Override
    public List<Agence> findAll() {
        // Actually fetch from the database instead of returning an empty list
        return agenceRepository.findAll();
    }

    @Override
    public Optional<Agence> findById(Long id) {
        return agenceRepository.findById(id);
    }

    @Override
    public Agence save(AgenceService AgenceService) {
        return null;
    }

    @Override
    public Optional<Agence> findById() {
        return Optional.empty();
    }

    @Override
    public Agence Save(AgenceService AgenceService) {
        return null;
    }

    @Override
    public void deleteById(Long id) {
        agenceRepository.deleteById(id);
    }
}