package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.PointOrdreDuJour;

@Repository
public interface PointOrdreDuJourRepository extends JpaRepository<PointOrdreDuJour, Long> {
}
