package com.grc.cr.service;

import com.grc.cr.entity.CompteRendu;
import com.grc.cr.repository.CompteRenduRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CompteRenduServiceImpl implements CompteRenduService {

    private final CompteRenduRepository compteRenduRepository;

    // ✅ Constructeur propre — uniquement le repository
    public CompteRenduServiceImpl(CompteRenduRepository compteRenduRepository) {
        this.compteRenduRepository = compteRenduRepository;
    }

    @Override
    public List<CompteRendu> findAll() {
        return compteRenduRepository.findAll();
    }

    @Override
    public Optional<CompteRendu> findbyId(long id) {
        return compteRenduRepository.findById(id);
    }

    @Override
    public CompteRendu save(CompteRendu compteRendu) {
        return compteRenduRepository.save(compteRendu);
    }

    @Override
    public void deletebyid(long id) {
        compteRenduRepository.deleteById(id);
    }
}