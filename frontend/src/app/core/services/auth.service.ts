import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  User,
  AuthResponse,
  RegisterResponse,
  VerifyOtpRequest,
  ResendOtpResponse,
  VerificationStatusResponse
} from '../models/user.model';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly TOKEN_KEY = 'gujarat_tourism_token';
  private readonly PENDING_EMAIL_KEY = 'gujarat_tourism_pending_email';
  private readonly PENDING_MASKED_KEY = 'gujarat_tourism_pending_masked';

  currentUser = signal<User | null>(null);
  isLoading = signal<boolean>(false);
  pendingEmail = signal<string>(this.getStoredPendingEmail());
  pendingMaskedEmail = signal<string>(this.getStoredPendingMasked());

  isLoggedIn = computed(() => !!this.currentUser());
  isAdmin = computed(() => this.currentUser()?.role === 'admin');

  constructor(
    private http: HttpClient,
    private router: Router,
    private toast: ToastService
  ) {
    this.initAuth();
  }

  private initAuth(): void {
    const token = this.getToken();
    if (token) {
      this.fetchMe().subscribe();
    }
  }

  getToken(): string | null {
    try {
      return localStorage.getItem(this.TOKEN_KEY);
    } catch {
      return null;
    }
  }

  setToken(token: string): void {
    try {
      localStorage.setItem(this.TOKEN_KEY, token);
    } catch (e) {
      console.warn('Unable to write token to localStorage', e);
    }
  }

  clearToken(): void {
    try {
      localStorage.removeItem(this.TOKEN_KEY);
    } catch (e) {
      console.warn('Unable to remove token from localStorage', e);
    }
  }

  getStoredPendingEmail(): string {
    try {
      return sessionStorage.getItem(this.PENDING_EMAIL_KEY) || '';
    } catch {
      return '';
    }
  }

  getStoredPendingMasked(): string {
    try {
      return sessionStorage.getItem(this.PENDING_MASKED_KEY) || '';
    } catch {
      return '';
    }
  }

  setPendingRegistration(rawEmail: string, maskedEmail?: string): void {
    this.pendingEmail.set(rawEmail);
    this.pendingMaskedEmail.set(maskedEmail || rawEmail);
    try {
      sessionStorage.setItem(this.PENDING_EMAIL_KEY, rawEmail);
      if (maskedEmail) {
        sessionStorage.setItem(this.PENDING_MASKED_KEY, maskedEmail);
      }
    } catch (e) {
      console.warn('Unable to persist pending registration to sessionStorage', e);
    }
  }

  clearPendingRegistration(): void {
    this.pendingEmail.set('');
    this.pendingMaskedEmail.set('');
    try {
      sessionStorage.removeItem(this.PENDING_EMAIL_KEY);
      sessionStorage.removeItem(this.PENDING_MASKED_KEY);
    } catch (e) {
      console.warn('Unable to clear pending registration from sessionStorage', e);
    }
  }

  /**
   * Step 1: Initiate registration and dispatch 6-digit OTP email
   */
  register(userData: any): Observable<RegisterResponse> {
    this.isLoading.set(true);
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, userData).pipe(
      tap((res) => {
        this.isLoading.set(false);
        if (res.success && res.rawEmail) {
          this.setPendingRegistration(res.rawEmail, res.email);
          this.toast.success('Verification code dispatched to your email address!');
        }
      }),
      catchError((err) => {
        this.isLoading.set(false);
        const msg = err.error?.message || 'Registration failed. Please check your details.';
        this.toast.error(msg);
        throw err;
      })
    );
  }

  /**
   * Step 2: Verify 6-digit OTP and activate account
   */
  verifyEmail(data: VerifyOtpRequest): Observable<AuthResponse> {
    this.isLoading.set(true);
    return this.http.post<AuthResponse>(`${this.apiUrl}/verify-email`, data).pipe(
      tap((res) => {
        this.isLoading.set(false);
        if (res.success && res.token && res.user) {
          this.setToken(res.token);
          this.currentUser.set(res.user);
          this.clearPendingRegistration();
          this.toast.success(`Email verified successfully! Welcome, ${res.user.name}!`);
        }
      }),
      catchError((err) => {
        this.isLoading.set(false);
        const msg = err.error?.message || 'Invalid or expired verification code.';
        this.toast.error(msg);
        throw err;
      })
    );
  }

  /**
   * Resend verification OTP code
   */
  resendOtp(email: string): Observable<ResendOtpResponse> {
    this.isLoading.set(true);
    return this.http.post<ResendOtpResponse>(`${this.apiUrl}/resend-otp`, { email }).pipe(
      tap((res) => {
        this.isLoading.set(false);
        if (res.success) {
          this.toast.success('A new verification code has been dispatched to your email.');
        }
      }),
      catchError((err) => {
        this.isLoading.set(false);
        const msg = err.error?.message || 'Failed to resend verification code.';
        this.toast.error(msg);
        throw err;
      })
    );
  }

  /**
   * Check status of pending verification session
   */
  getVerificationStatus(email: string): Observable<VerificationStatusResponse> {
    return this.http.get<VerificationStatusResponse>(
      `${this.apiUrl}/verification-status?email=${encodeURIComponent(email)}`
    );
  }

  login(credentials: { email: string; password: string }): Observable<AuthResponse> {
    this.isLoading.set(true);
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((res) => {
        this.isLoading.set(false);
        if (res.success && res.token && res.user) {
          this.setToken(res.token);
          this.currentUser.set(res.user);
          this.toast.success(`Welcome back, ${res.user.name}!`);
        }
      }),
      catchError((err) => {
        this.isLoading.set(false);
        const msg = err.error?.message || 'Invalid email or password.';
        this.toast.error(msg);
        throw err;
      })
    );
  }

  googleLogin(idToken: string): Observable<AuthResponse> {
    this.isLoading.set(true);
    return this.http.post<AuthResponse>(`${this.apiUrl}/google`, { idToken }).pipe(
      tap((res) => {
        this.isLoading.set(false);
        if (res.success && res.token && res.user) {
          this.setToken(res.token);
          this.currentUser.set(res.user);
          this.toast.success(`Welcome to Gujarat Tourism, ${res.user.name}!`);
        }
      }),
      catchError((err) => {
        this.isLoading.set(false);
        const msg = err.error?.message || 'Google sign-in failed. Please try again.';
        this.toast.error(msg);
        throw err;
      })
    );
  }

  fetchMe(): Observable<any> {
    return this.http.get<{ success: boolean; user: User }>(`${this.apiUrl}/me`).pipe(
      tap((res) => {
        if (res.success && res.user) {
          this.currentUser.set(res.user);
        }
      }),
      catchError(() => {
        this.clearToken();
        this.currentUser.set(null);
        return of(null);
      })
    );
  }

  updateProfile(profileData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/profile`, profileData).pipe(
      tap((res: any) => {
        if (res.success && res.user) {
          this.currentUser.set(res.user);
          this.toast.success('Your profile has been updated successfully!');
        }
      })
    );
  }

  changePassword(passwords: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/change-password`, passwords);
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password`, data);
  }

  logout(): void {
    this.clearToken();
    this.clearPendingRegistration();
    this.currentUser.set(null);
    this.toast.info('You have been logged out.');
    this.router.navigate(['/']);
  }
}
