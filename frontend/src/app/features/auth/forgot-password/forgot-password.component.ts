import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header text-center">
          <img
            src="/assets/logo/gujarat-tourism-logo.png"
            alt="Gujarat Tourism Logo"
            class="auth-logo"
          />
          <span class="editorial-subtitle text-gold">Security Assistance</span>
          <h2>Password Recovery</h2>
          <p class="auth-desc">Enter the email registered with your Gujarat Tourism account to receive a reset token.</p>
        </div>

        <form (ngSubmit)="onSubmit()" class="auth-form">
          <div class="form-group">
            <label class="form-label">Email Address *</label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email" 
              required 
              class="form-control" 
              placeholder="e.g. yourname@domain.com"
            />
          </div>

          <button type="submit" [disabled]="isSubmitting()" class="btn btn-primary btn-block btn-lg" style="margin-top: 1rem;">
            <span *ngIf="!isSubmitting()">Generate Reset Token →</span>
            <span *ngIf="isSubmitting()">Generating...</span>
          </button>
        </form>

        <div class="token-alert" *ngIf="tokenGenerated()">
          <strong>Reset Token Generated:</strong>
          <code>{{ tokenGenerated() }}</code>
          <p style="margin-top: 0.5rem; font-size: 0.8rem;">(In a live environment with SMTP configured, this token is dispatched via email).</p>
        </div>

        <div class="auth-footer text-center">
          <p><a routerLink="/auth/login" class="back-link">← Return to Sign In</a></p>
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
    .auth-desc { font-size: 0.9rem; color: var(--color-gray-600); margin-bottom: 1.75rem; }
    .btn-block { width: 100%; }
    .auth-footer { margin-top: 2rem; }
    .back-link { color: var(--color-navy); font-weight: 700; font-size: 0.9rem; }
    .token-alert {
      margin-top: 1.5rem;
      padding: 1rem;
      border-radius: var(--radius-md);
      background: var(--color-sandstone-light);
      border: 1px solid var(--color-sandstone);
      font-size: 0.85rem;
      word-break: break-all;
    }
    .token-alert code {
      display: block;
      margin-top: 0.25rem;
      font-weight: bold;
      color: var(--color-navy);
    }
  `]
})
export class ForgotPasswordComponent {
  private authService = inject(AuthService);
  private toast = inject(ToastService);

  email: string = '';
  isSubmitting = signal<boolean>(false);
  tokenGenerated = signal<string | null>(null);

  onSubmit(): void {
    if (!this.email) {
      this.toast.error('Please enter your email address.');
      return;
    }

    this.isSubmitting.set(true);
    this.authService.forgotPassword(this.email).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        this.toast.success(res.message);
        if (res.resetToken) {
          this.tokenGenerated.set(res.resetToken);
        }
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.toast.error(err.error?.message || 'Error processing request.');
      }
    });
  }
}
