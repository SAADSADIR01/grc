package com.grc.cr.service;

import com.grc.cr.entity.RendezVous;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.concurrent.CompletableFuture;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender javaMailSender;

    private static final DateTimeFormatter DATE_FMT =
            DateTimeFormatter.ofPattern("EEEE dd MMMM yyyy", Locale.FRENCH);
    private static final DateTimeFormatter TIME_FMT =
            DateTimeFormatter.ofPattern("HH:mm");

    public void sendRdvNotificationAsync(String toEmail, RendezVous rdv) {
        if (toEmail == null || toEmail.isBlank()) {
            log.warn("Email RDV → destinataire vide, envoi annulé");
            return;
        }

        // Extraire les valeurs avant le thread async
        final String date   = rdv.getDateEntretient() != null
                ? rdv.getDateEntretient().format(DATE_FMT) : "N/A";
        final String hDebut = rdv.getHeureDepart() != null
                ? rdv.getHeureDepart().format(TIME_FMT) : "N/A";
        final String hFin   = rdv.getHeureFin() != null
                ? rdv.getHeureFin().format(TIME_FMT) : "N/A";
        final String lieu       = rdv.getLieu()         != null ? rdv.getLieu()         : "Non précisé";
        final String client     = rdv.getTiers()        != null ? rdv.getTiers().getNom(): "N/A";
        final String type       = rdv.getTypeEntretien()!= null ? rdv.getTypeEntretien(): "N/A";
        final String commentaire= rdv.getCommentaire()  != null ? rdv.getCommentaire()  : "";

        CompletableFuture.runAsync(() -> {
            log.info("Email → Envoi notification RDV {} à {}", rdv.getIdrdv(), toEmail);
            try {
                MimeMessage message = javaMailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

                helper.setTo(toEmail);
                helper.setSubject("Nouveau Rendez-vous — " + client + " | " + date);
                helper.setText(buildHtml(client, date, hDebut, hFin, lieu, type, commentaire), true);

                javaMailSender.send(message);
                log.info("Email → Notification envoyée à {}", toEmail);
            } catch (Exception e) {
                log.error("Email → Échec envoi à {} : {}", toEmail, e.getMessage());
            }
        });
    }

    private String buildHtml(String client, String date, String hDebut, String hFin,
                              String lieu, String type, String commentaire) {
        return "<!DOCTYPE html><html><head><meta charset='UTF-8'></head><body style='"
             + "margin:0;padding:0;background:#f3f4f6;font-family:Arial,sans-serif'>"
             + "<table width='100%' cellpadding='0' cellspacing='0' style='padding:30px 0'><tr><td align='center'>"
             + "<table width='600' cellpadding='0' cellspacing='0' style='"
             + "background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.1)'>"

             // En-tête
             + "<tr><td style='background:#1e3a5f;padding:24px 32px'>"
             + "<p style='margin:0;color:#fff;font-size:20px;font-weight:bold'>BMCE Bank of Africa</p>"
             + "<p style='margin:4px 0 0;color:#93c5fd;font-size:13px'>Système GRC — Notification de Rendez-vous</p>"
             + "</td></tr>"

             // Corps
             + "<tr><td style='padding:28px 32px'>"
             + "<p style='font-size:15px;color:#374151'>Bonjour,</p>"
             + "<p style='font-size:15px;color:#374151'>Un nouveau rendez-vous vous a été assigné :</p>"

             // Carte RDV
             + "<table width='100%' cellpadding='0' cellspacing='0' style='"
             + "background:#eff6ff;border-left:4px solid #2563eb;border-radius:6px;margin:16px 0'>"
             + "<tr><td style='padding:20px 24px'>"
             + row("Client",          client)
             + row("Date",            date)
             + row("Horaire",         hDebut + " → " + hFin)
             + row("Lieu",            lieu)
             + row("Type d'entretien",type)
             + (commentaire.isBlank() ? "" : row("Commentaires", commentaire))
             + "</td></tr></table>"

             + "<p style='font-size:13px;color:#6b7280;margin-top:24px'>"
             + "Ce rendez-vous a été enregistré dans le système GRC. "
             + "Veuillez vous connecter pour consulter les détails complets.</p>"
             + "</td></tr>"

             // Pied de page
             + "<tr><td style='background:#f9fafb;padding:16px 32px;border-top:1px solid #e5e7eb'>"
             + "<p style='margin:0;font-size:12px;color:#9ca3af;text-align:center'>"
             + "BMCE Bank of Africa — Système GRC | Cet email est généré automatiquement.</p>"
             + "</td></tr>"

             + "</table></td></tr></table></body></html>";
    }

    private String row(String label, String value) {
        return "<p style='margin:6px 0;font-size:14px;color:#1e40af'>"
             + "<span style='font-weight:bold;color:#1e3a5f'>" + label + " : </span>"
             + "<span style='color:#374151'>" + value + "</span></p>";
    }
}
