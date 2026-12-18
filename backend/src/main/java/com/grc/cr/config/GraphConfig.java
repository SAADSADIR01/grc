package com.grc.cr.config;

import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

import java.time.Duration;

/**
 * Fournit un RestTemplate dédié aux appels Microsoft Graph.
 * Timeouts courts : l'API Graph répond en général sous 2s.
 */
@Configuration
public class GraphConfig {

    @Bean("graphRestTemplate")
    public RestTemplate graphRestTemplate(RestTemplateBuilder builder) {
        return builder
                .connectTimeout(Duration.ofSeconds(10))
                .readTimeout(Duration.ofSeconds(30))
                .build();
    }
}
