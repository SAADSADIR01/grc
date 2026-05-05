package com.grc.cr.repository;

import com.grc.cr.entity.RdvObjet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface RdvObjetRepository extends JpaRepository<RdvObjet, Long> {

    List<RdvObjet> findByRendezVousIdrdv(Long idRdv);

    @Transactional
    void deleteByRendezVousIdrdv(Long idRdv);
}
