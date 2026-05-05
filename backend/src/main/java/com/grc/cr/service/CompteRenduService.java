package com.grc.cr.service;
import com.grc.cr.entity.CompteRendu;

import java.util.List;
import java.util.Optional;


public interface CompteRenduService {
    List<CompteRendu> findAll();
    Optional<CompteRendu> findbyId(long id);
    CompteRendu save(CompteRendu CompteRendu);
    void deletebyid(long id);

}
