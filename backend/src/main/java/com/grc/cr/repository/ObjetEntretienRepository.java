package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.ObjetEntretien;

@Repository
public interface ObjetEntretienRepository extends JpaRepository<ObjetEntretien, Long> {
}
