package com.digitalPortfolio.backend.controllers;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.digitalPortfolio.backend.models.EmailContactInfo;
import com.digitalPortfolio.backend.services.EmailService;


@CrossOrigin(origins="http://localhost:4200")
@RestController
@RequestMapping("api/submit-form")
public class EmailController 
{

    // @Autowired
    private final EmailService emailService;

    public EmailController(EmailService emailService)
    {
        this.emailService = emailService;
    }

    // @GetMapping("send-email")
    // public String sendContactEmail(@RequestBody EmailContactInfo data) 
    // {
    //     // EmailContactInfo info = new EmailContactInfo(sentInfo, null, null, null)
    //     // String 
    //     // emailService.sendContactEmail("from@gmail.com","John Doe",to, "test subject", "Hello from Spring Boot!");
    //     //wrap in try catch
    //     emailService.sendContactEmail(data);

    //     return "Email sent successfully!";
    // }

    @PostMapping("emails")
    public ResponseEntity<Map<String, String>> submitContactForm(@RequestBody EmailContactInfo data) 
    {
        // then save email data in json file 
        String saveMessage = emailService.saveEmail(data);

        //then send email data
        String sendMessage = emailService.sendContactEmail(data);
        // System.out.println(data);
        
        Map<String, String> response = new HashMap<>();
        response.put("saveMessage", saveMessage);
        response.put("emailMessage", sendMessage);
        response.put("message", saveMessage + " " + sendMessage);

        return ResponseEntity.ok(response);
    }
    
}
