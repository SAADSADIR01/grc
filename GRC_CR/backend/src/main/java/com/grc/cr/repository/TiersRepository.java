package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.Tiers;

@Repository
public interface TiersRepository extends JpaRepository<Tiers, Long> {
}
