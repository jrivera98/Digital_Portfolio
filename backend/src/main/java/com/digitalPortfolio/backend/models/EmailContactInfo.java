package com.digitalPortfolio.backend.models;
import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class EmailContactInfo 
{
    private String id;   
    private String fullName;
    private String email;
    private String messageSubject;
    private String message;
    // private String type = "EmailContactInfo";

    public EmailContactInfo(String fullName,String email,String messageSubject,String message)
    {
        this.id = java.util.UUID.randomUUID().toString();

        this.fullName = fullName;
        this.email = email;
        this.messageSubject = messageSubject;
        this.message = message;
    }
}

