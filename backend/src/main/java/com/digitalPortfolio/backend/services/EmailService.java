package com.digitalPortfolio.backend.services;

import com.digitalPortfolio.backend.BackendApplication;
// import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailAuthenticationException;
import org.springframework.mail.MailParseException;
import org.springframework.mail.MailSendException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import com.digitalPortfolio.backend.models.EmailContactInfo;


@Service
public class EmailService 
{
    // Injecting values
    @Value("${spring.mail.username}")
    private String senderEmail;

    // @Autowired
    private final JavaMailSender mailSender;
    private final JsonFileStorageService emailJsonFileService;
    // private final BackendApplication backendApplication;    

    //constructor
    public EmailService(JavaMailSender mailSender,JsonFileStorageService emailJsonFileService,BackendApplication backendApplication) 
    {
        this.mailSender = mailSender;
        this.emailJsonFileService = emailJsonFileService;
        // this.backendApplication = backendApplication;
    }
 
    // public void sendContactEmail(String fromEmail,String fromName,String toEmail, String emailSubject, String emailBody)
    public synchronized String sendContactEmail(EmailContactInfo emailInfo)
    {  
        // add try catch
        try
        {
            String id = emailInfo.getId();
            String fromEmail = emailInfo.getEmail();
            String fromName = emailInfo.getFullName();
            String toEmail = senderEmail;
            String emailSubject = emailInfo.getMessageSubject();
            String emailBody = emailInfo.getMessage();    

            SimpleMailMessage message = new SimpleMailMessage();

            String amendedSubject = "Submitted Contact Form - "+ emailSubject;

            String amendedBody= "You are being contacted via contact form by "+fromName+"\r\n"+
                                "Email: "+fromEmail+"\r\n"+
                                "Email data ID:"+id+"\r\n"+
                                "Subject: "+ emailSubject +"\r\n" +
                                "Message: "+emailBody;


            message.setFrom(senderEmail);
            message.setTo(toEmail);
            message.setSubject(amendedSubject);
            message.setText(amendedBody);

            mailSender.send(message);

            return "Email sent successfully!";
        }
        catch(MailParseException | MailAuthenticationException | MailSendException e)
        {
            return "Failed to send email: "+ e.getMessage();
        }

        // System.out.println(senderEmail);
    }

    //public synchronized EmailContactInfo saveEmail(EmailContactInfo emailInfo,List<EmailContactInfo> allSavedEmails,File file)
    public synchronized String saveEmail(EmailContactInfo emailInfo)
    {
        return this.emailJsonFileService.saveEmail(emailInfo);
    }
}
