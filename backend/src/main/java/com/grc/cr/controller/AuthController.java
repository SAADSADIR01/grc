package com.grc.cr.controller;

import com.grc.cr.dto.UserDTO;
import com.grc.cr.dto.UserMapper;
import com.grc.cr.entity.User;
import com.grc.cr.service.UserSyncService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserSyncService userSyncService;

    @PostMapping("/sync")
    public ResponseEntity<UserDTO> syncUser(@AuthenticationPrincipal Jwt jwt) {
        User user = userSyncService.syncUser(jwt);
        return ResponseEntity.ok(UserMapper.toDTO(user));
    }
}
