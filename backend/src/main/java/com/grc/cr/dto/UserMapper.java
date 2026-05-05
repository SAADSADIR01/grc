package com.grc.cr.dto;

import com.grc.cr.entity.User;

public class UserMapper {
    public static UserDTO toDTO(User user) {
        if (user == null) {
            return null;
        }
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setNom(user.getNom());
        dto.setPrenom(user.getPrenom());
        dto.setEmail(user.getEmail());
        dto.setEnabled(user.getEnabled());
        
        // Agence is lazy loaded, map carefully or leave null if not needed during auth sync
        if (user.getAgence() != null) {
            AgenceDTO agenceDTO = new AgenceDTO();
            agenceDTO.setId(user.getAgence().getId());
            agenceDTO.setNom(user.getAgence().getNom());
            dto.setAgence(agenceDTO);
        }
        
        return dto;
    }
}
