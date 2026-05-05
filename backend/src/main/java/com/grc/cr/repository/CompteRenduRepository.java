package com.grc.cr.repository;

import com.grc.cr.entity.CompteRendu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CompteRenduRepository extends JpaRepository<CompteRendu, Long> {

    Optional<CompteRendu> findByRendezVousIdrdv(Long idRdv);

    List<CompteRendu> findByStatut(String statut);

    List<CompteRendu> findByRendezVousAgenceId(Long agenceId);

    List<CompteRendu> findByRendezVousUserId(Long userId);
}
