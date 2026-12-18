package com.grc.cr.config;

import com.grc.cr.entity.Tiers;
import com.grc.cr.repository.TiersRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(TiersRepository tiersRepo) {
        return args -> {
            if (tiersRepo.count() == 0) {
                Tiers t1 = new Tiers(); t1.setReference("REF001"); t1.setNom("Entreprise Alpha");
                Tiers t2 = new Tiers(); t2.setReference("REF002"); t2.setNom("Global Tech SA");
                Tiers t3 = new Tiers(); t3.setReference("REF003"); t3.setNom("Services Plus SARL");
                Tiers t4 = new Tiers(); t4.setReference("REF004"); t4.setNom("Industries Omega");
                Tiers t5 = new Tiers(); t5.setReference("REF005"); t5.setNom("Consulting Groupe");
                Tiers t6 = new Tiers(); t6.setReference("REF006"); t6.setNom("Logistique Express");
                Tiers t7 = new Tiers(); t7.setReference("REF007"); t7.setNom("Innovation Maroc");
                Tiers t8 = new Tiers(); t8.setReference("REF008"); t8.setNom("Banque Centrale");
                Tiers t9 = new Tiers(); t9.setReference("REF009"); t9.setNom("Assurances Vie");
                Tiers t10 = new Tiers(); t10.setReference("REF010"); t10.setNom("Retail Solutions");
                
                tiersRepo.saveAll(List.of(t1, t2, t3, t4, t5, t6, t7, t8, t9, t10));
                System.out.println("✅ Données Tiers insérées avec succès !");
            } else {
                System.out.println("ℹ️ La table Tiers contient déjà des données.");
            }
        };
    }
}
