package com.grc.cr.repository;

import com.grc.cr.entity.Tiers;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TiersRepository extends JpaRepository<Tiers, Long> {

    List<Tiers> findByNomContainingIgnoreCaseOrReferenceContainingIgnoreCase(String nom, String reference);
}
