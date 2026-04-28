package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.RdvObjet;

@Repository
public interface RdvObjetRepository extends JpaRepository<RdvObjet, Long> {
}
