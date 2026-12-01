import { Component, input } from '@angular/core';
import { AuthService } from '../security/auth.service';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header 
{
  private logoPath = "assets/logo.png"
  isEditable = input.required<boolean>();

  constructor(private authService:AuthService, private router:Router,private apiService:Api){}

  //public methods------------------------------------------------
  public onLogout()
  {
    this.authService.logout();
  }

  public onEdit(id:string)
  {
    switch(id)
    {
      case "personal": 
        this.router.navigate(['admin/edit/personal-info']);
        break;

      case "projects": 
        this.router.navigate(['projects']);
        break;
    }
  }

  public onAdd(id:string)
  {
    switch(id)
    {
      // case "": 
      //   this.router.navigate(['admin/add/job']);
      //   break;

      case "job": 
        this.router.navigate(['admin/add/job-exp']);
        break;

      case "learning": 
        this.router.navigate(['admin/add/learning-exp']);
        break;

      case "projects": 
        this.router.navigate(['admin/add/project']);
        break;
    }
  }

  //getter--------------------------------------------------------
  get logo()
  {
    return this.logoPath;
  }

   get canEditField()
  {
    return this.isEditable();
  }
}
