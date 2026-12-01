import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { AuthService } from './security/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App 
{
  protected readonly title = signal('portfolio-frontend-app');

   //Inject Router into the constructor
  constructor(private router: Router,private authService:AuthService) {}

  get isAdminSession()
  {
    console.log("isAdminSession");
    console.log(this.authService.isAdmin());
    return this.authService.isAdmin();
  }

}
