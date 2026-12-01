package com.digitalPortfolio.backend.controllers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.core.type.TypeReference;
import com.digitalPortfolio.backend.models.AboutInfo;
import com.digitalPortfolio.backend.services.JsonFileStorageService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.PathVariable;


@CrossOrigin(origins="http://localhost:4200")
@RestController
@RequestMapping("api/personal-info")
public class PersonalInfoController 
{
    private final JsonFileStorageService peronalInfoJsonFileService;

    @Value("${app.storage.personalInfo-json-path}")
    private String personalInfoJsonPath;

    public PersonalInfoController(JsonFileStorageService peronalInfoJsonFileService)
    {
        this.peronalInfoJsonFileService = peronalInfoJsonFileService;
    }

    @GetMapping("about-me")
    public ResponseEntity<AboutInfo> AboutMeInfo()//synchronized AboutInfo AboutMeInfo() 
    {
        List<AboutInfo> info = peronalInfoJsonFileService.findAll(personalInfoJsonPath,new TypeReference<List<AboutInfo>>() {});

        return ResponseEntity.ok(info.get(0));
    }

    @PostMapping("edit")
    public ResponseEntity<Map<String,String>> updateAboutMeInfo(@RequestBody AboutInfo updatedInfo) 
    {
        String response = peronalInfoJsonFileService.updateAboutFields(updatedInfo);

        Map<String,String> body=new HashMap<>();
        body.put("message",response);
        
        return ResponseEntity.ok(body);
    }
}
