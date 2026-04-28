package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.RendezVous;

@Repository
public interface    RendezVousRepository extends JpaRepository<RendezVous, Long> {
}
