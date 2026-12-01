package com.digitalPortfolio.backend.controllers;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Value;

import com.digitalPortfolio.backend.models.ProjectInfo;
import com.digitalPortfolio.backend.services.JsonFileStorageService;
import com.fasterxml.jackson.core.type.TypeReference;

@CrossOrigin(origins="http://localhost:4200")
@RestController
@RequestMapping("api")
public class ProjectsController 
{
    private final JsonFileStorageService projectsFileService;

    @Value("${app.storage.projects-json-path}")
    private String projectsJsonPath;

    public ProjectsController(JsonFileStorageService projectsFileService)//(JsonFileStorageService jobExperienceFileService,JsonFileStorageService learningExperienceFileService)
    {
        this.projectsFileService = projectsFileService;

    }

    @GetMapping("projects")
    public ResponseEntity<List<ProjectInfo>> getAllProjects()//synchronized AboutInfo AboutMeInfo() 
    {
        List<ProjectInfo> projectsList = this.projectsFileService.findAll(projectsJsonPath,new TypeReference<List<ProjectInfo>>() {});

        return ResponseEntity.ok(projectsList);
    }

    @GetMapping("projects/project/{id}")
    public ResponseEntity<ProjectInfo> getProjectById(@PathVariable String id)//synchronized AboutInfo AboutMeInfo() 
    {
        Optional<ProjectInfo> project = this.projectsFileService.findOneByField(projectsJsonPath, new TypeReference<List<ProjectInfo>>() {}, "id", id);
        
        return project.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("projects/edit/project/{id}")
    public ResponseEntity<Map<String,String>> updateProjectInfoById(@PathVariable String id,@RequestBody ProjectInfo updatedInfo)
    {
        String response = this.projectsFileService.updateProjectRecordById(id, updatedInfo);
        
        Map<String,String> body=new HashMap<>();
        body.put("message",response);

        return ResponseEntity.ok(body);
    }

    @PostMapping("projects/project/add")
    public ResponseEntity<Map<String,Object>> addProjectInfoById(@RequestBody ProjectInfo newRec)
    {
        String response = this.projectsFileService.addProjectRecord(newRec);
        Map<String, Object> responseBody = new HashMap<>();
        responseBody.put("message", response);
        responseBody.put("record", newRec);

        return ResponseEntity.ok(responseBody);
    }

    @DeleteMapping("projects/delete/project/{id}")
    public ResponseEntity<Map<String,String>> deleteProjectById(@PathVariable String id) throws IOException
    {
        //remove rec info from json
        String response = this.projectsFileService.deleteProjectRecordbyId(id);

        Map<String,String> body=new HashMap<>();
        body.put("message",response);

        return ResponseEntity.ok(body);
    }
}

