package com.grc.cr.service;

import com.grc.cr.entity.ObjetEntretien;
import com.grc.cr.repository.ObjetEntretienRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ObjetEntretienServiceImpl implements ObjetEntretienService {

    private final ObjetEntretienRepository objetEntretienRepository;

    // ✅ Constructeur avec UNIQUEMENT le repository — jamais l'interface du service lui-même
    public ObjetEntretienServiceImpl(ObjetEntretienRepository objetEntretienRepository) {
        this.objetEntretienRepository = objetEntretienRepository;
    }

    @Override
    public List<ObjetEntretien> findAll() {
        return objetEntretienRepository.findAll();
    }

    @Override
    public Optional<ObjetEntretien> findById(Long id) {
        return Optional.empty();
    }



    @Override
    public ObjetEntretien save(ObjetEntretien objetEntretien) {
        return objetEntretienRepository.save(objetEntretien);
    }

    @Override
    public void deleteById(Long id) {

    }


}