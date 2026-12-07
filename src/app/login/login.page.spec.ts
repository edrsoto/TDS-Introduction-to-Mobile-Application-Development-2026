import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { VALID_CREDENTIALS } from '../services/auth.service';

import { LoginPageModule } from './login.module';
import { LoginPage } from './login.page';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPageModule, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with invalid empty login form', () => {
    expect(component).toBeTruthy();
    expect(component.loginForm.invalid).toBe(true);
  });

  it('should validate email and password fields', () => {
    component.loginForm.setValue({
      email: 'correo-invalido',
      password: '12',
    });
    expect(component.loginForm.invalid).toBe(true);

    component.loginForm.setValue({
      email: VALID_CREDENTIALS.email,
      password: VALID_CREDENTIALS.password,
    });
    expect(component.loginForm.valid).toBe(true);
  });
});
