package com.digitalPortfolio.backend.services;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.io.File;

import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;

import com.digitalPortfolio.backend.models.Admin;
import com.digitalPortfolio.backend.models.EmailContactInfo;
import com.digitalPortfolio.backend.models.JobExperienceInfo;
import com.digitalPortfolio.backend.models.LearningExperience;
import com.digitalPortfolio.backend.models.ProjectInfo;
import com.digitalPortfolio.backend.models.ResourceInfo;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.beans.factory.annotation.Value;

import com.digitalPortfolio.backend.models.AboutInfo;

@Service
// @AllArgsConstructor
public class JsonFileStorageService
{
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${app.storage.email-json-path}")
    private String emailJsonFilePath;

    @Value("${app.storage.personalInfo-json-path}")
    private String personalInfoJsonPath;

    @Value("${app.storage.projects-json-path}")
    private String projectsJsonPath;

    @Value("${app.storage.job-experiences-json-path}")
    private String jobExpJsonPath;

    @Value("${app.storage.learning-experiences-json-path}")
    private String learningExpJsonPath;

    @Value("${app.storage.resource-json-path}")
    private String resourceJsonPath;

    @Value("${app.storage.admin-auth-json-path}")
    private String adminAuthJsonPath;

    @PostConstruct
    public void init() throws IOException 
    {
       initJsonFile(this.emailJsonFilePath);

       initJsonFile(this.projectsJsonPath);

       initJsonFile(this.personalInfoJsonPath);

       initJsonFile(this.jobExpJsonPath);

       initJsonFile(this.learningExpJsonPath);
       initJsonFile(this.resourceJsonPath);

       //ADMIN
       initJsonFile(this.adminAuthJsonPath);
    }

//general---------------------------------------------------------------------------------------------------------

    // Initializes the file and directories when Spring Boot starts up
    private void initJsonFile(String jsonFilePath) throws IOException 
    {
        File file = new File(jsonFilePath);

        // Create parent folders if they don't exist
        if (file.getParentFile() != null && !file.getParentFile().exists()) 
        {
            file.getParentFile().mkdirs();
        }

        if (!file.exists()) 
        {
            objectMapper.writeValue(file, new ArrayList<>());
        }
    }

    //read all data from given file
    public synchronized <T> List<T> findAll(String jsonFilePath,TypeReference<List<T>> typeReference) 
    {
        try 
        {
            File file = new File(jsonFilePath);

            return objectMapper.readValue(file, typeReference);
        } 
        catch (IOException e) 
        {
            throw new RuntimeException("Failed to read JSON data file", e);
        }
    }

    private synchronized <T> void writeAll(String jsonFilePath, List<T> allDocs) 
    {
        try 
        {
            File file = new File(jsonFilePath);

            objectMapper.writerWithDefaultPrettyPrinter().writeValue(file, allDocs);
        } 
        catch (IOException e) 
        {
            throw new RuntimeException("Failed to write to JSON data file", e);
        }
    }

    //find any match from given list for any keys/fields given 
    private boolean fieldMatches(Object record, String key, Object value) 
    {
        Map<String, Object> recordMap = objectMapper.convertValue(record,new TypeReference<Map<String, Object>>() {});
        Object actualValue = recordMap.get(key);

        if (actualValue == null || value == null) 
        {
            return Objects.equals(actualValue, value);
        }

        return actualValue.toString().trim().equalsIgnoreCase(value.toString().trim());
    }

    //search by given attribute
    public synchronized <T> Optional<T> findOneByField(String jsonFilePath,TypeReference<List<T>> typeReference,String key,String value)
    {
        return findAll(jsonFilePath, typeReference).stream().filter(record -> fieldMatches(record, key, value)).findFirst();
    }
    
    public <T> int recordCount(String jsonFilePath,TypeReference<List<T>> typeReference)
    {
        List<T> records = findAll(jsonFilePath,typeReference);
        
        return records.size();
    }
//emails json---------------------------------------------------------------------------------------------------------
    // save/update file email records
    public synchronized String saveEmail(EmailContactInfo newEmail) 
    {
        List<EmailContactInfo> allSavedEmails = findAll(this.emailJsonFilePath,new TypeReference<List<EmailContactInfo>>() {});

        // If updating, remove old version
        allSavedEmails.removeIf(email -> email.getId().equals(newEmail.getId()));
        allSavedEmails.add(newEmail);
        
        writeAll(this.emailJsonFilePath, allSavedEmails);
        return "Email was successfully saved to JSON data file";
    }

//admin json-----------------------------------------------------------------------------------------------------------
    //save/update file admin cred record
    public synchronized String updateAdmin(Admin newCred)
    {
        List<Admin> fileContents = findAll(this.adminAuthJsonPath,new TypeReference<List<Admin>>() {});

        // If updating, remove old version
        fileContents.removeIf(index -> index.getEmail().equals(newCred.getEmail()));
        fileContents.add(newCred);
        
        writeAll(this.adminAuthJsonPath, fileContents);
        return "Admin Credentials was successfully updated";
    }

//about json-----------------------------------------------------------------------------------------------------------
    //search personal info by given attribute
    public synchronized String updateAboutFields(AboutInfo updatedInfo)
    {
        List<AboutInfo> aboutRecord = findAll(this.personalInfoJsonPath, new TypeReference<List<AboutInfo>>() {});

        //remove old info
        aboutRecord.removeIf(rec -> rec.getId()!= null && rec.getId().equals(updatedInfo.getId()));
        aboutRecord.add(updatedInfo);
        
        writeAll(this.personalInfoJsonPath, aboutRecord);
        return "Personal Info was successfully updated to JSON data file";
    }
    
//job json-------------------------------------------------------------------------------------------------------------
    //update jon info by given attribute
    public synchronized String updateJobRecordById(String id, JobExperienceInfo updatedInfo)
    {
        List<JobExperienceInfo> records = findAll(this.jobExpJsonPath, new TypeReference<List<JobExperienceInfo>>() {});

        //remove old record
        records.removeIf(rec -> rec.getId()!= null && rec.getId().equals(id));
        records.add(updatedInfo);
        
        writeAll(this.jobExpJsonPath, records);
        return "Job Info was successfully updated to JSON data file";
    }

    //add job info
    public synchronized String addJobRecord(JobExperienceInfo newRec)
    {
        List<JobExperienceInfo> records = findAll(this.jobExpJsonPath, new TypeReference<List<JobExperienceInfo>>() {});

        records.add(newRec);
        
        writeAll(this.jobExpJsonPath, records);
        return "Job Record was successfully added to JSON data file";
    }

    //delete job info
    public synchronized String deleteJobRecordbyId(String jobId)
    {
        List<JobExperienceInfo> records = findAll(this.jobExpJsonPath, new TypeReference<List<JobExperienceInfo>>() {});

        //remove rec
        records.removeIf(record -> record.getId().equals(jobId));
        
        writeAll(this.jobExpJsonPath, records);
        return "Job Record was successfully removed from JSON data file";
    }

//learning json-------------------------------------------------------------------------------------------------------------
    //update learning info by given attribute
    public synchronized String updateLearningExpRecordById(String id, LearningExperience updatedInfo)
    {
        List<LearningExperience> records = findAll(this.learningExpJsonPath, new TypeReference<List<LearningExperience>>() {});

        //remove old record
        records.removeIf(rec -> rec.getId()!= null && rec.getId().equals(id));
        records.add(updatedInfo);
        
        writeAll(this.learningExpJsonPath, records);
        return "Learning Info was successfully updated to JSON data file";
    }

    //add learning info
    public synchronized String addLearingRecord(LearningExperience newRec)
    {
        List<LearningExperience> records = findAll(this.learningExpJsonPath, new TypeReference<List<LearningExperience>>() {});

        records.add(newRec);
        
        writeAll(this.learningExpJsonPath, records);
        return "Learning/Course Record was successfully added to JSON data file";
    }

    //delete learning info
    public synchronized String deleteLearningRecordbyId(String lessonId)
    {
        List<LearningExperience> records = findAll(this.learningExpJsonPath, new TypeReference<List<LearningExperience>>() {});

        //remove rec
        records.removeIf(record -> record.getId().equals(lessonId));
        
        writeAll(this.learningExpJsonPath, records);
        return "Learning Record was successfully removed from JSON data file";
    }

//project json-------------------------------------------------------------------------------------------------------------
    //update project info by given id
    public synchronized String updateProjectRecordById(String id, ProjectInfo updatedInfo)
    {
        updatedInfo.setId(id);
        List<ProjectInfo> records = findAll(this.projectsJsonPath, new TypeReference<List<ProjectInfo>>() {});

        //remove old record
        records.removeIf(rec -> rec.getId()!= null && rec.getId().equals(id));
        records.add(updatedInfo);
        
        writeAll(this.projectsJsonPath, records);
        return "Project Info was successfully updated to JSON data file";
    }

    //add project info to file
    public synchronized String addProjectRecord(ProjectInfo newRec)
    {
        if (newRec.getId() == null || newRec.getId().isBlank()) {
            newRec.setId(java.util.UUID.randomUUID().toString());
        }
        List<ProjectInfo> records = findAll(this.projectsJsonPath, new TypeReference<List<ProjectInfo>>() {});

        records.add(newRec);
        
        writeAll(this.projectsJsonPath, records);
        return "Project Record was successfully added to JSON data file";
    }

    //delete Project info
    public synchronized String deleteProjectRecordbyId(String projectId)
    {
        List<ProjectInfo> records = findAll(this.projectsJsonPath, new TypeReference<List<ProjectInfo>>() {});

        //remove rec
        records.removeIf(record -> record.getId().equals(projectId));
        
        writeAll(this.projectsJsonPath, records);
        return "Project Record was successfully removed from JSON data file";
    }

//resources json-----------------------------------------------------------------------------------------------------------------------

    //add image/document resource info to file
    public synchronized String addResourceRecord(ResourceInfo newRec)
    {
        List<ResourceInfo> records = findAll(this.resourceJsonPath, new TypeReference<List<ResourceInfo>>() {});

        records.add(newRec);
        
        writeAll(this.resourceJsonPath, records);
        return "Resource Record was successfully added to JSON data file";
    }

    //save/update file admin cred record
    public synchronized String deleteResourceRecord(String recId)
    {
        List<ResourceInfo> records = findAll(this.resourceJsonPath, new TypeReference<List<ResourceInfo>>() {});

        // If updating, remove old version
        records.removeIf(record -> record.getId().equals(recId));
        
        writeAll(this.resourceJsonPath, records);
        return "Resource Record was successfully removed from JSON data file";
    }


    
    // public synchronized String saveProject(ProjectInfo newProject) {
    //     List<ProjectInfo> allProjects = findAll(
    //             projectJsonPath,
    //             new TypeReference<List<ProjectInfo>>() {}
    //     );
    //
    //     allProjects.removeIf(project -> project.getId().equals(newProject.getId()));
    //     allProjects.add(newProject);
    //
    //     writeAll(projectJsonPath, allProjects);
    //
    //     return "Project was successfully saved to JSON data file";
    // }

}
