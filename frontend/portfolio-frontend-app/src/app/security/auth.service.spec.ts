import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ENVIRONMENT } from '../../environment/environment';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.removeItem(ENVIRONMENT.tokenKey);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(ENVIRONMENT.tokenKey);
  });

  it('stores the token returned by the login response', () => {
    service.adminLogin({ email: 'admin@example.com', password: 'password' }).subscribe();
    http.expectOne('http://localhost:8082/api/auth/login').flush({ token: 'signed-token' });

    expect(localStorage.getItem(ENVIRONMENT.tokenKey)).toBe('signed-token');
    expect(service.isAdmin()).toBe(true);
  });
});
