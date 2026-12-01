import { Component, signal } from '@angular/core';
import { email, form, maxLength, required, FormField } from '@angular/forms/signals';
import { debounce } from 'rxjs';
import { Api } from '../../services/api';
import { EmailSchema } from '../../models/email-info';
// import {EmailSchema} from '../../models/email-info';

@Component({
  selector: 'app-contact',
  imports: [FormField],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact 
{
  emailModel = signal<EmailSchema>({
      fullName :"",
      email:"",
      messageSubject:"",
      message:""
  });

  emailForm = form(this.emailModel, (vaildationSchema)=>{
    //name
    required(vaildationSchema.fullName,{message:"Name is required"});
    maxLength(vaildationSchema.fullName,60,{message:"Name is to long"});
    
    //email
    required(vaildationSchema.email,{message:"Email is required"});
    maxLength(vaildationSchema.email,50,{message:"Email is to long. Can't exceed 50 characters"});
    email(vaildationSchema.email,{message:"Please enter a vaild email. ex) abc@email.com"});

    //subject
    required(vaildationSchema.messageSubject,{message:"Subject is required"});
    maxLength(vaildationSchema.messageSubject,40,{message:"Subject is to long. Can't exceed 50 characters"});

    //message
    required(vaildationSchema.message,{message:"Message is required"});
    maxLength(vaildationSchema.message,750,{message:"Message is to long. Can't exceed 50 characters"});
  });

  constructor(private emailService: Api){}

  onSubmit(event:Event)
  {
    event.preventDefault();

    if(this.emailForm().valid())
    {
      const formData = this.emailForm().value();
      console.log(formData);

      // call email service
      this.emailService.submitContactFormData(this.emailForm().value()).subscribe({
        next: (response) => {
          this.emailForm().reset();

          alert('Email was sent!');
          console.log(response);
        },
        error: (error) => {
          alert('An error occurred.');
          console.error(error);
        }
      });

    }
  }
}
