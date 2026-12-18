package com.grc.cr.config;

import org.keycloak.admin.client.Keycloak;
import org.keycloak.admin.client.KeycloakBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class KeycloakAdminConfig {

    private final KeycloakProperties props;

    public KeycloakAdminConfig(KeycloakProperties props) {
        this.props = props;
    }

    @Bean
    public Keycloak keycloak() {
        KeycloakBuilder builder = KeycloakBuilder.builder()
                .serverUrl(props.getUrl())
                .realm(props.getAdmin().getRealm())
                .clientId(props.getAdmin().getClientId());

        if ("password".equalsIgnoreCase(props.getAdmin().getGrantType())) {
            builder.grantType("password")
                   .username(props.getAdmin().getUsername())
                   .password(props.getAdmin().getPassword());
        } else {
            builder.grantType("client_credentials")
                   .clientSecret(props.getAdmin().getClientSecret());
        }

        return builder.build();
    }
}
