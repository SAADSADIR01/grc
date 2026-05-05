package com.grc.cr.service;

import com.grc.cr.entity.UserRole;

import java.util.List;
import java.util.Optional;

public interface UserRoleService {
    List<UserRole> findAll();
    Optional<UserRole> findById(Long id);
    UserRole save(UserRole userRole);
    void deleteById(Long id);
}