package com.grc.cr.service;

import com.grc.cr.entity.PointOrdreDuJour;
import com.grc.cr.repository.PointOrdreDuJourRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PointOrdreDuJourServiceImpl implements PointOrdreDuJourService {

    private final PointOrdreDuJourRepository pointOrdreDuJourRepository; // ✅ minuscule

    // ✅ Constructeur propre — uniquement le repository
    public PointOrdreDuJourServiceImpl(PointOrdreDuJourRepository pointOrdreDuJourRepository) {
        this.pointOrdreDuJourRepository = pointOrdreDuJourRepository;
    }

    @Override
    public List<PointOrdreDuJour> findAll() {
        return pointOrdreDuJourRepository.findAll();
    }

    @Override
    public Optional<PointOrdreDuJour> findById(Long id) {
        return pointOrdreDuJourRepository.findById(id);
    }

    @Override
    public PointOrdreDuJour save(PointOrdreDuJour pointOrdreDuJour) {
        return pointOrdreDuJourRepository.save(pointOrdreDuJour);
    }

    @Override
    public void deleteById(Long id) {
        pointOrdreDuJourRepository.deleteById(id);
    }
}