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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.digitalPortfolio.backend.models.JobExperienceInfo;
import com.digitalPortfolio.backend.models.LearningExperience;
import com.digitalPortfolio.backend.services.JsonFileStorageService;
import com.fasterxml.jackson.core.type.TypeReference;

@CrossOrigin(origins="http://localhost:4200")
@RestController
@RequestMapping("api/experience")
public class ExperienceController 
{
    // private final JsonFileStorageService jobExperienceFileService;
    // private final JsonFileStorageService learningExperienceFileService;
    private final JsonFileStorageService experienceFileService;
    // private final JsonFileStorageService learningExperienceFileService;


    @Value("${app.storage.job-experiences-json-path}")
    private String jobExperienceJsonPath;

    @Value("${app.storage.learning-experiences-json-path}")
    private String learningExperienceJsonPath;

    public ExperienceController(JsonFileStorageService experienceFileService)//(JsonFileStorageService jobExperienceFileService,JsonFileStorageService learningExperienceFileService)
    {
        this.experienceFileService = experienceFileService;
        // this.learningExperienceFileService = learningExperienceFileService;

    }

//get----------------------------------------------------------------------------------------------------------------------------------
    @GetMapping("job")
    public ResponseEntity<List<JobExperienceInfo>> jobExperienceInfo()//synchronized AboutInfo AboutMeInfo() 
    {
        List<JobExperienceInfo> jobInfo = this.experienceFileService.findAll(jobExperienceJsonPath,new TypeReference<List<JobExperienceInfo>>() {});

        return ResponseEntity.ok(jobInfo);
    }

    @GetMapping("job/{id}")
    public ResponseEntity<JobExperienceInfo> jobExperienceInfoById(@PathVariable String id)//synchronized AboutInfo AboutMeInfo() 
    {
        Optional<JobExperienceInfo> jobInfo = this.experienceFileService.findOneByField(jobExperienceJsonPath, new TypeReference<List<JobExperienceInfo>>() {}, "id", id);
        
        return jobInfo.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("learning")
    public ResponseEntity<List<LearningExperience>> learningExperienceInfo()//synchronized AboutInfo AboutMeInfo() 
    {
        List<LearningExperience> learningInfo = this.experienceFileService.findAll(this.learningExperienceJsonPath,new TypeReference<List<LearningExperience>>() {});

        return ResponseEntity.ok(learningInfo);
    }

    @GetMapping("lesson/{id}")
    public ResponseEntity<LearningExperience> learningExperienceInfoById(@PathVariable String id)
    {
        Optional<LearningExperience> lessonInfo = this.experienceFileService.findOneByField(this.learningExperienceJsonPath, new TypeReference<List<LearningExperience>>() {}, "id", id);
        
        return lessonInfo.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

//put----------------------------------------------------------------------------------------------------------------------------------
    @PutMapping("edit/job/{id}")
    public ResponseEntity<Map<String,String>> updatejobExperienceInfoById(@PathVariable String id,@RequestBody JobExperienceInfo updatedInfo)
    {
        String response = this.experienceFileService.updateJobRecordById(id, updatedInfo);
        
        Map<String,String> body=new HashMap<>();
        body.put("message",response);

        return ResponseEntity.ok(body);
    }

    @PutMapping("edit/learning/{id}")
    public ResponseEntity<Map<String,String>> updateLearningExperienceInfoById(@PathVariable String id,@RequestBody LearningExperience updatedInfo)
    {
        String response = this.experienceFileService.updateLearningExpRecordById(id, updatedInfo);
        
        Map<String,String> body=new HashMap<>();
        body.put("message",response);

        return ResponseEntity.ok(body);
    }

//post----------------------------------------------------------------------------------------------------------------------------------
    @PostMapping("add/job")
    public ResponseEntity<Map<String,Object>> addJobInfoById(@RequestBody JobExperienceInfo newRec)
    {
        String response = this.experienceFileService.addJobRecord(newRec);
        Map<String, Object> responseBody = new HashMap<>();
        responseBody.put("message", response);
        responseBody.put("record", newRec);

        return ResponseEntity.ok(responseBody);
    }

    @PostMapping("add/learning")
    public ResponseEntity<Map<String,Object>> addLearningInfo(@RequestBody LearningExperience newRec)
    {
        String response = this.experienceFileService.addLearingRecord(newRec);
        Map<String, Object> responseBody = new HashMap<>();
        responseBody.put("message", response);
        responseBody.put("record", newRec);

        return ResponseEntity.ok(responseBody);
    }

//delete
// experience/delete/job
    @DeleteMapping("delete/job/{id}")
    public ResponseEntity<Map<String,String>> deleteJobById(@PathVariable String id) throws IOException
    {
        //remove rec info from json
        String response = this.experienceFileService.deleteJobRecordbyId(id);

        Map<String,String> body=new HashMap<>();
        body.put("message",response);

        return ResponseEntity.ok(body);
    }

    @DeleteMapping("delete/learning/{id}")
    public ResponseEntity<Map<String,String>> deleteLearningById(@PathVariable String id) throws IOException
    {
        //remove rec info from json
        String response = this.experienceFileService.deleteLearningRecordbyId(id);

        Map<String,String> body=new HashMap<>();
        body.put("message",response);

        return ResponseEntity.ok(body);
    }

}
