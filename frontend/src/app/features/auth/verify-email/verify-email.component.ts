import { Component, inject, signal, computed, OnInit, OnDestroy, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="verify-page">
      <div class="verify-card">
        <!-- SUCCESS STATE -->
        <div *ngIf="isVerified()" class="success-screen text-center">
          <div class="success-icon-wrapper">
            <img
              src="/assets/logo/gujarat-tourism-logo.png"
              alt="Gujarat Tourism Logo"
              class="peacock-badge"
            />
            <div class="check-circle">✓</div>
          </div>
          <span class="editorial-subtitle text-gold">Identity Confirmed</span>
          <h2 class="verify-title text-navy">Email Verified Successfully!</h2>
          <p class="verify-desc">
            Your Gujarat Tourism account is ready. You now have full access to official tour bookings, heritage packages, and personalized itineraries.
          </p>

          <div class="success-actions">
            <button (click)="continueToApp()" class="btn btn-primary btn-block btn-lg">
              Continue to Account Dashboard →
            </button>
            <a routerLink="/auth/login" class="btn btn-outline btn-block" style="margin-top: 0.75rem;">
              Go to Sign In
            </a>
          </div>
        </div>

        <!-- VERIFICATION INPUT FORM -->
        <div *ngIf="!isVerified()">
          <div class="verify-header text-center">
            <img
              src="/assets/logo/gujarat-tourism-logo.png"
              alt="Gujarat Tourism Logo"
              class="verify-logo"
            />
            <span class="editorial-subtitle text-gold">Security Verification</span>
            <h2 class="verify-title">Verify Your Email Address</h2>
            <p class="verify-desc">
              We have dispatched a confidential 6-digit verification code to
              <strong class="masked-email">{{ maskedEmail() || 'your email' }}</strong>.
            </p>
          </div>

          <!-- Alert Notices -->
          <div *ngIf="errorMessage()" class="alert alert-danger" role="alert">
            <span class="alert-icon">⚠️</span>
            <span>{{ errorMessage() }}</span>
          </div>

          <div *ngIf="infoMessage()" class="alert alert-info" role="alert">
            <span class="alert-icon">ℹ️</span>
            <span>{{ infoMessage() }}</span>
          </div>

          <div *ngIf="isTimerExpired()" class="alert alert-warning" role="alert">
            <span class="alert-icon">⏱️</span>
            <span>Verification code has expired. Please click below to resend a new code.</span>
          </div>

          <!-- 6-Digit OTP Box Grid -->
          <div class="otp-inputs-container" (paste)="onPaste($event)">
            <input
              #otpInput
              *ngFor="let digit of digits; let i = index"
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              maxlength="1"
              class="otp-digit-box"
              [class.has-value]="digits[i]"
              [class.is-invalid]="errorMessage()"
              [disabled]="isLoading() || isTimerExpired() || isLocked()"
              [value]="digits[i]"
              (input)="onDigitInput($event, i)"
              (keydown)="onKeyDown($event, i)"
              (focus)="onFocus($event)"
              autocomplete="off"
              aria-label="Digit {{ i + 1 }} of verification code"
            />
          </div>

          <!-- Countdown Validity Timer -->
          <div class="timer-section text-center">
            <div class="timer-badge" [class.timer-urgent]="remainingSeconds() < 60 && !isTimerExpired()">
              <span class="timer-icon">⏳</span>
              <span class="timer-text">
                Code expires in: <strong>{{ formattedTime() }}</strong>
              </span>
            </div>
            <div *ngIf="remainingAttempts() !== null && remainingAttempts()! < 5 && !isLocked()" class="attempts-text text-danger">
              Attempts remaining: {{ remainingAttempts() }}
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="action-buttons">
            <button
              type="button"
              (click)="onVerify()"
              [disabled]="!isOtpComplete() || isLoading() || isTimerExpired() || isLocked()"
              class="btn btn-primary btn-block btn-lg"
            >
              <span *ngIf="!isLoading()">Verify Code & Activate Account →</span>
              <span *ngIf="isLoading()">
                <span class="spinner-border spinner-border-sm" role="status"></span>
                Verifying Code...
              </span>
            </button>

            <!-- Resend Code Button with Cooldown -->
            <div class="resend-wrapper text-center">
              <button
                type="button"
                (click)="onResend()"
                [disabled]="isResendCooldown() || isResending()"
                class="btn-resend-link"
              >
                <span *ngIf="isResending()">Sending New Code...</span>
                <span *ngIf="!isResending() && isResendCooldown()">
                  Resend code in {{ resendCountdown() }}s
                </span>
                <span *ngIf="!isResending() && !isResendCooldown()">
                  Didn't receive the code? <strong>Resend OTP</strong>
                </span>
              </button>
            </div>
          </div>

          <!-- Navigation Links -->
          <div class="verify-footer text-center">
            <p>
              Entered the wrong email?
              <a (click)="onChangeEmail()" class="change-link">Change email or register again</a>
            </p>
            <p style="margin-top: 0.5rem;">
              Already verified? <a routerLink="/auth/login" class="signin-link">Sign In</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .verify-page {
        min-height: 85vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 4rem 1.5rem;
        background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-dark) 100%);
      }
      .verify-card {
        background: var(--color-white);
        border-radius: var(--radius-xl);
        padding: 3.25rem 2.5rem;
        max-width: 490px;
        width: 100%;
        box-shadow: var(--shadow-luxury);
        border: 1px solid rgba(212, 175, 55, 0.3);
      }
      .verify-logo {
        width: 68px;
        height: 68px;
        object-fit: contain;
        display: block;
        margin: 0 auto 0.65rem;
      }
      .verify-title {
        font-size: 1.85rem;
        margin: 0.35rem 0;
        color: var(--color-navy);
      }
      .verify-desc {
        font-size: 0.925rem;
        color: var(--color-gray-600);
        margin-bottom: 1.75rem;
        line-height: 1.55;
      }
      .masked-email {
        color: var(--color-navy);
        background: #fdf5e8;
        padding: 0.15rem 0.45rem;
        border-radius: var(--radius-sm);
        border: 1px solid rgba(212, 175, 55, 0.4);
        font-family: monospace;
        font-size: 0.95rem;
      }
      /* 6-box OTP container */
      .otp-inputs-container {
        display: flex;
        justify-content: space-between;
        gap: 0.5rem;
        margin: 1.75rem 0 1.25rem;
      }
      .otp-digit-box {
        width: 100%;
        max-width: 58px;
        height: 64px;
        text-align: center;
        font-size: 1.85rem;
        font-weight: 700;
        font-family: 'Courier New', Courier, monospace;
        color: var(--color-navy);
        background: #fdfaf3;
        border: 2px solid #e2d7be;
        border-radius: var(--radius-md);
        outline: none;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .otp-digit-box:focus {
        border-color: var(--color-navy);
        background: #ffffff;
        box-shadow: 0 0 0 3px rgba(13, 30, 58, 0.15);
        transform: translateY(-2px);
      }
      .otp-digit-box.has-value {
        border-color: var(--color-gold);
        background: #ffffff;
      }
      .otp-digit-box:disabled {
        opacity: 0.5;
        background: #f1f5f9;
        cursor: not-allowed;
      }
      .timer-section {
        margin-bottom: 1.5rem;
      }
      .timer-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        padding: 0.4rem 0.85rem;
        border-radius: var(--radius-full, 9999px);
        font-size: 0.825rem;
        color: var(--color-gray-600);
      }
      .timer-urgent {
        background: #fff5f5;
        border-color: #feb2b2;
        color: #c53030;
      }
      .attempts-text {
        font-size: 0.8rem;
        margin-top: 0.4rem;
        font-weight: 600;
      }
      .btn-block {
        width: 100%;
      }
      .resend-wrapper {
        margin-top: 1.25rem;
      }
      .btn-resend-link {
        background: none;
        border: none;
        font-size: 0.875rem;
        color: var(--color-navy);
        cursor: pointer;
        padding: 0.25rem;
        transition: color 0.2s ease;
      }
      .btn-resend-link:hover:not(:disabled) {
        color: var(--color-gold);
        text-decoration: underline;
      }
      .btn-resend-link:disabled {
        color: var(--color-gray-500);
        cursor: not-allowed;
      }
      .alert {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        border-radius: var(--radius-md);
        font-size: 0.85rem;
        margin-bottom: 1.25rem;
        line-height: 1.4;
      }
      .alert-danger {
        background: #fff5f5;
        border: 1px solid #feb2b2;
        color: #c53030;
      }
      .alert-warning {
        background: #fffaf0;
        border: 1px solid #feebc8;
        color: #c05621;
      }
      .alert-info {
        background: #ebf8ff;
        border: 1px solid #bee3f8;
        color: #2b6cb0;
      }
      .verify-footer {
        margin-top: 2rem;
        padding-top: 1.5rem;
        border-top: 1px solid #edf2f7;
        font-size: 0.875rem;
        color: var(--color-gray-600);
      }
      .change-link {
        color: var(--color-navy);
        font-weight: 600;
        cursor: pointer;
        text-decoration: underline;
      }
      .change-link:hover {
        color: var(--color-gold);
      }
      .signin-link {
        color: var(--color-navy);
        font-weight: 700;
      }
      /* SUCCESS SCREEN STYLING */
      .success-icon-wrapper {
        position: relative;
        display: inline-block;
        margin-bottom: 1rem;
      }
      .peacock-badge {
        width: 76px;
        height: 76px;
        object-fit: contain;
        display: block;
      }
      .check-circle {
        position: absolute;
        bottom: 0;
        right: -8px;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: #38a169;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 900;
        font-size: 1.1rem;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
      }
      .btn-outline {
        background: transparent;
        border: 1px solid var(--color-navy);
        color: var(--color-navy);
        font-weight: 600;
        padding: 0.65rem 1.25rem;
        border-radius: var(--radius-md);
        text-decoration: none;
        display: inline-block;
        text-align: center;
        transition: all 0.2s ease;
      }
      .btn-outline:hover {
        background: #f8fafc;
        border-color: var(--color-gold);
      }
    `
  ]
})
export class VerifyEmailComponent implements OnInit, OnDestroy {
  @ViewChildren('otpInput') otpInputRefs!: QueryList<ElementRef<HTMLInputElement>>;

  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = signal<string>('');
  maskedEmail = signal<string>('');
  digits: string[] = ['', '', '', '', '', ''];

  isLoading = signal<boolean>(false);
  isResending = signal<boolean>(false);
  isVerified = signal<boolean>(false);
  isLocked = signal<boolean>(false);

  remainingSeconds = signal<number>(300); // 5 minutes default
  resendCountdown = signal<number>(60);
  isResendCooldown = signal<boolean>(true);
  remainingAttempts = signal<number | null>(null);

  errorMessage = signal<string>('');
  infoMessage = signal<string>('');

  private timerInterval: any = null;
  private resendInterval: any = null;

  ngOnInit(): void {
    // 1. Determine target email from route query params or AuthService session storage
    const queryEmail = this.route.snapshot.queryParams['email'];
    const activeEmail = queryEmail || this.authService.pendingEmail() || this.authService.getStoredPendingEmail();

    if (!activeEmail) {
      // If no pending email is known, redirect back to registration
      this.router.navigate(['/auth/register']);
      return;
    }

    this.email.set(activeEmail);
    const masked = this.authService.pendingMaskedEmail() || this.maskEmailLocal(activeEmail);
    this.maskedEmail.set(masked);

    // 2. Start expiration countdown timer
    this.startExpirationTimer(300);

    // 3. Start resend cooldown timer (60s)
    this.startResendCooldown(60);

    // 4. Optionally check live backend verification status
    this.authService.getVerificationStatus(activeEmail).subscribe({
      next: (status) => {
        if (status.hasPending) {
          if (status.remainingSeconds !== undefined) {
            this.startExpirationTimer(status.remainingSeconds);
          }
          if (status.resendCooldownSeconds !== undefined && status.resendCooldownSeconds > 0) {
            this.startResendCooldown(status.resendCooldownSeconds);
          } else {
            this.isResendCooldown.set(false);
          }
          if (status.maskedEmail) {
            this.maskedEmail.set(status.maskedEmail);
          }
        }
      },
      error: () => {
        // Fallback gracefully to default timers
      }
    });

    // Auto-focus first input after view initialization
    setTimeout(() => this.focusBox(0), 150);
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }

  private clearTimers(): void {
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.resendInterval) clearInterval(this.resendInterval);
  }

  private startExpirationTimer(seconds: number): void {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.remainingSeconds.set(Math.max(0, seconds));

    this.timerInterval = setInterval(() => {
      const current = this.remainingSeconds();
      if (current <= 1) {
        this.remainingSeconds.set(0);
        clearInterval(this.timerInterval);
      } else {
        this.remainingSeconds.set(current - 1);
      }
    }, 1000);
  }

  private startResendCooldown(seconds: number): void {
    if (this.resendInterval) clearInterval(this.resendInterval);
    this.resendCountdown.set(Math.max(0, seconds));
    this.isResendCooldown.set(seconds > 0);

    if (seconds <= 0) return;

    this.resendInterval = setInterval(() => {
      const current = this.resendCountdown();
      if (current <= 1) {
        this.resendCountdown.set(0);
        this.isResendCooldown.set(false);
        clearInterval(this.resendInterval);
      } else {
        this.resendCountdown.set(current - 1);
      }
    }, 1000);
  }

  isTimerExpired = computed(() => this.remainingSeconds() <= 0);

  formattedTime(): string {
    const s = this.remainingSeconds();
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  isOtpComplete(): boolean {
    return this.digits.every((d) => d && /^\d$/.test(d));
  }

  getCombinedOtp(): string {
    return this.digits.join('');
  }

  updateNativeInput(index: number, val: string): void {
    const inputs = this.otpInputRefs?.toArray();
    if (inputs && inputs[index]) {
      inputs[index].nativeElement.value = val;
    }
  }

  onKeyDown(event: KeyboardEvent, index: number): void {
    // 1. Numeric digit 0-9
    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault(); // Stop default typing into current box and propagation to next box
      this.digits[index] = event.key;
      this.updateNativeInput(index, event.key);
      this.errorMessage.set('');

      if (index < 5) {
        this.focusBox(index + 1);
      }

      if (this.isOtpComplete()) {
        this.onVerify();
      }
      return;
    }

    // 2. Backspace
    if (event.key === 'Backspace') {
      event.preventDefault();
      this.errorMessage.set('');
      if (this.digits[index]) {
        this.digits[index] = '';
        this.updateNativeInput(index, '');
      } else if (index > 0) {
        this.digits[index - 1] = '';
        this.updateNativeInput(index - 1, '');
        this.focusBox(index - 1);
      }
      return;
    }

    // 3. Delete
    if (event.key === 'Delete') {
      event.preventDefault();
      this.digits[index] = '';
      this.updateNativeInput(index, '');
      return;
    }

    // 4. Arrow navigation
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (index > 0) this.focusBox(index - 1);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (index < 5) this.focusBox(index + 1);
      return;
    }

    // 5. Allow standard navigation keys: Tab, Enter, Escape
    if (['Tab', 'Enter', 'Escape'].includes(event.key)) {
      return;
    }

    // 6. Block any letters, symbols, punctuation (allow Ctrl/Cmd combos like Ctrl+V, Ctrl+A)
    if (!event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
    }
  }

  onDigitInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    this.errorMessage.set('');

    // For mobile virtual keyboards or input methods where keydown wasn't intercepted
    if (value && value.length > 0) {
      const lastDigit = value.replace(/\D/g, '').slice(-1);
      if (lastDigit) {
        this.digits[index] = lastDigit;
        input.value = lastDigit;
        if (index < 5) {
          this.focusBox(index + 1);
        }
        if (this.isOtpComplete()) {
          this.onVerify();
        }
      } else {
        this.digits[index] = '';
        input.value = '';
      }
    } else {
      this.digits[index] = '';
    }
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text') || '';
    const numeric = pastedData.replace(/\D/g, '').slice(0, 6);

    if (numeric.length === 0) return;

    for (let i = 0; i < 6; i++) {
      this.digits[i] = numeric[i] || '';
    }

    // Update native input element values
    setTimeout(() => {
      const inputs = this.otpInputRefs?.toArray();
      if (inputs) {
        inputs.forEach((inputRef, i) => {
          inputRef.nativeElement.value = this.digits[i] || '';
        });
        const targetIndex = Math.min(numeric.length, 5);
        this.focusBox(targetIndex);
      }

      if (this.isOtpComplete()) {
        this.onVerify();
      }
    }, 0);
  }

  onFocus(event: FocusEvent): void {
    const input = event.target as HTMLInputElement;
    input.select();
  }

  private focusBox(index: number): void {
    setTimeout(() => {
      const inputs = this.otpInputRefs?.toArray();
      if (inputs && inputs[index]) {
        inputs[index].nativeElement.focus();
        inputs[index].nativeElement.select();
      }
    }, 15);
  }

  onVerify(): void {
    if (!this.isOtpComplete() || this.isLoading() || this.isTimerExpired() || this.isLocked()) {
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.infoMessage.set('');

    const otpCode = this.getCombinedOtp();

    this.authService
      .verifyEmail({
        email: this.email(),
        otp: otpCode
      })
      .subscribe({
        next: () => {
          this.isLoading.set(false);
          this.isVerified.set(true);
          this.clearTimers();
        },
        error: (err) => {
          this.isLoading.set(false);
          const errData = err.error || {};
          const msg = errData.message || 'Invalid or expired verification code.';
          this.errorMessage.set(msg);

          if (errData.remainingAttempts !== undefined) {
            this.remainingAttempts.set(errData.remainingAttempts);
            if (errData.remainingAttempts === 0) {
              this.isLocked.set(true);
            }
          }

          if (errData.code === 'MAX_ATTEMPTS_EXCEEDED') {
            this.isLocked.set(true);
          }

          // Clear inputs and refocus first box
          this.digits = ['', '', '', '', '', ''];
          const inputs = this.otpInputRefs?.toArray();
          if (inputs) {
            inputs.forEach((ref) => (ref.nativeElement.value = ''));
            setTimeout(() => this.focusBox(0), 100);
          }
        }
      });
  }

  onResend(): void {
    if (this.isResendCooldown() || this.isResending()) return;

    this.isResending.set(true);
    this.errorMessage.set('');
    this.infoMessage.set('');

    this.authService.resendOtp(this.email()).subscribe({
      next: (res) => {
        this.isResending.set(false);
        this.isLocked.set(false);
        this.remainingAttempts.set(null);
        this.digits = ['', '', '', '', '', ''];

        const inputs = this.otpInputRefs?.toArray();
        if (inputs) {
          inputs.forEach((ref) => (ref.nativeElement.value = ''));
          this.focusBox(0);
        }

        this.infoMessage.set('A new verification code has been dispatched to your email.');
        this.startExpirationTimer((res.expiresInMinutes || 5) * 60);
        this.startResendCooldown(60);
      },
      error: (err) => {
        this.isResending.set(false);
        const errData = err.error || {};
        const msg = errData.message || 'Failed to resend verification code.';
        this.errorMessage.set(msg);

        if (errData.retryAfterSeconds) {
          this.startResendCooldown(errData.retryAfterSeconds);
        }
      }
    });
  }

  continueToApp(): void {
    const user = this.authService.currentUser();
    if (user?.role === 'admin') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/my-bookings']);
    }
  }

  onChangeEmail(): void {
    this.authService.clearPendingRegistration();
    this.router.navigate(['/auth/register']);
  }

  private maskEmailLocal(email: string): string {
    if (!email || !email.includes('@')) return email;
    const [local, domain] = email.split('@');
    if (local.length <= 2) return `${local[0]}***@${domain}`;
    return `${local.slice(0, 2)}${'*'.repeat(Math.min(local.length - 3, 5))}${local.slice(-1)}@${domain}`;
  }
}
