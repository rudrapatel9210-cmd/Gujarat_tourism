import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EnquiryService } from '../../core/services/enquiry.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <section class="contact-hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content text-center">
        <span class="editorial-subtitle text-gold">Official Tourism Concierge</span>
        <h1 class="page-title">Connect with Gujarat Tourism</h1>
        <p class="page-lead">
          Reach our government tourist officers for custom itinerary planning, permit assistance, school excursions, or general inquiries.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <!-- Contact Form Card -->
        <div class="contact-form-card">
          <span class="badge badge-gold" style="margin-bottom: 0.75rem;">Official Enquiry Desk</span>
          <h3>Send Us a Message</h3>
          <p class="form-intro">Fill out the details below. Our official team will review your enquiry and respond within 24 working hours.</p>

          <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="form-body">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input 
                  type="text" 
                  formControlName="name" 
                  class="form-control" 
                  placeholder="e.g. Ramesh Patel"
                />
                <div class="form-error" *ngIf="submitted() && f['name'].errors">
                  <span *ngIf="f['name'].errors['required']">Full name is required.</span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Email Address *</label>
                <input 
                  type="email" 
                  formControlName="email" 
                  class="form-control" 
                  placeholder="name@example.com"
                />
                <div class="form-error" *ngIf="submitted() && f['email'].errors">
                  <span *ngIf="f['email'].errors['required']">Email is required.</span>
                  <span *ngIf="f['email'].errors['email']">Please enter a valid email address.</span>
                </div>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Phone Number *</label>
                <input 
                  type="tel" 
                  formControlName="phone" 
                  class="form-control" 
                  placeholder="+91 98765 43210"
                />
                <div class="form-error" *ngIf="submitted() && f['phone'].errors">
                  <span *ngIf="f['phone'].errors['required']">Contact phone number is required.</span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Subject *</label>
                <input 
                  type="text" 
                  formControlName="subject" 
                  class="form-control" 
                  placeholder="e.g. Rann Utsav family booking inquiry"
                />
                <div class="form-error" *ngIf="submitted() && f['subject'].errors">
                  <span *ngIf="f['subject'].errors['required']">Subject is required.</span>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Message Details * (Minimum 10 characters)</label>
              <textarea 
                rows="5" 
                formControlName="message" 
                class="form-control" 
                placeholder="Please describe your requirements, dates, group size, or questions..."
              ></textarea>
              <div class="form-error" *ngIf="submitted() && f['message'].errors">
                <span *ngIf="f['message'].errors['required']">Please write your message.</span>
                <span *ngIf="f['message'].errors['minlength']">Message must be at least 10 characters long.</span>
              </div>
            </div>

            <button type="submit" [disabled]="isSubmitting()" class="btn btn-primary btn-lg">
              <span *ngIf="!isSubmitting()">Send Official Message →</span>
              <span *ngIf="isSubmitting()">Dispatching to Desk...</span>
            </button>
          </form>
        </div>

        <!-- Official Office Info Sidebar -->
        <div class="contact-info-sidebar">
          <div class="sidebar-card info-card">
            <h4>Headquarters</h4>
            <p><strong>Tourism Corporation of Gujarat Ltd.</strong></p>
            <p>Udyog Bhavan, Block No. 16/17, 4th Floor, Sector 11,</p>
            <p>Gandhinagar - 382017, Gujarat, India</p>

            <hr class="card-divider" />

            <div class="info-block">
              <span class="info-icon">📞</span>
              <div>
                <strong>Central Switchboard:</strong>
                <p>+91 79 23977200</p>
              </div>
            </div>

            <div class="info-block">
              <span class="info-icon">🚨</span>
              <div>
                <strong>Toll-Free Tourist Helpline:</strong>
                <p class="highlight-contact">1800 200 5080</p>
                <small>24 Hours / 7 Days</small>
              </div>
            </div>

            <div class="info-block">
              <span class="info-icon">✉️</span>
              <div>
                <strong>Email Support:</strong>
                <p>info&#64;gujarattourism.gov.in</p>
              </div>
            </div>
          </div>

          <!-- Regional Tourist Offices -->
          <div class="sidebar-card regional-offices-card">
            <h5>Major Tourist Information Centers</h5>
            <ul class="offices-list">
              <li>
                <strong>Ahmedabad:</strong> HK House, Ashram Road (Opp. Bata)
              </li>
              <li>
                <strong>Vadodara:</strong> Narmada Bhavan, C-Block, Indira Avenue
              </li>
              <li>
                <strong>Surat:</strong> Jilla Seva Sadan, Athwalines
              </li>
              <li>
                <strong>Rajkot:</strong> Multi Storey Building, Race Course Road
              </li>
              <li>
                <strong>Bhuj:</strong> Tourist Bungalow, Near Collector Office
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-hero {
      position: relative;
      padding: 5rem 0 4rem;
      background: url('/assets/destinations/historic-city-of-ahmedabad.jpg') center/cover no-repeat;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(7, 11, 25, 0.75) 0%, rgba(7, 11, 25, 0.92) 100%);
    }
    .hero-content { position: relative; z-index: 2; }
    .page-title {
      font-family: var(--font-cinzel);
      font-size: 3rem;
      color: var(--color-white);
      margin-bottom: 0.75rem;
    }
    .page-lead {
      color: rgba(255, 255, 255, 0.85);
      font-size: 1.15rem;
      max-width: 680px;
      margin: 0 auto;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1.8fr 1.2fr;
      gap: 3.5rem;
      align-items: start;
    }
    .contact-form-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2.5rem;
      box-shadow: var(--shadow-luxury);
      border: 1px solid var(--color-gray-200);
    }
    .contact-form-card h3 {
      font-size: 1.85rem;
      margin-bottom: 0.5rem;
    }
    .form-intro {
      color: var(--color-gray-600);
      font-size: 0.95rem;
      margin-bottom: 2rem;
      line-height: 1.6;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
    }

    .contact-info-sidebar {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .sidebar-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--color-gray-200);
    }
    .sidebar-card h4 { font-size: 1.3rem; margin-bottom: 0.75rem; color: var(--color-navy); }
    .sidebar-card h5 { font-size: 1.1rem; margin-bottom: 1rem; color: var(--color-navy); font-family: var(--font-cinzel); }
    .card-divider { border: 0; border-top: 1px solid var(--color-gray-200); margin: 1.25rem 0; }
    
    .info-block {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.25rem;
      align-items: flex-start;
    }
    .info-icon { font-size: 1.5rem; }
    .highlight-contact { font-size: 1.35rem; font-weight: 800; color: var(--color-saffron); margin: 2px 0; }
    
    .offices-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      font-size: 0.88rem;
    }
    .offices-list strong { color: var(--color-navy); }

    @media (max-width: 900px) {
      .contact-grid { grid-template-columns: 1fr; }
      .form-row { grid-template-columns: 1fr; }
      .page-title { font-size: 2.25rem; }
    }
  `]
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private enquiryService = inject(EnquiryService);
  private toast = inject(ToastService);

  contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  submitted = signal<boolean>(false);
  isSubmitting = signal<boolean>(false);

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted.set(true);

    if (this.contactForm.invalid) {
      this.toast.error('Please fill in all required fields accurately.');
      return;
    }

    this.isSubmitting.set(true);

    this.enquiryService.submitEnquiry(this.contactForm.value).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.toast.success(res.message, 'Enquiry Submitted');
          this.contactForm.reset();
          this.submitted.set(false);
        }
      },
      error: (err) => {
        this.isSubmitting.set(false);
        const msg = err.error?.message || 'Failed to submit enquiry. Please try again.';
        this.toast.error(msg);
      }
    });
  }
}
