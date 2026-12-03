package com.digitalPortfolio.backend.controllers;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.digitalPortfolio.backend.models.ResourceInfo;
import com.digitalPortfolio.backend.models.StoredFileResponse;
import com.digitalPortfolio.backend.services.FileStorageService;
import com.digitalPortfolio.backend.services.JsonFileStorageService;
import com.fasterxml.jackson.core.type.TypeReference;

@CrossOrigin(origins="http://localhost:4200")
@RestController
@RequestMapping("api/files/")
public class FileController 
{
    @Value("${app.storage.resource-json-path}")
    private String resourceJsonPath;

    private final FileStorageService fileStorageService;
    private final JsonFileStorageService resourceFileService;

    public FileController(FileStorageService fileStorageService,JsonFileStorageService resourceFileService)//(JsonFileStorageService jobExperienceFileService,JsonFileStorageService learningExperienceFileService)
    {
        this.fileStorageService = fileStorageService;
        this.resourceFileService = resourceFileService;
    }

//post---------------------------------------------------------------------------------------------------------------------
    @PostMapping(value = "upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<StoredFileResponse> addFile(@RequestParam("file") MultipartFile file) throws IOException
    {
        //get new id
        // int currentRecCount = resourceFileService.recordCount(resourceJsonPath, new TypeReference<List<ResourceInfo>>() {});
        // String newId = "res"+String.valueOf(currentRecCount+1);
        //save file in dir
        // StoredFileResponse uploadResponse = this.fileStorageService.saveFile(file,newId);
        StoredFileResponse uploadResponse = this.fileStorageService.saveFile(file);

        //add resource info to resource json
        ResourceInfo uploadedResourceInfo = new ResourceInfo(uploadResponse.id(),uploadResponse.fileUrl()); 
        String jsonFileResponse = this.resourceFileService.addResourceRecord(uploadedResourceInfo);

        String finalMessage = uploadResponse.message().concat(jsonFileResponse);

        StoredFileResponse finalResponse = new StoredFileResponse(uploadResponse.id(),finalMessage,uploadResponse.fileName(),uploadResponse.fileUrl(),uploadResponse.fileType());

        return ResponseEntity.ok(finalResponse);
    }

    @PostMapping(value = "upload/file-List", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<List<StoredFileResponse>> addFiles(@RequestParam("files") List<MultipartFile> files) throws IOException
    {
        // Validate the whole selection before writing any files.
        for (MultipartFile file : files) fileStorageService.validateFile(file);
        List<StoredFileResponse> responses = new ArrayList<>();

        for(MultipartFile file : files)
        {
            //upload file to dir
            StoredFileResponse uploadResponse = this.fileStorageService.saveFile(file);

            //add resource info to resource json
            ResourceInfo uploadedResourceInfo = new ResourceInfo(uploadResponse.id(),uploadResponse.fileUrl()); 
            String jsonFileResponse = this.resourceFileService.addResourceRecord(uploadedResourceInfo);
            
            String finalMessage = uploadResponse.message().concat(jsonFileResponse);

            StoredFileResponse finalResponse = new StoredFileResponse(uploadResponse.id(),finalMessage,uploadResponse.fileName(),uploadResponse.fileUrl(),uploadResponse.fileType());
            responses.add(finalResponse);
        }

        return ResponseEntity.ok(responses);
    }

//delete--------------------------------------------------------------------------------------------------------------------
    @DeleteMapping("delete/{id}")
    public ResponseEntity<Map<String,String>> deleteFileById(@PathVariable String id) throws IOException
    {
        System.out.println("deleteFileById");
        System.out.println(id);
        //get file path
        Optional<ResourceInfo> record = this.resourceFileService.findOneByField(resourceJsonPath,new TypeReference<List<ResourceInfo>>() {},"id",id);//.orElseThrow(() -> new RuntimeException( "Resource was not found for id: " + id));
        ResourceInfo resource = record.orElseThrow(() -> new RuntimeException("Resource was not found for id: " + id));
        
        //delete file from dir
        String deleteResponse = this.fileStorageService.deleteFile(resource.getPath());

        //remove file info from json
        String removeResponse = this.resourceFileService.deleteResourceRecord(id);

        String finalResponse = deleteResponse+removeResponse;

        Map<String,String> body=new HashMap<>();
        body.put("message",finalResponse);

        return ResponseEntity.ok(body);
    }

}
