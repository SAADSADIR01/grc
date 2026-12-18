package com.grc.cr.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Data
@Configuration
@ConfigurationProperties(prefix = "keycloak")
public class KeycloakProperties {
    private String url;
    private String realm;
    private String targetRealm;
    private Admin admin = new Admin();

    @Data
    public static class Admin {
        private String realm = "master";
        private String clientId = "admin-cli";
        private String username;
        private String password;
        private String grantType = "password";
        private String clientSecret;
    }
}
