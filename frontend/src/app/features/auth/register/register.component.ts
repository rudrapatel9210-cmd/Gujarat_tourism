import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { GoogleSignInComponent } from '../../../shared/components/google-sign-in/google-sign-in.component';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');
  if (password && confirmPassword && password.value !== confirmPassword.value) {
    confirmPassword.setErrors({ mismatch: true });
    return { mismatch: true };
  }
  return null;
}

@Component({
  selector: 'app-register',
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
          <span class="editorial-subtitle text-gold">Start Your Journey</span>
          <h2>Create Your Account</h2>
          <p class="auth-desc">
            Register to explore curated tour packages, manage booking vouchers, and experience Gujarat's royal heritage.
          </p>
        </div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="auth-form" novalidate>
          <!-- Full Name -->
          <div class="form-group">
            <label class="form-label" for="reg-name">Full Name *</label>
            <input
              id="reg-name"
              type="text"
              formControlName="name"
              class="form-control"
              [class.is-invalid]="submitted() && f['name'].errors"
              placeholder="e.g. Aarav Mehta"
              autocomplete="name"
            />
            <div class="form-error" *ngIf="submitted() && f['name'].errors">
              <span *ngIf="f['name'].errors['required']">Full name is required.</span>
              <span *ngIf="f['name'].errors['minlength']">Name must be at least 2 characters.</span>
            </div>
          </div>

          <!-- Email Address -->
          <div class="form-group">
            <label class="form-label" for="reg-email">Email Address *</label>
            <input
              id="reg-email"
              type="email"
              formControlName="email"
              class="form-control"
              [class.is-invalid]="submitted() && f['email'].errors"
              placeholder="e.g. aarav@example.com"
              autocomplete="email"
            />
            <div class="form-error" *ngIf="submitted() && f['email'].errors">
              <span *ngIf="f['email'].errors['required']">Email address is required.</span>
              <span *ngIf="f['email'].errors['email']">Please enter a valid email address.</span>
            </div>
            <small class="form-hint">A 6-digit verification code will be sent to this email address.</small>
          </div>

          <!-- Phone Number -->
          <div class="form-group">
            <label class="form-label" for="reg-phone">Phone Number (Optional)</label>
            <input
              id="reg-phone"
              type="tel"
              formControlName="phone"
              class="form-control"
              placeholder="+91 98765 43210"
              autocomplete="tel"
            />
          </div>

          <!-- Password -->
          <div class="form-group">
            <label class="form-label" for="reg-password">Password * (Minimum 6 characters)</label>
            <div class="password-wrapper">
              <input
                id="reg-password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                class="form-control"
                [class.is-invalid]="submitted() && f['password'].errors"
                placeholder="Create strong password"
                autocomplete="new-password"
                (input)="calculateStrength()"
              />
              <button
                type="button"
                class="toggle-pwd-btn"
                (click)="togglePasswordVisibility()"
                [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
              >
                {{ showPassword() ? '👁️' : '🔒' }}
              </button>
            </div>

            <!-- Password strength indicator bar -->
            <div class="strength-bar-container" *ngIf="f['password'].value">
              <div
                class="strength-bar"
                [ngClass]="'strength-' + passwordStrengthScore()"
                [style.width.%]="(passwordStrengthScore() / 4) * 100"
              ></div>
              <span class="strength-label text-muted">{{ passwordStrengthLabel() }}</span>
            </div>

            <div class="form-error" *ngIf="submitted() && f['password'].errors">
              <span *ngIf="f['password'].errors['required']">Password is required.</span>
              <span *ngIf="f['password'].errors['minlength']">Password must be at least 6 characters.</span>
            </div>
          </div>

          <!-- Confirm Password -->
          <div class="form-group">
            <label class="form-label" for="reg-confirm">Confirm Password *</label>
            <input
              id="reg-confirm"
              [type]="showPassword() ? 'text' : 'password'"
              formControlName="confirmPassword"
              class="form-control"
              [class.is-invalid]="submitted() && f['confirmPassword'].errors"
              placeholder="Re-enter password"
              autocomplete="new-password"
            />
            <div class="form-error" *ngIf="submitted() && f['confirmPassword'].errors">
              <span *ngIf="f['confirmPassword'].errors['required']">Please confirm your password.</span>
              <span *ngIf="f['confirmPassword'].errors['mismatch']">Passwords do not match.</span>
            </div>
          </div>

          <!-- Terms acceptance -->
          <div class="form-group terms-checkbox">
            <label class="checkbox-container">
              <input type="checkbox" formControlName="agreeTerms" />
              <span class="checkbox-label">
                I agree to the Gujarat Tourism
                <a href="javascript:void(0)" class="legal-link">Terms of Service</a> &
                <a href="javascript:void(0)" class="legal-link">Privacy Policy</a>.
              </span>
            </label>
            <div class="form-error" *ngIf="submitted() && f['agreeTerms'].errors">
              <span>You must accept the terms to proceed.</span>
            </div>
          </div>

          <div *ngIf="errorMessage()" class="alert alert-danger" role="alert">
            {{ errorMessage() }}
          </div>

          <button
            type="submit"
            [disabled]="isLoading()"
            class="btn btn-primary btn-block btn-lg"
            style="margin-top: 1.5rem;"
          >
            <span *ngIf="!isLoading()">Send Verification Code →</span>
            <span *ngIf="isLoading()">
              <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              Generating Security Code...
            </span>
          </button>
        </form>

        <app-google-sign-in [buttonText]="'signup_with'"></app-google-sign-in>

        <div class="auth-footer text-center">
          <p>Already have an account? <a routerLink="/auth/login" class="signup-link">Sign In</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .auth-page {
        min-height: 85vh;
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
        max-width: 500px;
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
      .auth-header h2 {
        font-size: 1.85rem;
        margin: 0.35rem 0;
        color: var(--color-navy);
      }
      .auth-desc {
        font-size: 0.9rem;
        color: var(--color-gray-600);
        margin-bottom: 1.75rem;
      }
      .form-hint {
        font-size: 0.775rem;
        color: var(--color-gray-500);
        display: block;
        margin-top: 0.25rem;
      }
      .password-wrapper {
        position: relative;
        display: flex;
        align-items: center;
      }
      .password-wrapper .form-control {
        padding-right: 2.75rem;
      }
      .toggle-pwd-btn {
        position: absolute;
        right: 0.5rem;
        background: none;
        border: none;
        cursor: pointer;
        font-size: 1rem;
        padding: 0.4rem;
        opacity: 0.65;
        transition: opacity 0.2s ease;
      }
      .toggle-pwd-btn:hover {
        opacity: 1;
      }
      .strength-bar-container {
        margin-top: 0.5rem;
        height: 4px;
        background-color: #e2e8f0;
        border-radius: 2px;
        overflow: hidden;
        position: relative;
      }
      .strength-bar {
        height: 100%;
        transition: width 0.3s ease, background-color 0.3s ease;
      }
      .strength-1 { background-color: #e53e3e; }
      .strength-2 { background-color: #dd6b20; }
      .strength-3 { background-color: #d69e2e; }
      .strength-4 { background-color: #38a169; }
      .strength-label {
        font-size: 0.725rem;
        margin-top: 0.25rem;
        display: inline-block;
      }
      .terms-checkbox {
        margin-top: 1rem;
        margin-bottom: 0.5rem;
      }
      .checkbox-container {
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
        font-size: 0.85rem;
        color: var(--color-gray-700);
        cursor: pointer;
      }
      .checkbox-container input[type='checkbox'] {
        margin-top: 0.2rem;
        cursor: pointer;
        accent-color: var(--color-navy);
      }
      .legal-link {
        color: var(--color-navy);
        text-decoration: underline;
        font-weight: 600;
      }
      .legal-link:hover {
        color: var(--color-gold);
      }
      .alert-danger {
        background-color: #fff5f5;
        border: 1px solid #feb2b2;
        color: #c53030;
        padding: 0.75rem 1rem;
        border-radius: var(--radius-md);
        font-size: 0.85rem;
        margin-top: 1rem;
      }
      .btn-block {
        width: 100%;
      }
      .auth-footer {
        margin-top: 2rem;
        font-size: 0.9rem;
        color: var(--color-gray-600);
      }
      .signup-link {
        color: var(--color-navy);
        font-weight: 700;
      }
      .signup-link:hover {
        color: var(--color-gold);
      }
      .is-invalid {
        border-color: #e53e3e !important;
      }
    `
  ]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm: FormGroup = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      agreeTerms: [true, [Validators.requiredTrue]]
    },
    { validators: passwordMatchValidator }
  );

  submitted = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  showPassword = signal<boolean>(false);
  errorMessage = signal<string>('');
  passwordStrengthScore = signal<number>(0);
  passwordStrengthLabel = signal<string>('');

  get f() {
    return this.registerForm.controls;
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((val) => !val);
  }

  calculateStrength(): void {
    const val = this.f['password'].value || '';
    let score = 0;
    if (val.length >= 6) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/\d/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    this.passwordStrengthScore.set(score);
    switch (score) {
      case 1:
        this.passwordStrengthLabel.set('Weak password');
        break;
      case 2:
        this.passwordStrengthLabel.set('Fair password');
        break;
      case 3:
        this.passwordStrengthLabel.set('Good password');
        break;
      case 4:
        this.passwordStrengthLabel.set('Strong password');
        break;
      default:
        this.passwordStrengthLabel.set('');
    }
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.errorMessage.set('');

    if (this.registerForm.invalid) {
      return;
    }

    this.isLoading.set(true);
    const formValue = this.registerForm.value;

    this.authService.register({
      name: formValue.name,
      email: formValue.email,
      phone: formValue.phone,
      password: formValue.password,
      confirmPassword: formValue.confirmPassword
    }).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        // Navigate to dedicated OTP verification route
        this.router.navigate(['/auth/verify-email'], {
          queryParams: { email: res.rawEmail || formValue.email }
        });
      },
      error: (err) => {
        this.isLoading.set(false);
        const msg = err.error?.message || 'Registration failed. Please check your details.';
        this.errorMessage.set(msg);
      }
    });
  }
}
