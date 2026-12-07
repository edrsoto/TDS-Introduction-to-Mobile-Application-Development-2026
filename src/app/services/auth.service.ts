import { Injectable, computed, signal } from '@angular/core';

const AUTH_SESSION_KEY = 'todo_list_session_v1';

export interface AuthUser {
  email: string;
}

export const VALID_CREDENTIALS = {
  email: 'usuario@correo.com',
  password: '123456',
} as const;

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly userSignal = signal<AuthUser | null>(this.loadSession());

  readonly currentUser = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.userSignal() !== null);

  login(email: string, password: string): boolean {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (
      cleanEmail !== VALID_CREDENTIALS.email ||
      cleanPassword !== VALID_CREDENTIALS.password
    ) {
      return false;
    }

    const user: AuthUser = { email: cleanEmail };
    this.userSignal.set(user);
    this.saveSession(user);
    return true;
  }

  logout(): void {
    this.userSignal.set(null);
    this.clearSession();
  }

  private loadSession(): AuthUser | null {
    try {
      const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed.email === 'string' ? parsed : null;
    } catch {
      return null;
    }
  }

  private saveSession(user: AuthUser): void {
    try {
      sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
  }

  private clearSession(): void {
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}
