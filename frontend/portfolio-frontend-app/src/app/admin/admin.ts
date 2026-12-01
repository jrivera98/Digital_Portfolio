import { Component, signal } from '@angular/core';
import { validate, required, form, FormField, maxLength, email, minLength } from '@angular/forms/signals';
import { Api } from '../services/api';
import { AdminSchema } from '../models/AdminSchema';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { AuthService } from '../security/auth.service';


@Component({
  selector: 'app-admin',
  imports: [FormField],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin 
{
  loginError = signal<string | null>(null);

  loginModel = signal<{
    email:string,
    password:string
  }>({
    email:"",
    password:""
  });

  loginForm = form(this.loginModel, (vaildationSchema)=>
  {
    //username-email
    //email
    required(vaildationSchema.email,{message:"Email is required"});
    maxLength(vaildationSchema.email,50,{message:"Email is to long. Can't exceed 50 characters"});
    email(vaildationSchema.email,{message:"Please enter a vaild email. ex) abc@email.com"});
    
    //password    
    required(vaildationSchema.password,{message:"Password is required"});
    minLength(vaildationSchema.password,8,{message:"Password is to short"});
  });

  constructor(private loginService: AuthService, private router:Router){}
  

  onLogin(event:Event)
  {
    event.preventDefault();

    if(this.loginForm().valid())
    {
      const formData = this.loginForm().value();
      console.log(formData);

      //call login service
      this.loginService.adminLogin(formData).subscribe({
        next:(response)=>
        {
          this.router.navigate(['/']);
        },
        error:(err)=> 
        {
          // this.loginError.set('Login failed. Please try again.');
          console.error('Login failed', err)
          alert(err);
        }
      });
    }
  }
}
