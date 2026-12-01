import { computed, Injectable, signal } from '@angular/core';
import { ADMIN_API_URLS, ENVIRONMENT } from '../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
// import { AboutInfo } from '../models/AboutInfo';
// import { JobExperienceItem } from '../models/job-experience-item.model';
// import { EmailSchema } from '../models/email-info';
// import { LearningExperienceItem } from '../models/learning-experience-item';
// import { Project } from '../models/project.model';
import { AdminSchema } from '../models/AdminSchema';
import { Router } from '@angular/router';

export interface LoginRequest 
{
  email: string;
  password: string;
}

export interface LoginResponse 
{
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService 
{
    private loginUrl = ADMIN_API_URLS.adminLoginURl;
    private readonly tokenKey = ENVIRONMENT.tokenKey;
    private readonly adminSignal = signal<boolean>(this.isAuthenticated());

    isAdmin = computed(()=>this.adminSignal());

    constructor(private http:HttpClient, private router:Router){}

    //private methods------------------------------------------------------------------------
    private hasToken(): boolean 
    {
        const token = localStorage.getItem(this.tokenKey);

        console.log("hasToken");
        console.log(token);

        return !!token;
    }

    //public methods-------------------------------------------------------------------------
    adminLogin(formData:AdminSchema):Observable<string>
    {
        return this.http.post<string>(this.loginUrl,formData).pipe(
            tap((response)=>
            {
                localStorage.setItem(this.tokenKey,response)
                console.log("session token:");
                console.log(response);
            })
        );
    }

    logout(): void 
    {
        localStorage.removeItem(this.tokenKey);
        this.adminSignal.set(false);
        console.log("logged out");
        this.router.navigate(['/']);
    }

    isAuthenticated(): boolean 
    {
        return this.hasToken();
    }
}
