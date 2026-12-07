import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { AuthService, VALID_CREDENTIALS } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastCtrl = inject(ToastController);

  readonly showPassword = signal(false);
  readonly authError = signal('');
  protected readonly demoCredentials = VALID_CREDENTIALS;

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  async onSubmit(): Promise<void> {
    this.authError.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.getRawValue();
    const success = this.authService.login(email, password);

    if (!success) {
      this.authError.set('Correo o contraseña incorrectos.');
      const toast = await this.toastCtrl.create({
        message: 'Credenciales inválidas. Verifica tu correo y contraseña.',
        duration: 2200,
        color: 'danger',
        position: 'bottom',
      });
      await toast.present();
      return;
    }

    const toast = await this.toastCtrl.create({
      message: '¡Bienvenido!',
      duration: 1600,
      color: 'success',
      position: 'bottom',
    });
    await toast.present();

    this.loginForm.reset({ email: '', password: '' });
    await this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
  }
}
