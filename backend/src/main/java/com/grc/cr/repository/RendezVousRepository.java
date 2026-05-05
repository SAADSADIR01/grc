package com.grc.cr.repository;

import com.grc.cr.entity.RendezVous;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface RendezVousRepository extends JpaRepository<RendezVous, Long> {

    List<RendezVous> findByUserId(Long userId);

    List<RendezVous> findByAgenceId(Long agenceId);

    List<RendezVous> findByStatut(String statut);

    List<RendezVous> findByUserIdAndDateEntretientBetween(Long userId, LocalDate debut, LocalDate fin);

    @Query("SELECT r FROM RendezVous r WHERE r.user.id = :userId AND r.dateEntretient >= CURRENT_DATE AND r.statut <> 'ANNULE' ORDER BY r.dateEntretient")
    List<RendezVous> findActiveByUserId(@Param("userId") Long userId);

    @Query("UPDATE RendezVous r SET r.statut = 'EXPIRE' WHERE r.dateEntretient < CURRENT_DATE AND r.statut = 'VALIDE'")
    @org.springframework.data.jpa.repository.Modifying
    @org.springframework.transaction.annotation.Transactional
    int expireOldRdv();
}
