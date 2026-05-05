package com.grc.cr.service;

import com.grc.cr.entity.RdvObjet;
import com.grc.cr.repository.RdvObjetRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RdvObjetServiceImpl implements RdvObjetService {

    private final RdvObjetRepository rdvObjetRepository;

    // ✅ Constructeur propre — uniquement le repository
    public RdvObjetServiceImpl(RdvObjetRepository rdvObjetRepository) {
        this.rdvObjetRepository = rdvObjetRepository;
    }

    @Override
    public List<RdvObjet> findAll() {
        return rdvObjetRepository.findAll();
    }

    @Override
    public Optional<RdvObjet> findById(Long id) {
        return rdvObjetRepository.findById(id);
    }

    @Override
    public RdvObjet save(RdvObjet rdvObjet) {
        return rdvObjetRepository.save(rdvObjet);
    }

    @Override
    public void deleteById(Long id) {
        rdvObjetRepository.deleteById(id);
    }
}