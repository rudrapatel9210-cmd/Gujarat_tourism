import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  inject,
  signal,
  Input,
  Output,
  EventEmitter,
  NgZone
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../core/services/auth.service';

declare const google: any;

@Component({
  selector: 'app-google-sign-in',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="google-auth-wrapper">
      <div class="divider">
        <span class="divider-line"></span>
        <span class="divider-text">OR CONTINUE WITH</span>
        <span class="divider-line"></span>
      </div>

      <!-- Google Button Target -->
      <div *ngIf="isConfigured(); else unconfiguredNotice" class="google-btn-container">
        <div #googleBtn class="google-btn-render"></div>
        <div *ngIf="isLoading()" class="google-loading-overlay">
          <span class="spinner-border spinner-border-sm" role="status"></span>
          <span>Signing in with Google...</span>
        </div>
      </div>

      <!-- Config Notice (shown if Client ID is missing) -->
      <ng-template #unconfiguredNotice>
        <div class="unconfigured-box">
          <div class="google-icon-svg">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
          </div>
          <span class="unconfigured-text">
            Google Sign-In ready (Requires Client ID configuration)
          </span>
        </div>
      </ng-template>

      <div *ngIf="errorMessage()" class="google-error-alert" role="alert">
        {{ errorMessage() }}
      </div>
    </div>
  `,
  styles: [
    `
      .google-auth-wrapper {
        margin: 1.5rem 0 0.5rem;
        width: 100%;
      }
      .divider {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-bottom: 1.25rem;
      }
      .divider-line {
        flex: 1;
        height: 1px;
        background: #e2e8f0;
      }
      .divider-text {
        font-size: 0.725rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: var(--color-gray-500, #a0aec0);
        white-space: nowrap;
      }
      .google-btn-container {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 44px;
      }
      .google-btn-render {
        display: flex;
        justify-content: center;
        width: 100%;
      }
      .google-loading-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        font-size: 0.85rem;
        color: var(--color-navy, #0d1e3a);
        font-weight: 600;
        border-radius: var(--radius-md, 8px);
      }
      .unconfigured-box {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
        padding: 0.65rem 1rem;
        background: #f8fafc;
        border: 1px dashed #cbd5e1;
        border-radius: var(--radius-md, 8px);
        font-size: 0.8rem;
        color: var(--color-gray-600, #475569);
      }
      .google-icon-svg {
        display: flex;
        align-items: center;
      }
      .google-error-alert {
        margin-top: 0.75rem;
        padding: 0.5rem 0.75rem;
        background: #fff5f5;
        border: 1px solid #feb2b2;
        border-radius: var(--radius-md, 8px);
        color: #c53030;
        font-size: 0.8rem;
        text-align: center;
      }
    `
  ]
})
export class GoogleSignInComponent implements AfterViewInit {
  @ViewChild('googleBtn') googleBtnRef?: ElementRef<HTMLDivElement>;
  @Input() buttonText: 'signin_with' | 'signup_with' | 'continue_with' = 'continue_with';
  @Output() loginSuccess = new EventEmitter<any>();
  @Output() loginError = new EventEmitter<string>();

  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private ngZone = inject(NgZone);

  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');

  isConfigured = signal<boolean>(
    Boolean(environment.googleClientId && environment.googleClientId.trim().length > 0)
  );

  ngAfterViewInit(): void {
    if (this.isConfigured()) {
      this.initGoogleIdentity();
    }
  }

  private initGoogleIdentity(): void {
    const clientId = environment.googleClientId;
    if (!clientId) return;

    const checkInterval = setInterval(() => {
      if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
        clearInterval(checkInterval);
        this.renderGoogleButton(clientId);
      }
    }, 100);

    // Timeout safety after 5s
    setTimeout(() => clearInterval(checkInterval), 5000);
  }

  private renderGoogleButton(clientId: string): void {
    try {
      google.accounts.id.initialize({
        client_id: clientId,
        callback: (response: any) => this.handleCredentialResponse(response),
        auto_select: false,
        cancel_on_tap_outside: true
      });

      if (this.googleBtnRef && this.googleBtnRef.nativeElement) {
        google.accounts.id.renderButton(this.googleBtnRef.nativeElement, {
          theme: 'outline',
          size: 'large',
          type: 'standard',
          shape: 'rectangular',
          text: this.buttonText,
          logo_alignment: 'left',
          width: 380
        });
      }
    } catch (err: any) {
      console.warn('Google Identity Services initialization warning:', err);
    }
  }

  private handleCredentialResponse(response: any): void {
    const idToken = response?.credential;
    if (!idToken) {
      this.ngZone.run(() => {
        this.errorMessage.set('Google sign-in was cancelled or no credential was returned.');
      });
      return;
    }

    this.ngZone.run(() => {
      this.isLoading.set(true);
      this.errorMessage.set('');

      this.authService.googleLogin(idToken).subscribe({
        next: (res) => {
          this.isLoading.set(false);
          this.loginSuccess.emit(res);
          const returnUrl =
            this.route.snapshot.queryParams['returnUrl'] ||
            (res.user?.role === 'admin' ? '/admin/dashboard' : '/my-bookings');
          this.router.navigateByUrl(returnUrl);
        },
        error: (err) => {
          this.isLoading.set(false);
          const msg =
            err.error?.message ||
            'Google authentication failed. Please verify Client ID configuration.';
          this.errorMessage.set(msg);
          this.loginError.emit(msg);
        }
      });
    });
  }
}
