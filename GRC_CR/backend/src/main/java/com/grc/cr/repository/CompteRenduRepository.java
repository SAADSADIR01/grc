package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.CompteRendu;

@Repository
public interface CompteRenduRepository extends JpaRepository<CompteRendu, Long> {
}
