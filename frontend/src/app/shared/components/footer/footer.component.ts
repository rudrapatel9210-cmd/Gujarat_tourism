import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <footer class="site-footer">
      <!-- Newsletter Band -->
      <div class="newsletter-band">
        <div class="container newsletter-content">
          <div class="newsletter-text">
            <span class="badge badge-gold">Official Travel Newsletter</span>
            <h3>Receive Gujarat Travel Chronicles & Seasonal Offers</h3>
            <p>Curated itineraries, Rann Utsav tent bookings, and Navratri festival passes delivered directly to your inbox.</p>
          </div>
          <form class="newsletter-form" (ngSubmit)="onSubscribe()">
            <input 
              type="email" 
              name="newsletterEmail" 
              [(ngModel)]="email" 
              placeholder="Enter your email address" 
              required
              class="newsletter-input"
            />
            <button type="submit" class="btn btn-primary">
              {{ subscribed ? 'Subscribed! ✓' : 'Subscribe' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Main Footer Links -->
      <div class="container main-footer-content">
        <div class="footer-col brand-col">
          <div class="footer-brand">
            <div class="footer-emblem">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
              </svg>
            </div>
            <div>
              <h4>GUJARAT TOURISM</h4>
              <span class="tagline">Khushboo Gujarat Ki</span>
            </div>
          </div>
          <p class="brand-mission">
            Experience the vibrant state of legends, royal wildlife, ancient stepwells, and endless salt horizons. Official portal for verified government-curated tours and permits.
          </p>
          <div class="emergency-box">
            <span class="emergency-label">24x7 Official Tourist Assistance:</span>
            <strong class="emergency-number">1800 200 5080 (Toll Free)</strong>
          </div>
        </div>

        <div class="footer-col">
          <h5>Prime Destinations</h5>
          <ul class="footer-links">
            <li><a routerLink="/destinations/statue-of-unity">Statue of Unity</a></li>
            <li><a routerLink="/destinations/kutch-desert-wildlife-sanctuary">Great Rann of Kutch</a></li>
            <li><a routerLink="/destinations/gir-national-park">Gir National Park</a></li>
            <li><a routerLink="/destinations/somnath-temple">Somnath Jyotirlinga</a></li>
            <li><a routerLink="/destinations/dwarkadhish-temple">Holy Dwarkadhish</a></li>
            <li><a routerLink="/destinations/rani-ki-vav">UNESCO Rani ki Vav</a></li>
            <li><a routerLink="/destinations/dholavira-harappan-city">Harappan Dholavira</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Explore By Category</h5>
          <ul class="footer-links">
            <li><a routerLink="/destinations" [queryParams]="{category: 'UNESCO World Heritage'}">UNESCO World Heritage</a></li>
            <li><a routerLink="/destinations" [queryParams]="{category: 'Sanctuaries'}">Flora & Fauna / Gir</a></li>
            <li><a routerLink="/destinations" [queryParams]="{category: 'Religious Sites'}">Sacred Pilgrimages</a></li>
            <li><a routerLink="/destinations" [queryParams]="{category: 'Beaches'}">Pristine Beaches & Coast</a></li>
            <li><a routerLink="/destinations" [queryParams]="{category: 'Indus Valley Civilization'}">Harappan Civilizations</a></li>
            <li><a routerLink="/cuisine">Authentic Gujarati Cuisine</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Official Contact</h5>
          <address class="footer-address">
            <p class="company-name">Tourism Corporation of Gujarat Ltd.</p>
            <p>Udyog Bhavan, Block No. 16/17, 4th Floor, Sector 11,</p>
            <p>Gandhinagar - 382017, Gujarat, India</p>
            <p class="contact-line">Helpline: +91 79 23977200</p>
            <p class="contact-line">Email: info&#64;gujarattourism.gov.in</p>
          </address>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <div class="container bottom-content">
          <p>© 2026 Gujarat Tourism Corporation Ltd. All Rights Reserved.</p>
          <div class="bottom-links">
            <a routerLink="/about">About Us</a>
            <span>•</span>
            <a routerLink="/contact">Enquiry & Feedback</a>
            <span>•</span>
            <a routerLink="/packages">Booking Terms</a>
            <span>•</span>
            <a routerLink="/admin/dashboard" class="footer-admin-link">🔐 Admin Portal</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      background: var(--color-dark);
      color: rgba(255, 255, 255, 0.75);
      padding-top: 3rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    .newsletter-band {
      background: #1E293B;
      border-radius: var(--radius-lg);
      padding: 2.25rem 0;
      margin: 0 auto 3.5rem;
      border: 1px solid rgba(255, 255, 255, 0.08);
      max-width: 1240px;
    }
    .newsletter-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .newsletter-text h3 {
      color: #FFFFFF;
      margin: 0.5rem 0 0.25rem;
      font-size: 1.45rem;
    }
    .newsletter-text p {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.95rem;
    }
    .newsletter-form {
      display: flex;
      gap: 0.5rem;
      flex: 1;
      max-width: 460px;
    }
    .newsletter-input {
      flex: 1;
      padding: 0.75rem 1.25rem;
      border-radius: var(--radius-full);
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(255, 255, 255, 0.08);
      color: #FFFFFF;
      outline: none;
      font-size: 0.9rem;
      transition: all var(--transition-fast);
    }
    .newsletter-input:focus {
      border-color: var(--color-primary);
      background: rgba(255, 255, 255, 0.15);
    }

    .main-footer-content {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
      gap: 2.5rem;
      padding-bottom: 3.5rem;
    }

    .footer-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }
    .footer-emblem {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: var(--color-primary);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .footer-brand h4 {
      color: #FFFFFF;
      font-size: 1.15rem;
      margin: 0;
      letter-spacing: 0.04em;
    }
    .tagline {
      font-size: 0.75rem;
      color: var(--color-primary);
      font-weight: 600;
    }
    .brand-mission {
      font-size: 0.9rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 1.5rem;
    }
    .emergency-box {
      background: rgba(255, 255, 255, 0.05);
      border-left: 3px solid var(--color-primary);
      padding: 0.75rem 1rem;
      border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    }
    .emergency-label {
      display: block;
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.6);
    }
    .emergency-number {
      font-size: 1.05rem;
      color: #FFFFFF;
      letter-spacing: 0.05em;
    }

    .footer-col h5 {
      color: #FFFFFF;
      font-size: 1.05rem;
      margin-bottom: 1.25rem;
      font-family: var(--font-sans);
      font-weight: 700;
    }
    .footer-links {
      list-style: none;
    }
    .footer-links li {
      margin-bottom: 0.65rem;
    }
    .footer-links a {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.9rem;
      transition: color var(--transition-fast);
    }
    .footer-links a:hover {
      color: var(--color-primary);
      padding-left: 4px;
    }

    .footer-address {
      font-style: normal;
      font-size: 0.9rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.7);
    }
    .company-name {
      color: #FFFFFF;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }
    .contact-line {
      margin-top: 0.5rem;
      color: rgba(255, 255, 255, 0.85);
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding: 1.5rem 0;
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.5);
    }
    .bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .bottom-links {
      display: flex;
      gap: 0.75rem;
      align-items: center;
    }
    .bottom-links a:hover {
      color: #FFFFFF;
    }
    .footer-admin-link {
      color: var(--color-gold) !important;
      font-weight: 600;
      opacity: 0.9;
    }
    .footer-admin-link:hover {
      opacity: 1;
      text-decoration: underline;
    }

    @media (max-width: 1024px) {
      .main-footer-content {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 640px) {
      .main-footer-content {
        grid-template-columns: 1fr;
      }
      .newsletter-content {
        flex-direction: column;
        align-items: stretch;
      }
    }
  `]
})
export class FooterComponent {
  email = '';
  subscribed = false;

  onSubscribe() {
    if (this.email) {
      this.subscribed = true;
      setTimeout(() => {
        this.subscribed = false;
        this.email = '';
      }, 4000);
    }
  }
}
