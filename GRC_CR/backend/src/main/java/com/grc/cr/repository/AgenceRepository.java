package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.Agence;

@Repository
public interface AgenceRepository extends JpaRepository<Agence, Long> {
}
