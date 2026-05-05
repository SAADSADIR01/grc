package com.grc.cr.service;

import com.grc.cr.dto.CompteRenduDTO;
import com.grc.cr.dto.RendezVousDTO;
import com.grc.cr.entity.RendezVous;
import com.grc.cr.entity.User;
import com.grc.cr.repository.CompteRenduRepository;
import com.grc.cr.repository.RendezVousRepository;
import com.grc.cr.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DirecteurService {

    private final RendezVousRepository rdvRepo;
    private final CompteRenduRepository crRepo;
    private final UserRepository userRepo;
    private final DtoMapper mapper;

    public DirecteurService(RendezVousRepository rdvRepo,
                            CompteRenduRepository crRepo,
                            UserRepository userRepo,
                            DtoMapper mapper) {
        this.rdvRepo = rdvRepo;
        this.crRepo = crRepo;
        this.userRepo = userRepo;
        this.mapper = mapper;
    }

    public List<RendezVousDTO> findRdvByAgence(Long agenceId) {
        return rdvRepo.findByAgenceId(agenceId).stream()
                .map(mapper::toRdvDTO)
                .collect(Collectors.toList());
    }

    public List<RendezVousDTO> findRdvByUser(Long userId) {
        return rdvRepo.findByUserId(userId).stream()
                .map(mapper::toRdvDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public RendezVousDTO reassignRdv(Long idRdv, Long idUser) {
        RendezVous rdv = rdvRepo.findById(idRdv)
                .orElseThrow(() -> new IllegalArgumentException("RDV introuvable: " + idRdv));
        User user = userRepo.findById(idUser)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable: " + idUser));
        rdv.setUser(user);
        return mapper.toRdvDTO(rdvRepo.save(rdv));
    }

    public CompteRenduDTO findCrByRdv(Long idRdv) {
        return crRepo.findByRendezVousIdrdv(idRdv)
                .map(mapper::toCrDTO)
                .orElseThrow(() -> new IllegalArgumentException("CR introuvable pour RDV: " + idRdv));
    }
}
