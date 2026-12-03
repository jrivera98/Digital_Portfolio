import { HttpRequest, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { ENVIRONMENT } from '../../environment/environment';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  afterEach(() => localStorage.removeItem(ENVIRONMENT.tokenKey));

  it('adds the stored admin token to protected API requests', () => {
    localStorage.setItem(ENVIRONMENT.tokenKey, 'test-token');
    let intercepted: HttpRequest<unknown> | undefined;

    authInterceptor(new HttpRequest('POST', '/api/projects', {}), request => {
      intercepted = request;
      return of(new HttpResponse());
    }).subscribe();

    expect(intercepted?.headers.get('Authorization')).toBe('Bearer test-token');
  });
});
