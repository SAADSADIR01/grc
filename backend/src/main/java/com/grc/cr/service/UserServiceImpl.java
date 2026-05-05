package com.grc.cr.service;

import com.grc.cr.entity.User;
import com.grc.cr.repository.UserRepository; // L'import indispensable !
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    // On injecte le Repository, et SURTOUT PAS le Service
    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public List<User> findAll() {
        // Retourne la liste des utilisateurs depuis la base de données
        return userRepository.findAll();
    }

    @Override
    public Optional<User> findById(Long id) {
        // Cherche un utilisateur par son ID
        return userRepository.findById(id);
    }

    @Override
    public User save(User user) {
        // Sauvegarde ou met à jour l'utilisateur en base
        return userRepository.save(user);
    }

    @Override
    public void deleteById(Long id) {
        // Supprime l'utilisateur par son ID
        userRepository.deleteById(id);
    }
}