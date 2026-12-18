package com.grc.cr.service;

import com.grc.cr.entity.CompteRendu;
import com.grc.cr.entity.RendezVous;
import com.grc.cr.exception.ResourceNotFoundException;
import com.grc.cr.repository.CompteRenduRepository;
import com.grc.cr.repository.PointOrdreDuJourRepository;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

@Service
public class PdfExportService {

    // ── Palette BOA ────────────────────────────────────────────────────────────
    private static final BaseColor C_NAVY       = new BaseColor(11,  59, 110);   // #0b3b6e
    private static final BaseColor C_NAVY_DARK  = new BaseColor(7,   40,  80);   // #072850
    private static final BaseColor C_NAVY_LIGHT = new BaseColor(236, 242, 250);  // #ecf2fa
    private static final BaseColor C_ORANGE     = new BaseColor(243, 112,  33);  // #f37021
    private static final BaseColor C_TEAL       = new BaseColor(76,  192, 192);  // #4cc0c0
    private static final BaseColor C_GREEN      = new BaseColor(22,  163,  74);
    private static final BaseColor C_WHITE      = BaseColor.WHITE;
    private static final BaseColor C_BG         = new BaseColor(248, 250, 252);  // #f8fafc
    private static final BaseColor C_BORDER     = new BaseColor(209, 222, 237);  // #d1deed
    private static final BaseColor C_TEXT_DARK  = new BaseColor(15,  40,  80);
    private static final BaseColor C_TEXT_GRAY  = new BaseColor(100, 116, 139);

    private static final DateTimeFormatter DF = DateTimeFormatter.ofPattern("yyyy/MM/dd");

    private final CompteRenduRepository      crRepo;
    private final PointOrdreDuJourRepository pojRepo;

    public PdfExportService(CompteRenduRepository crRepo, PointOrdreDuJourRepository pojRepo) {
        this.crRepo  = crRepo;
        this.pojRepo = pojRepo;
    }

    @Transactional(readOnly = true)
    public byte[] export(Long crId) {
        CompteRendu cr = crRepo.findById(crId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte rendu", crId));
        RendezVous rdv = cr.getRendezVous();
        if (rdv != null) {
            if ("ANNULE".equals(rdv.getStatut()))
                throw new com.grc.cr.exception.BusinessRuleException("Impossible de générer le PDF pour un rendez-vous annulé");
        }

        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            // top margin=70 to clear the fixed header band drawn by PageDecorator
            Document doc = new Document(PageSize.A4, 40, 40, 70, 50);
            PdfWriter writer = PdfWriter.getInstance(doc, out);
            writer.setPageEvent(new PageDecorator(cr, rdv));
            doc.open();

            Font fBanner = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 15, C_WHITE);
            Font fSec    = FontFactory.getFont(FontFactory.HELVETICA_BOLD,  9, C_WHITE);
            Font fLabel  = FontFactory.getFont(FontFactory.HELVETICA_BOLD,  9, C_TEXT_DARK);
            Font fBody   = FontFactory.getFont(FontFactory.HELVETICA,        9, C_TEXT_DARK);
            Font fSmall  = FontFactory.getFont(FontFactory.HELVETICA,        8, C_TEXT_GRAY);
            Font fSubSec = FontFactory.getFont(FontFactory.HELVETICA_BOLD,   9, C_NAVY);

            Map<String, Object> json = parseContenu(cr.getContenu());

            // ── Hero banner ────────────────────────────────────────────────────
            doc.add(heroBanner(cr, fBanner));

            // ── Meta ribbon ────────────────────────────────────────────────────
            doc.add(metaRibbon(cr, rdv, fSmall));

            // ── Informations générales ─────────────────────────────────────────
            doc.add(sectionHeader("INFORMATIONS GÉNÉRALES", fSec));
            PdfPTable info = grid2();
            if (rdv != null) {
                row(info, "Tiers / Client",       safe(rdv.getTiers() != null ? rdv.getTiers().getNom() : null), fLabel, fBody);
                row(info, "Référence",             safe(rdv.getTiers() != null ? rdv.getTiers().getReference() : null), fLabel, fBody);
                row(info, "Date de l'entretien",   rdv.getDateEntretient() != null ? rdv.getDateEntretient().format(DF) : "-", fLabel, fBody);
                row(info, "Lieu",                  safe(rdv.getLieu()), fLabel, fBody);
                row(info, "Chargé de clientèle",   rdv.getUser() != null ? rdv.getUser().getNom() + " " + rdv.getUser().getPrenom() : "-", fLabel, fBody);
                row(info, "Type d'entretien",      safe(rdv.getTypeEntretien()), fLabel, fBody);
            }
            if (cr.getRegion()        != null) row(info, "Région",           cr.getRegion(),        fLabel, fBody);
            if (cr.getGroupe()        != null) row(info, "Groupe",           cr.getGroupe(),        fLabel, fBody);
            if (cr.getAgenceCdf()     != null) row(info, "Agence CDF",       cr.getAgenceCdf(),     fLabel, fBody);
            if (cr.getTypeTiers()     != null) row(info, "Type de tiers",    cr.getTypeTiers(),     fLabel, fBody);
            if (cr.getDateRdvPrecedent() != null) row(info, "Date RDV précédent", cr.getDateRdvPrecedent(), fLabel, fBody);
            doc.add(info);

            // ── Représentants ──────────────────────────────────────────────────
            addRepresentants(doc, json, fSec, fSubSec, fBody);

            // ── Résultats de l'entretien ───────────────────────────────────────
            doc.add(sectionHeader("RÉSULTATS DE L'ENTRETIEN", fSec));
            textBox(doc, "Commentaires des réalisations N-1", cr.getCommentairesRealisationN1(), fLabel, fBody);
            textBox(doc, "Perspectives Année N et plus",      cr.getPerspectivesAnneeNPlus(),    fLabel, fBody);
            textBox(doc, "Besoin en trésorerie",              cr.getBesoinTresorerie(),           fLabel, fBody);
            textBox(doc, "Besoin lignes par signature",       cr.getBesoinLignesParSignature(),   fLabel, fBody);
            textBox(doc, "Situation de recouvrement",         cr.getSituationRecouvrement(),      fLabel, fBody);
            textBox(doc, "Concrétisations / Synthèse",        (String) json.get("concretisations"), fLabel, fBody);

            // ── Données légales ────────────────────────────────────────────────
            Map<String, Object> dl = cast(json.get("donneesLegales"));
            if (dl != null && !dl.isEmpty()) {
                doc.add(sectionHeader("DONNÉES LÉGALES", fSec));
                PdfPTable t = grid2();
                row(t, "Raison sociale",       s(dl.get("raisonSociale")),       fLabel, fBody);
                row(t, "ICE",                  s(dl.get("ice")),                 fLabel, fBody);
                row(t, "RC",                   s(dl.get("rc")),                  fLabel, fBody);
                row(t, "Code tribunal",        s(dl.get("codeTribunal")),         fLabel, fBody);
                row(t, "Secteur d'activité",   s(dl.get("secteurActivite")),     fLabel, fBody);
                row(t, "Date immatriculation", s(dl.get("dateImmatriculation")), fLabel, fBody);
                doc.add(t);
            }

            // ── Données financières ────────────────────────────────────────────
            Map<String, Object> df = cast(json.get("donneesFinancieres"));
            if (df != null && !df.isEmpty()) {
                doc.add(sectionHeader("DONNÉES FINANCIÈRES", fSec));
                PdfPTable t = grid2();
                row(t, "Chiffre d'affaires",    s(df.get("chiffreAffaire")),      fLabel, fBody);
                row(t, "EBT",                   s(df.get("ebt")),                 fLabel, fBody);
                row(t, "Résultat net",          s(df.get("resultatNet")),          fLabel, fBody);
                row(t, "Total Bilan",           s(df.get("totalBilan")),           fLabel, fBody);
                row(t, "Fonds de roulement",    s(df.get("fondRoulement")),        fLabel, fBody);
                row(t, "BFR",                   s(df.get("besoinFondRoulement")), fLabel, fBody);
                row(t, "Trésorerie nette",      s(df.get("tresorerieNette")),      fLabel, fBody);
                row(t, "Délai fournisseur",     s(df.get("delaiFournisseur")),     fLabel, fBody);
                row(t, "Délai client",          s(df.get("delaiClient")),          fLabel, fBody);
                row(t, "Délai rotation stock",  s(df.get("delaiRotationStock")),   fLabel, fBody);
                doc.add(t);
            }

            // ── Multibancarisation ─────────────────────────────────────────────
            if (Boolean.TRUE.equals(cr.getClientMultibancarise())) {
                doc.add(sectionHeader("SITUATION MULTIBANCAIRE", fSec));
                PdfPTable t = grid2();
                row(t, "Client multibancarisé", "Oui",                         fLabel, fBody);
                row(t, "Banques confrères",     safe(cr.getBanquesConfreres()), fLabel, fBody);
                doc.add(t);
            }

            // ── Opportunités ───────────────────────────────────────────────────
            List<Map<String, Object>> opps = castList(json.get("opportunites"));
            if (opps != null && opps.stream().anyMatch(o -> o.get("potentiel") != null || hasText(o.get("descriptionBesoin")))) {
                doc.add(sectionHeader("OPPORTUNITÉS DÉTECTÉES", fSec));
                PdfPTable t = new PdfPTable(3);
                t.setWidthPercentage(100); t.setWidths(new float[]{45, 18, 37}); t.setSpacingAfter(10);
                tableHeader(t, new String[]{"Produit / Service", "Potentiel", "Description du besoin"}, C_NAVY);
                int ri = 0;
                for (Map<String, Object> o : opps) {
                    String pot = s(o.get("potentiel")), desc = s(o.get("descriptionBesoin"));
                    if (!pot.isBlank() || !desc.isBlank())
                        tableRow(t, new String[]{s(o.get("produit")), pot, desc}, fBody, ri++);
                }
                doc.add(t);
            }

            // ── Actions à mener ────────────────────────────────────────────────
            List<Map<String, Object>> actions = castList(json.get("actions"));
            if (actions != null && !actions.isEmpty()) {
                doc.add(sectionHeader("ACTIONS À MENER", fSec));
                PdfPTable t = new PdfPTable(3);
                t.setWidthPercentage(100); t.setWidths(new float[]{50, 25, 25}); t.setSpacingAfter(10);
                tableHeader(t, new String[]{"Action", "Responsable", "Échéance"}, C_NAVY);
                int ri = 0;
                for (Map<String, Object> a : actions)
                    tableRow(t, new String[]{s(a.get("action")), s(a.get("responsable")), s(a.get("echeance"))}, fBody, ri++);
                doc.add(t);
            }

            // ── Engagements ────────────────────────────────────────────────────
            List<Map<String, Object>> engagements = castList(json.get("engagements"));
            if (engagements != null && !engagements.isEmpty()) {
                doc.add(sectionHeader("RAPPEL DES ENGAGEMENTS", fSec));
                PdfPTable t = new PdfPTable(7);
                t.setWidthPercentage(100); t.setSpacingAfter(6);
                tableHeader(t, new String[]{"Ligne de crédit", "AUT", "UTIL", "Impayés", "Échéance", "Cond.", "Statut"}, C_NAVY);
                int ri = 0;
                for (Map<String, Object> e : engagements)
                    tableRow(t, new String[]{s(e.get("ligne")), s(e.get("aut")), s(e.get("util")), s(e.get("impayes")), s(e.get("echeance")), s(e.get("cond")), s(e.get("statut"))}, fBody, ri++);
                doc.add(t);
                textBox(doc, "Commentaires engagements", (String) json.get("commentairesEngagements"), fLabel, fBody);
            }

            // ── Garanties ──────────────────────────────────────────────────────
            List<Map<String, Object>> garanties = castList(json.get("garanties"));
            if (garanties != null && !garanties.isEmpty()) {
                doc.add(sectionHeader("GARANTIES", fSec));
                PdfPTable t = new PdfPTable(5);
                t.setWidthPercentage(100); t.setSpacingAfter(6);
                tableHeader(t, new String[]{"Famille", "Garantie", "Ligne", "Montant", "Proportion"}, C_NAVY);
                int ri = 0;
                for (Map<String, Object> g : garanties)
                    tableRow(t, new String[]{s(g.get("famille")), s(g.get("garantie")), s(g.get("ligne")), s(g.get("montant")), s(g.get("proportion"))}, fBody, ri++);
                doc.add(t);
            }

            // ── Données bilancielles ───────────────────────────────────────────
            List<Map<String, Object>> bilan = castList(json.get("donneesBilancielles"));
            if (bilan != null && !bilan.isEmpty()) {
                doc.add(sectionHeader("DONNÉES BILANCIELLES", fSec));
                PdfPTable t = new PdfPTable(10);
                t.setWidthPercentage(100); t.setSpacingAfter(6);
                tableHeader(t, new String[]{"Année", "CA", "EBE", "RN", "SN", "DCT", "DMLT", "FDR", "BFR", "Leasing"}, C_NAVY);
                int ri = 0;
                for (Map<String, Object> b : bilan)
                    tableRow(t, new String[]{s(b.get("annee")), s(b.get("ca")), s(b.get("ebe")), s(b.get("rn")), s(b.get("sn")), s(b.get("dct")), s(b.get("dmlt")), s(b.get("fdr")), s(b.get("bfr")), s(b.get("leasing"))}, fBody, ri++);
                doc.add(t);
                textBox(doc, "Commentaires bilanciels", (String) json.get("commentairesBilanciels"), fLabel, fBody);
            }

            // ── Recommandations ────────────────────────────────────────────────
            if (hasText(json.get("recommandationsComiteCredit")) || hasText(json.get("recommandationsCse"))) {
                doc.add(sectionHeader("RECOMMANDATIONS", fSec));
                textBox(doc, "Comité de crédit", (String) json.get("recommandationsComiteCredit"), fLabel, fBody);
                textBox(doc, "CSE / CRSE",       (String) json.get("recommandationsCse"),           fLabel, fBody);
            }

            // ── Prochain RDV ───────────────────────────────────────────────────
            if (cr.getDateProchaineRdv() != null) {
                doc.add(sectionHeader("PROCHAIN RENDEZ-VOUS", fSec));
                PdfPTable t = grid2();
                row(t, "Date du prochain RDV", cr.getDateProchaineRdv().format(DF), fLabel, fBody);
                doc.add(t);
            }

            // ── Validation ─────────────────────────────────────────────────────
            if (cr.getDateValidation() != null) {
                doc.add(sectionHeader("INFORMATIONS DE VALIDATION", fSec));
                PdfPTable t = grid2();
                row(t, "Statut",             "VALIDE",      fLabel, fBody);
                row(t, "Date de validation", cr.getDateValidation().format(DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm")), fLabel, fBody);
                doc.add(t);
            }

            doc.close();
            return out.toByteArray();

        } catch (DocumentException e) {
            throw new RuntimeException("Erreur génération PDF : " + e.getMessage(), e);
        }
    }

    // ── Hero Banner ────────────────────────────────────────────────────────────

    private PdfPTable heroBanner(CompteRendu cr, Font fBanner) throws DocumentException {
        PdfPTable tbl = new PdfPTable(2);
        tbl.setWidthPercentage(100);
        tbl.setWidths(new float[]{65, 35});
        tbl.setSpacingAfter(0);

        // Left: nested two-row block
        PdfPTable left = new PdfPTable(1);
        left.setWidthPercentage(100);

        PdfPCell brandCell = new PdfPCell(new Phrase("BANK OF AFRICA",
                FontFactory.getFont(FontFactory.HELVETICA_BOLD, 7, new BaseColor(160, 200, 235))));
        brandCell.setBackgroundColor(C_NAVY_DARK);
        brandCell.setPadding(6); brandCell.setPaddingBottom(3);
        brandCell.setBorder(Rectangle.NO_BORDER);
        left.addCell(brandCell);

        PdfPCell titleCell = new PdfPCell(new Phrase("COMPTE-RENDU D'ENTRETIEN", fBanner));
        titleCell.setBackgroundColor(C_NAVY);
        titleCell.setPadding(10); titleCell.setPaddingTop(8);
        titleCell.setBorder(Rectangle.NO_BORDER);
        left.addCell(titleCell);

        PdfPCell wLeft = new PdfPCell(left);
        wLeft.setBorder(Rectangle.NO_BORDER); wLeft.setPadding(0);
        tbl.addCell(wLeft);

        // Right: status badge
        boolean valide   = "VALIDE".equals(cr.getStatut());
        String  label    = valide ? "VALIDÉ" : "EN COURS";
        BaseColor badgeC = valide ? C_GREEN  : C_TEAL;
        PdfPCell badge   = new PdfPCell(new Phrase(label,
                FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14, C_WHITE)));
        badge.setBackgroundColor(badgeC);
        badge.setPadding(18);
        badge.setBorder(Rectangle.NO_BORDER);
        badge.setHorizontalAlignment(Element.ALIGN_CENTER);
        badge.setVerticalAlignment(Element.ALIGN_MIDDLE);
        tbl.addCell(badge);

        return tbl;
    }

    // ── Meta ribbon ────────────────────────────────────────────────────────────

    private PdfPTable metaRibbon(CompteRendu cr, RendezVous rdv, Font fSmall) throws DocumentException {
        PdfPTable tbl = new PdfPTable(3);
        tbl.setWidthPercentage(100);
        tbl.setWidths(new float[]{33, 34, 33});
        tbl.setSpacingAfter(14);

        String crNum  = "N° CR : " + (cr.getId() != null ? cr.getId() : "-");
        String date   = rdv != null && rdv.getDateEntretient() != null ? "Date : " + rdv.getDateEntretient().format(DF) : "Date : -";
        String tiers  = rdv != null && rdv.getTiers() != null ? "Tiers : " + rdv.getTiers().getNom() : "Tiers : -";

        int[] aligns = { Element.ALIGN_LEFT, Element.ALIGN_CENTER, Element.ALIGN_RIGHT };
        for (int i = 0; i < 3; i++) {
            PdfPCell c = new PdfPCell(new Phrase(new String[]{crNum, date, tiers}[i], fSmall));
            c.setBackgroundColor(C_NAVY_LIGHT);
            c.setPadding(6); c.setBorder(Rectangle.NO_BORDER);
            c.setHorizontalAlignment(aligns[i]);
            tbl.addCell(c);
        }
        return tbl;
    }

    // ── Section header with orange left accent ─────────────────────────────────

    private PdfPTable sectionHeader(String title, Font fSec) {
        PdfPTable tbl = new PdfPTable(2);
        try {
            tbl.setWidthPercentage(100);
            tbl.setWidths(new float[]{1.5f, 98.5f});
            tbl.setSpacingBefore(14);
            tbl.setSpacingAfter(6);

            PdfPCell accent = new PdfPCell(new Phrase(""));
            accent.setBackgroundColor(C_ORANGE);
            accent.setBorder(Rectangle.NO_BORDER); accent.setPadding(0);
            tbl.addCell(accent);

            PdfPCell tc = new PdfPCell(new Phrase(title, fSec));
            tc.setBackgroundColor(C_NAVY);
            tc.setPadding(7); tc.setPaddingLeft(12);
            tc.setBorder(Rectangle.NO_BORDER);
            tbl.addCell(tc);
        } catch (Exception ignored) {}
        return tbl;
    }

    // ── 2-col info grid ────────────────────────────────────────────────────────

    private PdfPTable grid2() throws DocumentException {
        PdfPTable t = new PdfPTable(2);
        t.setWidthPercentage(100);
        t.setWidths(new float[]{32, 68});
        t.setSpacingAfter(8);
        return t;
    }

    private void row(PdfPTable t, String label, String value, Font fLabel, Font fBody) {
        PdfPCell l = new PdfPCell(new Phrase(label, fLabel));
        l.setBackgroundColor(C_NAVY_LIGHT); l.setPadding(6); l.setPaddingLeft(10);
        l.setBorderColor(C_BORDER); l.setBorderWidth(0.5f);

        PdfPCell v = new PdfPCell(new Phrase(value != null ? value : "-", fBody));
        v.setPadding(6); v.setBorderColor(C_BORDER); v.setBorderWidth(0.5f);
        t.addCell(l); t.addCell(v);
    }

    // ── Data table header + zebra rows ────────────────────────────────────────

    private void tableHeader(PdfPTable t, String[] headers, BaseColor bg) {
        Font hf = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 8, C_WHITE);
        for (String h : headers) {
            PdfPCell c = new PdfPCell(new Phrase(h, hf));
            c.setBackgroundColor(bg); c.setPadding(6);
            c.setBorderColor(C_BORDER); c.setBorderWidth(0.5f);
            t.addCell(c);
        }
    }

    private void tableRow(PdfPTable t, String[] values, Font fBody, int idx) {
        BaseColor bg = (idx % 2 == 0) ? C_WHITE : C_BG;
        for (String v : values) {
            PdfPCell c = new PdfPCell(new Phrase(v != null ? v : "-", fBody));
            c.setBackgroundColor(bg); c.setPadding(5);
            c.setBorderColor(C_BORDER); c.setBorderWidth(0.5f);
            t.addCell(c);
        }
    }

    // ── Framed text block with teal left border ────────────────────────────────

    private void textBox(Document doc, String label, String value, Font fLabel, Font fBody) throws DocumentException {
        if (!hasText(value)) return;
        Paragraph lp = new Paragraph(label, fLabel);
        lp.setSpacingBefore(6); lp.setSpacingAfter(3);
        doc.add(lp);

        PdfPTable box = new PdfPTable(1);
        box.setWidthPercentage(100); box.setSpacingAfter(6);
        PdfPCell cell = new PdfPCell(new Phrase(value, fBody));
        cell.setBackgroundColor(C_BG);
        cell.setPadding(8);
        cell.setBorderColor(C_BORDER); cell.setBorderWidth(0.5f);
        cell.setBorderWidthLeft(3f);   cell.setBorderColorLeft(C_TEAL);
        box.addCell(cell);
        doc.add(box);
    }

    // ── Représentants ──────────────────────────────────────────────────────────

    private void addRepresentants(Document doc, Map<String, Object> json, Font fSec, Font fSubSec, Font fBody) throws DocumentException {
        boolean any = hasListEntries(json, "representantsClient")
                   || hasListEntries(json, "representantsBoa")
                   || hasListEntries(json, "representantsFiliales");
        if (!any) return;
        doc.add(sectionHeader("REPRÉSENTANTS", fSec));
        repGroup(doc, "Représentants Client",          castList(json.get("representantsClient")),  fSubSec, fBody);
        repGroup(doc, "Représentants BANK OF AFRICA",  castList(json.get("representantsBoa")),     fSubSec, fBody);
        repGroup(doc, "Représentants des Filiales",    castList(json.get("representantsFiliales")), fSubSec, fBody);
    }

    private void repGroup(Document doc, String title, List<Map<String, Object>> reps, Font fSubSec, Font fBody) throws DocumentException {
        if (reps == null || reps.isEmpty()) return;
        Paragraph p = new Paragraph(title, fSubSec);
        p.setSpacingBefore(6); p.setSpacingAfter(4);
        doc.add(p);
        PdfPTable t = new PdfPTable(2);
        t.setWidthPercentage(100); t.setWidths(new float[]{50, 50}); t.setSpacingAfter(8);
        tableHeader(t, new String[]{"Nom", "Fonction"}, C_TEAL);
        int ri = 0;
        for (Map<String, Object> rep : reps) {
            BaseColor bg = (ri % 2 == 0) ? C_WHITE : C_BG;
            PdfPCell c1 = new PdfPCell(new Phrase(s(rep.get("nom")), fBody));
            PdfPCell c2 = new PdfPCell(new Phrase(s(rep.get("fonction")), fBody));
            for (PdfPCell c : new PdfPCell[]{c1, c2}) {
                c.setBackgroundColor(bg); c.setPadding(5);
                c.setBorderColor(C_BORDER); c.setBorderWidth(0.5f);
            }
            t.addCell(c1); t.addCell(c2);
            ri++;
        }
        doc.add(t);
    }

    // ── Utilities ──────────────────────────────────────────────────────────────

    private String s(Object o)       { return o != null ? o.toString() : ""; }
    private String safe(String v)    { return v != null ? v : "-"; }
    private boolean hasText(Object o){ return o instanceof String && !((String) o).isBlank(); }
    private boolean hasListEntries(Map<String, Object> m, String k) {
        Object v = m.get(k); return v instanceof List && !((List<?>) v).isEmpty();
    }
    @SuppressWarnings("unchecked")
    private Map<String, Object> cast(Object o) { return o instanceof Map ? (Map<String, Object>) o : null; }
    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> castList(Object o) { return o instanceof List ? (List<Map<String, Object>>) o : null; }

    @SuppressWarnings("unchecked")
    private Map<String, Object> parseContenu(String contenu) {
        if (contenu == null || contenu.isBlank()) return java.util.Collections.emptyMap();
        try {
            return new com.fasterxml.jackson.databind.ObjectMapper().readValue(contenu, Map.class);
        } catch (Exception e) { return java.util.Collections.emptyMap(); }
    }

    // ── Page Decorator — header / footer / watermark / border ─────────────────

    private static class PageDecorator extends PdfPageEventHelper {
        private final CompteRendu cr;
        private final RendezVous  rdv;

        PageDecorator(CompteRendu cr, RendezVous rdv) { this.cr = cr; this.rdv = rdv; }

        @Override
        public void onEndPage(PdfWriter writer, Document document) {
            float W = PageSize.A4.getWidth();
            float H = PageSize.A4.getHeight();
            PdfContentByte cb = writer.getDirectContent();

            // ── BROUILLON watermark (EN_COURS only) ─────────────────────────
            if (!"VALIDE".equals(cr.getStatut())) {
                try {
                    PdfContentByte under = writer.getDirectContentUnder();
                    PdfGState gs = new PdfGState();
                    gs.setFillOpacity(0.07f);
                    under.saveState();
                    under.setGState(gs);
                    Font wf = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 85, new BaseColor(11, 59, 110));
                    ColumnText.showTextAligned(under, Element.ALIGN_CENTER,
                            new Phrase("BROUILLON", wf), W / 2f, H / 2f, 45);
                    under.restoreState();
                } catch (Exception ignored) {}
            }

            // ── Top band: dark navy ──────────────────────────────────────────
            cb.saveState();
            cb.setColorFill(new BaseColor(7, 40, 80));
            cb.rectangle(0, H - 24, W, 24);
            cb.fill();
            // Orange accent line
            cb.setColorFill(new BaseColor(243, 112, 33));
            cb.rectangle(0, H - 27, W, 3);
            cb.fill();
            cb.restoreState();

            try {
                Font brand = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 8, BaseColor.WHITE);
                Font light = FontFactory.getFont(FontFactory.HELVETICA, 7, new BaseColor(160, 200, 235));
                ColumnText.showTextAligned(cb, Element.ALIGN_LEFT,  new Phrase("BANK OF AFRICA — BMCE", brand), 16, H - 16, 0);
                ColumnText.showTextAligned(cb, Element.ALIGN_RIGHT, new Phrase("CONFIDENTIEL", light),           W - 16, H - 16, 0);

                // ── Footer line ───────────────────────────────────────────────
                cb.saveState();
                cb.setColorStroke(new BaseColor(11, 59, 110));
                cb.setLineWidth(0.5f);
                cb.moveTo(40, 38); cb.lineTo(W - 40, 38); cb.stroke();
                // small orange dash on left
                cb.setColorFill(new BaseColor(243, 112, 33));
                cb.rectangle(40, 36, 28, 2);
                cb.fill();
                cb.restoreState();

                Font foot = FontFactory.getFont(FontFactory.HELVETICA, 7, new BaseColor(100, 116, 139));
                String tiers = (rdv != null && rdv.getTiers() != null) ? rdv.getTiers().getNom() : "";
                ColumnText.showTextAligned(cb, Element.ALIGN_LEFT,  new Phrase("Compte-Rendu d'Entretien" + (tiers.isBlank() ? "" : " — " + tiers), foot), 40, 26, 0);
                ColumnText.showTextAligned(cb, Element.ALIGN_RIGHT, new Phrase("Page " + writer.getPageNumber(), foot), W - 40, 26, 0);
            } catch (Exception ignored) {}

            // ── Subtle page border ────────────────────────────────────────────
            try {
                cb.saveState();
                cb.setColorStroke(new BaseColor(209, 222, 237));
                cb.setLineWidth(0.5f);
                cb.rectangle(14, 14, W - 28, H - 28);
                cb.stroke();
                cb.restoreState();
            } catch (Exception ignored) {}
        }
    }
}
