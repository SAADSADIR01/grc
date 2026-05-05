package com.grc.cr.repository;

import com.grc.cr.entity.PointOrdreDuJour;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface PointOrdreDuJourRepository extends JpaRepository<PointOrdreDuJour, Long> {

    List<PointOrdreDuJour> findByCompteRenduIdOrderByOrdreAsc(Long compteRenduId);

    @Transactional
    void deleteByCompteRenduId(Long compteRenduId);
}
