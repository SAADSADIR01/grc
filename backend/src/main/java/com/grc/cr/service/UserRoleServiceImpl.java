package com.grc.cr.service;

import com.grc.cr.entity.UserRole;
import com.grc.cr.repository.UserRoleRepository; // N'oubliez pas cet import !
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserRoleServiceImpl implements UserRoleService {

    // On injecte le Repository, et non le Service
    private final UserRoleRepository userRoleRepository;

    public UserRoleServiceImpl(UserRoleRepository userRoleRepository) {
        this.userRoleRepository = userRoleRepository;
    }

    @Override
    public List<UserRole> findAll() {
        // Retourne la liste des relations UserRole depuis la base
        return userRoleRepository.findAll();
    }

    @Override
    public Optional<UserRole> findById(Long id) {
        // Cherche une relation UserRole par son ID
        return userRoleRepository.findById(id);
    }

    @Override
    public UserRole save(UserRole userRole) {
        // Sauvegarde la relation UserRole en base
        return userRoleRepository.save(userRole);
    }

    @Override
    public void deleteById(Long id) {
        // Supprime la relation par son ID
        userRoleRepository.deleteById(id);
    }
}