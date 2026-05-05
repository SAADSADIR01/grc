package com.grc.cr.service;

import com.grc.cr.dto.*;
import com.grc.cr.entity.*;
import com.grc.cr.repository.CompteRenduRepository;
import com.grc.cr.repository.PointOrdreDuJourRepository;
import com.grc.cr.repository.RdvObjetRepository;
import com.grc.cr.repository.UserRoleRepository;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class DtoMapper {

    private final RdvObjetRepository rdvObjetRepo;
    private final CompteRenduRepository crRepo;
    private final PointOrdreDuJourRepository pojRepo;
    private final UserRoleRepository userRoleRepo;

    public DtoMapper(RdvObjetRepository rdvObjetRepo,
                     CompteRenduRepository crRepo,
                     PointOrdreDuJourRepository pojRepo,
                     UserRoleRepository userRoleRepo) {
        this.rdvObjetRepo = rdvObjetRepo;
        this.crRepo = crRepo;
        this.pojRepo = pojRepo;
        this.userRoleRepo = userRoleRepo;
    }

    public AgenceDTO toAgenceDTO(Agence a) {
        if (a == null) return null;
        return new AgenceDTO(a.getId(), a.getCode(), a.getNom());
    }

    public TiersDTO toTiersDTO(Tiers t) {
        if (t == null) return null;
        return new TiersDTO(t.getId(), t.getReference(), t.getNom());
    }

    public ObjetEntretienDTO toObjetDTO(ObjetEntretien o) {
        if (o == null) return null;
        return new ObjetEntretienDTO(o.getId(), o.getLibelle());
    }

    public UserDTO toUserDTO(User user) {
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setNom(user.getNom());
        dto.setPrenom(user.getPrenom());
        dto.setEnabled(user.getEnabled());
        dto.setKeycloakId(user.getKeycloakId());

        if (user.getAgence() != null) {
            dto.setAgenceId(user.getAgence().getId());
            dto.setAgenceNom(user.getAgence().getNom());
        }

        // ✅ Charger les rôles via repository — pas via user.getRoles()
        List<String> roles = userRoleRepo.findByUserId(user.getId())
                .stream()
                .map(ur -> ur.getRole().getName())
                .collect(Collectors.toList());
        dto.setRoles(roles);

        return dto;
    }


    public RendezVousDTO toRdvDTO(RendezVous r) {
        if (r == null) return null;
        RendezVousDTO dto = new RendezVousDTO();
        dto.setId(r.getIdrdv());
        dto.setDateEntretient(r.getDateEntretient());
        dto.setHeureDebut(r.getHeureDepart());
        dto.setHeureFin(r.getHeureFin());
        dto.setDuree(r.getDuree());
        dto.setLieu(r.getLieu());
        dto.setCommentaire(r.getCommentaire());
        dto.setStatut(r.getStatut());
        dto.setMotifAnnulation(r.getMotifAnnulation());
        dto.setTiers(toTiersDTO(r.getTiers()));
        dto.setUser(toUserDTO(r.getUser()));
        dto.setAgence(toAgenceDTO(r.getAgence()));

        List<ObjetEntretienDTO> objets = rdvObjetRepo.findByRendezVousIdrdv(r.getIdrdv()).stream()
                .map(ro -> toObjetDTO(ro.getObjetEntretien()))
                .collect(Collectors.toList());
        dto.setObjets(objets);

        boolean hasCr = crRepo.findByRendezVousIdrdv(r.getIdrdv()).isPresent();
        dto.setHasCr(hasCr);
        return dto;
    }

    public PointOrdreDuJourDTO toPojDTO(PointOrdreDuJour p) {
        if (p == null) return null;
        return new PointOrdreDuJourDTO(p.getId(), p.getLibelle(), p.getOrdre());
    }

    public CompteRenduDTO toCrDTO(CompteRendu cr) {
        if (cr == null) return null;
        CompteRenduDTO dto = new CompteRenduDTO();
        dto.setId(cr.getId());
        dto.setRdvId(cr.getRendezVous() != null ? cr.getRendezVous().getIdrdv() : null);
        dto.setRendezVous(toRdvDTO(cr.getRendezVous()));
        dto.setContenu(cr.getContenu());
        dto.setStatut(cr.getStatut());
        dto.setDateCreation(cr.getDateCreation());
        dto.setDateValidation(cr.getDateValidation());
        dto.setDateProchaineRdv(cr.getDateProchaineRdv());

        List<PointOrdreDuJourDTO> points = pojRepo.findByCompteRenduIdOrderByOrdreAsc(cr.getId()).stream()
                .map(this::toPojDTO)
                .collect(Collectors.toList());
        dto.setPointsOrdreDuJour(points);

        dto.setCreateNextRdv("VALIDE".equals(cr.getStatut()) && cr.getDateProchaineRdv() != null);
        return dto;
    }
}
