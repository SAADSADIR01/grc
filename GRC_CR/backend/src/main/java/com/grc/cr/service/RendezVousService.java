package com.grc.cr.service;

import com.grc.cr.entity.RendezVous;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public interface RendezVousService {
    List<RendezVous> findAll();
    Optional<RendezVous> findbyId(Long id);
    RendezVous save(RendezVous rendezVous);
void deleteById(Long idrdv);

}
