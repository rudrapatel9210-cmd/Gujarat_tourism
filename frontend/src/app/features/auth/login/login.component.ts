import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { GoogleSignInComponent } from '../../../shared/components/google-sign-in/google-sign-in.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, GoogleSignInComponent],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header text-center">
          <img
            src="/assets/logo/gujarat-tourism-logo.png"
            alt="Gujarat Tourism Logo"
            class="auth-logo"
          />
          <span class="editorial-subtitle text-gold">Official Gujarat Tourism</span>
          <h2>Sign In to Your Account</h2>
          <p class="auth-desc">Manage bookings, view itineraries, and access personal travel vouchers or administrative console.</p>
        </div>

        <div *ngIf="isAdminMode" class="admin-notice-box">
          <span class="notice-icon">🔐</span>
          <div>
            <strong>Administrator Portal Access</strong>
            <p>Official Administrator demo credentials have been pre-filled below. Click "Sign In to Official Portal" to continue.</p>
          </div>
        </div>

        <!-- Quick Demo Credentials Box -->
        <div class="demo-creds-box">
          <span class="demo-title">⚡ Instant Demo Login Credentials:</span>
          <div class="demo-btns">
            <button type="button" class="demo-pill-btn" [class.highlighted]="isAdminMode" (click)="fillAdminCreds()">
              🔑 Admin: admin&#64;gujarattourism.gov.in
            </button>
            <button type="button" class="demo-pill-btn" (click)="fillCustomerCreds()">
              👤 Customer: priya.patel&#64;example.com
            </button>
          </div>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="auth-form">
          <div class="form-group">
            <label class="form-label">Email Address *</label>
            <input 
              type="email" 
              formControlName="email" 
              class="form-control" 
              placeholder="e.g. yourname@domain.com"
            />
            <div class="form-error" *ngIf="submitted() && f['email'].errors">
              <span *ngIf="f['email'].errors['required']">Email is required.</span>
              <span *ngIf="f['email'].errors['email']">Please enter a valid email.</span>
            </div>
          </div>

          <div class="form-group">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <label class="form-label" style="margin-bottom: 0;">Password *</label>
              <a routerLink="/auth/forgot-password" class="forgot-link">Forgot password?</a>
            </div>
            <input 
              type="password" 
              formControlName="password" 
              class="form-control" 
              placeholder="••••••••"
            />
            <div class="form-error" *ngIf="submitted() && f['password'].errors">
              <span *ngIf="f['password'].errors['required']">Password is required.</span>
            </div>
          </div>

          <div *ngIf="unverifiedEmail()" class="alert alert-warning" style="margin-top: 1rem; padding: 0.75rem; border-radius: 6px; background: #fffaf0; border: 1px solid #feebc8; font-size: 0.85rem; color: #c05621;">
            <span>⚠️ Your email is not verified yet. </span>
            <a [routerLink]="['/auth/verify-email']" [queryParams]="{ email: unverifiedEmail() }" style="color: var(--color-navy); font-weight: 700; text-decoration: underline;">
              Complete OTP verification now →
            </a>
          </div>

          <button type="submit" [disabled]="isLoading()" class="btn btn-primary btn-block btn-lg" style="margin-top: 1.5rem;">
            <span *ngIf="!isLoading()">Sign In to Account →</span>
            <span *ngIf="isLoading()">Verifying Credentials...</span>
          </button>
        </form>

        <app-google-sign-in [buttonText]="'signin_with'"></app-google-sign-in>

        <div class="auth-footer text-center">
          <p>Don't have an account yet? <a routerLink="/auth/register" class="signup-link">Create Account</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem 1.5rem;
      background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-dark) 100%);
    }
    .auth-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 3rem 2.5rem;
      max-width: 480px;
      width: 100%;
      box-shadow: var(--shadow-luxury);
      border: 1px solid rgba(212, 175, 55, 0.3);
    }
    .auth-logo {
      width: 68px;
      height: 68px;
      object-fit: contain;
      display: block;
      margin: 0 auto 0.65rem;
    }
    .auth-header h2 { font-size: 1.85rem; margin: 0.35rem 0; color: var(--color-navy); }
    .auth-desc { font-size: 0.9rem; color: var(--color-gray-600); margin-bottom: 1.5rem; }

    .demo-creds-box {
      background: var(--color-sandstone-light);
      border: 1px solid var(--color-sandstone);
      border-radius: var(--radius-md);
      padding: 1rem;
      margin-bottom: 1.75rem;
    }
    .demo-title { font-size: 0.75rem; font-weight: 700; color: var(--color-navy); display: block; margin-bottom: 0.5rem; }
    .demo-btns { display: flex; flex-direction: column; gap: 0.4rem; }
    .demo-pill-btn {
      text-align: left;
      font-size: 0.775rem;
      padding: 0.4rem 0.6rem;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(0,0,0,0.1);
      background: var(--color-white);
      cursor: pointer;
      color: var(--color-navy);
      transition: background var(--transition-fast);
    }
    .demo-pill-btn:hover { background: #fdf5e8; border-color: var(--color-gold); }

    .forgot-link { font-size: 0.8rem; color: var(--color-gold); font-weight: 600; }
    .admin-notice-box {
      background: #FEF3C7;
      border: 1px solid #F59E0B;
      border-radius: var(--radius-md);
      padding: 1rem 1.25rem;
      margin-bottom: 1.25rem;
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
      text-align: left;
    }
    .notice-icon { font-size: 1.5rem; line-height: 1; }
    .admin-notice-box strong { color: #92400E; display: block; font-size: 0.95rem; }
    .admin-notice-box p { color: #78350F; font-size: 0.82rem; margin: 0.2rem 0 0; line-height: 1.4; }
    .demo-pill-btn.highlighted {
      background: #FEF3C7;
      border-color: #D97706;
      color: #92400E;
      font-weight: 700;
    }
    .btn-block { width: 100%; }
    .auth-footer { margin-top: 2rem; font-size: 0.9rem; color: var(--color-gray-600); }
    .signup-link { color: var(--color-navy); font-weight: 700; }
    .signup-link:hover { color: var(--color-gold); }
  `]
})
export class LoginComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  submitted = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  unverifiedEmail = signal<string>('');
  isAdminMode: boolean = false;

  ngOnInit(): void {
    const adminReq = this.route.snapshot.queryParams['adminRequired'] === 'true';
    const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '';
    if (adminReq || returnUrl.includes('admin')) {
      this.isAdminMode = true;
      this.fillAdminCreds();
    }
  }

  get f() {
    return this.loginForm.controls;
  }

  fillAdminCreds(): void {
    this.loginForm.patchValue({
      email: 'admin@gujarattourism.gov.in',
      password: 'Admin@Gujarat2025!'
    });
  }

  fillCustomerCreds(): void {
    this.loginForm.patchValue({
      email: 'priya.patel@example.com',
      password: 'Travel@Gujarat2025!'
    });
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.loginForm.invalid) return;

    this.isLoading.set(true);
    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || (res.user?.role === 'admin' ? '/admin/dashboard' : '/my-bookings');
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) => {
        this.isLoading.set(false);
        if (err.error?.requiresVerification) {
          this.unverifiedEmail.set(err.error?.email || this.loginForm.value.email);
        }
      }
    });
  }
}
