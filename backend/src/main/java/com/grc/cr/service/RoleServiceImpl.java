package com.grc.cr.service;

import com.grc.cr.entity.Role;
import com.grc.cr.repository.RoleRepository; // N'oubliez pas d'importer le Repository
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RoleServiceImpl implements RoleService {

    // On utilise le Repository, pas le Service
    private final RoleRepository roleRepository;

    // On injecte le Repository dans le constructeur
    public RoleServiceImpl(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public List<Role> findAll() {
        // On récupère toutes les données de la base
        return roleRepository.findAll();
    }

    @Override
    public Optional<Role> findById(Long id) {
        // On cherche le rôle par son ID
        return roleRepository.findById(id);
    }

    @Override
    public Role save(Role role) {
        // On sauvegarde le rôle en base
        return roleRepository.save(role);
    }

    @Override
    public void deleteById(Long id) {
        // On supprime le rôle
        roleRepository.deleteById(id);
    }
}