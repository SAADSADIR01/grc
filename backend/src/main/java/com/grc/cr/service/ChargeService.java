package com.grc.cr.service;

import com.grc.cr.dto.*;
import com.grc.cr.entity.*;
import com.grc.cr.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChargeService {

    private static final int MAX_DUREE_MIN = 540;

    private final RendezVousRepository rdvRepo;
    private final CompteRenduRepository crRepo;
    private final TiersRepository tiersRepo;
    private final ObjetEntretienRepository objetRepo;
    private final RdvObjetRepository rdvObjetRepo;
    private final PointOrdreDuJourRepository pojRepo;
    private final UserRepository userRepo;
    private final AgenceRepository agenceRepo;
    private final DtoMapper mapper;

    public ChargeService(RendezVousRepository rdvRepo,
                         CompteRenduRepository crRepo,
                         TiersRepository tiersRepo,
                         ObjetEntretienRepository objetRepo,
                         RdvObjetRepository rdvObjetRepo,
                         PointOrdreDuJourRepository pojRepo,
                         UserRepository userRepo,
                         AgenceRepository agenceRepo,
                         DtoMapper mapper) {
        this.rdvRepo = rdvRepo;
        this.crRepo = crRepo;
        this.tiersRepo = tiersRepo;
        this.objetRepo = objetRepo;
        this.rdvObjetRepo = rdvObjetRepo;
        this.pojRepo = pojRepo;
        this.userRepo = userRepo;
        this.agenceRepo = agenceRepo;
        this.mapper = mapper;
    }

    public List<RendezVousDTO> findMyRdv(Long userId) {
        return rdvRepo.findByUserId(userId).stream()
                .peek(this::refreshStatut)
                .map(mapper::toRdvDTO)
                .collect(Collectors.toList());
    }

    public RendezVousDTO findRdvById(Long id) {
        return rdvRepo.findById(id)
                .map(mapper::toRdvDTO)
                .orElseThrow(() -> new IllegalArgumentException("RDV introuvable: " + id));
    }

    @Transactional
    public RendezVousDTO createRdv(RdvCreateDTO dto) {
        validateRdvDates(dto.getDateEntretient(), dto.getHeureDebut(), dto.getHeureFin());

        RendezVous rdv = new RendezVous();
        rdv.setDateEntretient(dto.getDateEntretient());
        rdv.setHeureDepart(dto.getHeureDebut());
        rdv.setHeureFin(dto.getHeureFin());
        rdv.setDuree(calculateDuree(dto.getHeureDebut(), dto.getHeureFin()));
        rdv.setLieu(dto.getLieu());
        rdv.setCommentaire(dto.getCommentaire());
        rdv.setStatut("VALIDE");

        if (dto.getTiersId() != null) {
            rdv.setTiers(tiersRepo.findById(dto.getTiersId())
                    .orElseThrow(() -> new IllegalArgumentException("Tiers introuvable: " + dto.getTiersId())));
        }
        if (dto.getUserId() != null) {
            rdv.setUser(userRepo.findById(dto.getUserId())
                    .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable: " + dto.getUserId())));
        }
        if (dto.getAgenceId() != null) {
            rdv.setAgence(agenceRepo.findById(dto.getAgenceId())
                    .orElseThrow(() -> new IllegalArgumentException("Agence introuvable: " + dto.getAgenceId())));
        }

        RendezVous saved = rdvRepo.save(rdv);

        if (dto.getObjetIds() != null) {
            for (Long objetId : dto.getObjetIds()) {
                ObjetEntretien objet = objetRepo.findById(objetId)
                        .orElseThrow(() -> new IllegalArgumentException("Objet introuvable: " + objetId));
                RdvObjet rdvObjet = new RdvObjet();
                rdvObjet.setRendezVous(saved);
                rdvObjet.setObjetEntretien(objet);
                rdvObjetRepo.save(rdvObjet);
            }
        }

        return mapper.toRdvDTO(saved);
    }

    @Transactional
    public RendezVousDTO updateRdv(Long id, RdvCreateDTO dto) {
        RendezVous rdv = rdvRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("RDV introuvable: " + id));

        if ("ANNULE".equals(rdv.getStatut())) {
            throw new IllegalStateException("Impossible de modifier un RDV annulé");
        }

        validateRdvDates(dto.getDateEntretient(), dto.getHeureDebut(), dto.getHeureFin());

        rdv.setDateEntretient(dto.getDateEntretient());
        rdv.setHeureDepart(dto.getHeureDebut());
        rdv.setHeureFin(dto.getHeureFin());
        rdv.setDuree(calculateDuree(dto.getHeureDebut(), dto.getHeureFin()));
        rdv.setLieu(dto.getLieu());
        rdv.setCommentaire(dto.getCommentaire());

        if (dto.getTiersId() != null) {
            rdv.setTiers(tiersRepo.findById(dto.getTiersId()).orElse(null));
        }
        if (dto.getAgenceId() != null) {
            rdv.setAgence(agenceRepo.findById(dto.getAgenceId()).orElse(null));
        }

        rdvObjetRepo.deleteByRendezVousIdrdv(id);
        if (dto.getObjetIds() != null) {
            for (Long objetId : dto.getObjetIds()) {
                ObjetEntretien objet = objetRepo.findById(objetId).orElse(null);
                if (objet != null) {
                    RdvObjet rdvObjet = new RdvObjet();
                    rdvObjet.setRendezVous(rdv);
                    rdvObjet.setObjetEntretien(objet);
                    rdvObjetRepo.save(rdvObjet);
                }
            }
        }

        return mapper.toRdvDTO(rdvRepo.save(rdv));
    }

    @Transactional
    public RendezVousDTO cancelRdv(Long idRdv, String motif) {
        if (motif == null || motif.isBlank()) {
            throw new IllegalArgumentException("Le motif d'annulation est obligatoire");
        }
        RendezVous rdv = rdvRepo.findById(idRdv)
                .orElseThrow(() -> new IllegalArgumentException("RDV introuvable: " + idRdv));
        rdv.setStatut("ANNULE");
        rdv.setMotifAnnulation(motif);
        return mapper.toRdvDTO(rdvRepo.save(rdv));
    }

    @Transactional
    public CompteRenduDTO createCr(CompteRenduDTO dto) {
        RendezVous rdv = rdvRepo.findById(dto.getRdvId())
                .orElseThrow(() -> new IllegalArgumentException("RDV introuvable: " + dto.getRdvId()));

        if (crRepo.findByRendezVousIdrdv(dto.getRdvId()).isPresent()) {
            throw new IllegalStateException("Un CR existe déjà pour ce RDV");
        }

        CompteRendu cr = new CompteRendu();
        cr.setRendezVous(rdv);
        cr.setContenu(dto.getContenu());
        cr.setDateCreation(LocalDateTime.now());
        cr.setDateProchaineRdv(dto.getDateProchaineRdv());

        boolean valide = "VALIDE".equals(dto.getStatut());
        cr.setStatut(valide ? "VALIDE" : "EN_COURS");
        if (valide) cr.setDateValidation(LocalDateTime.now());

        CompteRendu saved = crRepo.save(cr);
        savePoj(saved, dto.getPointsOrdreDuJour());

        return mapper.toCrDTO(saved);
    }

    @Transactional
    public CompteRenduDTO updateCr(Long id, CompteRenduDTO dto) {
        CompteRendu cr = crRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("CR introuvable: " + id));

        if ("VALIDE".equals(cr.getStatut())) {
            throw new IllegalStateException("Un CR validé ne peut plus être modifié");
        }

        cr.setContenu(dto.getContenu());
        cr.setDateProchaineRdv(dto.getDateProchaineRdv());

        boolean valide = "VALIDE".equals(dto.getStatut());
        cr.setStatut(valide ? "VALIDE" : "EN_COURS");
        if (valide) cr.setDateValidation(LocalDateTime.now());

        pojRepo.deleteByCompteRenduId(id);
        savePoj(cr, dto.getPointsOrdreDuJour());

        return mapper.toCrDTO(crRepo.save(cr));
    }

    public List<TiersDTO> searchTiers(String query) {
        return tiersRepo.findByNomContainingIgnoreCaseOrReferenceContainingIgnoreCase(query, query).stream()
                .map(mapper::toTiersDTO)
                .collect(Collectors.toList());
    }

    public CompteRenduDTO findCrById(Long id) {
        return crRepo.findById(id)
                .map(mapper::toCrDTO)
                .orElseThrow(() -> new IllegalArgumentException("CR introuvable: " + id));
    }

    public CompteRenduDTO findCrByRdv(Long idRdv) {
        return crRepo.findByRendezVousIdrdv(idRdv)
                .map(mapper::toCrDTO)
                .orElseThrow(() -> new IllegalArgumentException("CR introuvable pour RDV: " + idRdv));
    }

    public List<ObjetEntretienDTO> findAllObjets() {
        return objetRepo.findAll().stream()
                .map(mapper::toObjetDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public List<PointOrdreDuJourDTO> managePOJ(Long crId, List<PointOrdreDuJourDTO> points) {
        CompteRendu cr = crRepo.findById(crId)
                .orElseThrow(() -> new IllegalArgumentException("CR introuvable: " + crId));
        if ("VALIDE".equals(cr.getStatut())) {
            throw new IllegalStateException("CR validé : modification interdite");
        }
        pojRepo.deleteByCompteRenduId(crId);
        savePoj(cr, points);
        return pojRepo.findByCompteRenduIdOrderByOrdreAsc(crId).stream()
                .map(mapper::toPojDTO)
                .collect(Collectors.toList());
    }

    private void savePoj(CompteRendu cr, List<PointOrdreDuJourDTO> points) {
        if (points == null) return;
        for (PointOrdreDuJourDTO p : points) {
            PointOrdreDuJour poj = new PointOrdreDuJour();
            poj.setCompteRendu(cr);
            poj.setLibelle(p.getLibelle());
            poj.setOrdre(p.getOrdre());
            pojRepo.save(poj);
        }
    }

    private void validateRdvDates(LocalDate dateEntretient, LocalDateTime debut, LocalDateTime fin) {
        if (dateEntretient == null || dateEntretient.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("La date d'entretien doit être aujourd'hui ou dans le futur");
        }
        if (debut == null || fin == null || !fin.isAfter(debut)) {
            throw new IllegalArgumentException("L'heure de fin doit être après l'heure de début");
        }
        long duree = ChronoUnit.MINUTES.between(debut, fin);
        if (duree > MAX_DUREE_MIN) {
            throw new IllegalArgumentException("La durée ne peut excéder " + MAX_DUREE_MIN + " minutes");
        }
    }

    private int calculateDuree(LocalDateTime debut, LocalDateTime fin) {
        return (int) ChronoUnit.MINUTES.between(debut, fin);
    }

    private void refreshStatut(RendezVous rdv) {
        if ("VALIDE".equals(rdv.getStatut()) &&
                rdv.getDateEntretient() != null &&
                rdv.getDateEntretient().isBefore(LocalDate.now())) {
            rdv.setStatut("EXPIRE");
            rdvRepo.save(rdv);
        }
    }
}
