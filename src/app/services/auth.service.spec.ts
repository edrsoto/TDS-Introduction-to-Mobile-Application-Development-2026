import { TestBed } from '@angular/core/testing';
import { AuthService, VALID_CREDENTIALS } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should start unauthenticated on app launch', () => {
    expect(service.isAuthenticated()).toBe(false);
    expect(service.currentUser()).toBeNull();
  });

  it('should reject invalid login credentials', () => {
    expect(service.login('', '123456')).toBe(false);
    expect(service.login('otro@correo.com', '123456')).toBe(false);
    expect(service.login(VALID_CREDENTIALS.email, 'wrong')).toBe(false);
    expect(service.isAuthenticated()).toBe(false);
  });

  it('should authenticate only with valid credentials and support logout', () => {
    expect(service.login(VALID_CREDENTIALS.email, VALID_CREDENTIALS.password)).toBe(true);
    expect(service.isAuthenticated()).toBe(true);
    expect(service.currentUser()?.email).toBe(VALID_CREDENTIALS.email);

    service.logout();
    expect(service.isAuthenticated()).toBe(false);
    expect(service.currentUser()).toBeNull();
  });
});
