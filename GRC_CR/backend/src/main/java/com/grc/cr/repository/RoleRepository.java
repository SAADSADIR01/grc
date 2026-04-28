package com.grc.cr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.grc.cr.entity.Role;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
}
