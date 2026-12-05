import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { PackageService } from '../../../core/services/package.service';
import { TourPackage } from '../../../core/models/package.model';
import { getCategoryHeroImage } from '../../../core/constants/destination-images';

@Component({
  selector: 'app-package-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="package-detail-page" *ngIf="package() as pkg; else loadingTpl">
      <!-- HERO HEADER -->
      <section class="pkg-hero" [style.background-image]="'url(' + getPackageHero(pkg) + ')'">
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <div class="breadcrumbs">
            <a routerLink="/">Home</a> / 
            <a routerLink="/packages">Tour Packages</a> / 
            <span>{{ pkg.name }}</span>
          </div>

          <div class="hero-top-badges">
            <span class="badge badge-gold">{{ pkg.category }}</span>
            <span class="badge badge-navy">⏱️ {{ pkg.durationText }}</span>
            <span class="badge badge-success" *ngIf="pkg.availability">✓ Confirmed Availability</span>
          </div>

          <h1 class="pkg-title">{{ pkg.name }}</h1>
          <p class="pkg-lead">{{ pkg.description | slice:0:180 }}...</p>
        </div>
      </section>

      <!-- MAIN CONTENT & ITINERARY -->
      <section class="section">
        <div class="container pkg-layout">
          <div class="main-column">
            <!-- ACCOMMODATION TIERS SELECTOR -->
            <div class="detail-card accommodation-section">
              <span class="section-micro-label">Step 1 • Choose Your Hotel Category</span>
              <h3>Select Accommodation Comfort Tier</h3>
              <p class="section-desc">
                All packages include verified accommodations with private bathrooms, air conditioning, and daily breakfast. Choose your preferred hotel class:
              </p>

              <div class="tiers-selector-grid">
                <!-- Budget Tier -->
                <div 
                  class="tier-choice-card" 
                  [class.selected]="selectedTier() === 'budget'"
                  (click)="selectedTier.set('budget')"
                >
                  <div class="tier-radio">
                    <span class="dot" *ngIf="selectedTier() === 'budget'"></span>
                  </div>
                  <div class="tier-info">
                    <span class="tier-name">Comfort Standard</span>
                    <strong class="tier-price">₹{{ pkg.accommodationTiers?.budget?.price?.toLocaleString('en-IN') }}</strong>
                    <span class="tier-sub">per person</span>
                    <p class="tier-hotel-desc">{{ pkg.accommodationTiers?.budget?.hotelType }}</p>
                  </div>
                </div>

                <!-- 3-Star Tier -->
                <div 
                  class="tier-choice-card recommended" 
                  [class.selected]="selectedTier() === 'threeStar'"
                  (click)="selectedTier.set('threeStar')"
                >
                  <span class="recom-badge">Most Popular</span>
                  <div class="tier-radio">
                    <span class="dot" *ngIf="selectedTier() === 'threeStar'"></span>
                  </div>
                  <div class="tier-info">
                    <span class="tier-name">3-Star Premium Deluxe</span>
                    <strong class="tier-price">₹{{ pkg.accommodationTiers?.threeStar?.price?.toLocaleString('en-IN') }}</strong>
                    <span class="tier-sub">per person</span>
                    <p class="tier-hotel-desc">{{ pkg.accommodationTiers?.threeStar?.hotelType }}</p>
                  </div>
                </div>

                <!-- 4-Star Tier -->
                <div 
                  class="tier-choice-card" 
                  [class.selected]="selectedTier() === 'fourStar'"
                  (click)="selectedTier.set('fourStar')"
                >
                  <div class="tier-radio">
                    <span class="dot" *ngIf="selectedTier() === 'fourStar'"></span>
                  </div>
                  <div class="tier-info">
                    <span class="tier-name">4-Star Royal Luxury</span>
                    <strong class="tier-price">₹{{ pkg.accommodationTiers?.fourStar?.price?.toLocaleString('en-IN') }}</strong>
                    <span class="tier-sub">per person</span>
                    <p class="tier-hotel-desc">{{ pkg.accommodationTiers?.fourStar?.hotelType }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- DAY-WISE ITINERARY -->
            <div class="detail-card itinerary-section">
              <span class="section-micro-label">Step 2 • Review Day-by-Day Journey</span>
              <h3>Day-Wise Detailed Itinerary</h3>
              <p class="section-desc">Each day has been designed to optimize travel time, scenic transitions, and leisure.</p>

              <div class="itinerary-timeline">
                <div *ngFor="let day of pkg.itinerary" class="timeline-day-card">
                  <div class="day-marker">
                    <span class="day-num">Day {{ day.day }}</span>
                  </div>
                  <div class="day-content">
                    <h4 class="day-title">{{ day.title }}</h4>
                    <p class="day-description">{{ day.description }}</p>
                    <div class="day-amenities">
                      <span class="amenity-pill" *ngIf="day.meals">🍽️ {{ day.meals }}</span>
                      <span class="amenity-pill" *ngIf="day.stay">🏨 Overnight: {{ day.stay }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- INCLUSIONS & EXCLUSIONS -->
            <div class="detail-card inclusions-exclusions-card">
              <div class="inclusions-grid">
                <div class="inc-col">
                  <h4>✓ What is Included</h4>
                  <ul class="inc-list">
                    <li *ngFor="let inc of pkg.inclusions">✓ {{ inc }}</li>
                  </ul>
                </div>
                <div class="exc-col">
                  <h4>✕ What is Excluded</h4>
                  <ul class="exc-list">
                    <li *ngFor="let exc of pkg.exclusions">✕ {{ exc }}</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- CANCELLATION POLICY -->
            <div class="detail-card cancellation-card">
              <h4>📋 Cancellation & Refund Terms</h4>
              <p class="policy-note">
                <strong>Standard 20% Administrative Policy:</strong> Free cancellation with full refund is provided if written notice is submitted at least 7 days prior to departure. For cancellations within 7 days of scheduled departure, a 20% deduction is applied to cover committed hotel and transport allocations. Eligible refunds are processed directly through the administrative desk.
              </p>
            </div>
          </div>

          <!-- STICKY BOOKING SIDEBAR -->
          <div class="sidebar-column">
            <div class="sidebar-card booking-sticky-card">
              <span class="card-eyebrow">Official Booking Desk</span>
              <h4 class="booking-card-title">{{ pkg.name }}</h4>

              <div class="selected-tier-box">
                <span class="tier-label">Selected Comfort Class:</span>
                <strong class="tier-val">{{ getSelectedTierName() }}</strong>
                <span class="tier-hotel-label">{{ getSelectedHotelType() }}</span>
              </div>

              <!-- Persons & Date Selector -->
              <div class="booking-config-box">
                <div class="config-row">
                  <label class="config-label">👥 Number of Persons:</label>
                  <div class="pax-stepper">
                    <button type="button" class="stepper-btn" (click)="adjustPersons(-1)" [disabled]="selectedPersons() <= 1">−</button>
                    <span class="stepper-val">{{ selectedPersons() }} {{ selectedPersons() === 1 ? 'Person' : 'Persons' }}</span>
                    <button type="button" class="stepper-btn" (click)="adjustPersons(1)" [disabled]="selectedPersons() >= 12">+</button>
                  </div>
                </div>

                <div class="config-row">
                  <label class="config-label">📅 Departure Date:</label>
                  <input 
                    type="date" 
                    [ngModel]="selectedDate()" 
                    (ngModelChange)="selectedDate.set($event)" 
                    [min]="minDate"
                    class="sidebar-date-input"
                  />
                </div>
              </div>

              <div class="price-breakdown-box">
                <div class="price-row">
                  <span>Unit Price per Person:</span>
                  <strong>₹{{ getSelectedPrice().toLocaleString('en-IN') }}</strong>
                </div>
                <div class="price-row" *ngIf="selectedPersons() > 1">
                  <span>Travellers Subtotal ({{ selectedPersons() }} Pax):</span>
                  <strong>₹{{ (getSelectedPrice() * selectedPersons()).toLocaleString('en-IN') }}</strong>
                </div>
                <div class="price-row">
                  <span>Goods & Services Tax (5% GST):</span>
                  <span>₹{{ Math.round(getSelectedPrice() * selectedPersons() * 0.05).toLocaleString('en-IN') }}</span>
                </div>
                <hr class="price-hr" />
                <div class="price-row total-row">
                  <span>Total Payable ({{ selectedPersons() }} {{ selectedPersons() === 1 ? 'Person' : 'Persons' }}):</span>
                  <span class="grand-price">₹{{ Math.round(getSelectedPrice() * selectedPersons() * 1.05).toLocaleString('en-IN') }}</span>
                </div>
              </div>

              <div class="guarantees-list">
                <span>✓ Official government booking receipt</span>
                <span>✓ Instant seat allocation & travel voucher</span>
                <span>✓ Flexible rescheduling assistance</span>
              </div>

              <button (click)="proceedToBooking()" class="btn btn-primary btn-block btn-lg">
                Proceed to Book Tour →
              </button>
            </div>

            <!-- Need Help Box -->
            <div class="sidebar-card assistance-card">
              <h5>Questions Before Booking?</h5>
              <p>Speak directly to our Gujarat Tourism tour specialists:</p>
              <div class="phone-link">📞 1800 200 5080</div>
              <small>Available 8:00 AM - 9:00 PM Daily</small>
            </div>
          </div>
        </div>
      </section>
    </div>

    <ng-template #loadingTpl>
      <div class="container section text-center" style="padding: 8rem 0;">
        <p>Loading tour package itinerary and details...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .pkg-hero {
      position: relative;
      min-height: 50vh;
      display: flex;
      align-items: flex-end;
      padding: 6rem 0 3.5rem;
      background-size: cover;
      background-position: center;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(7, 11, 25, 0.4) 0%, rgba(7, 11, 25, 0.95) 100%);
    }
    .hero-content {
      position: relative;
      z-index: 2;
      color: var(--color-white);
    }
    .breadcrumbs {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 1rem;
    }
    .breadcrumbs a { color: var(--color-gold); }
    .hero-top-badges {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
      flex-wrap: wrap;
    }
    .pkg-title {
      font-family: var(--font-cinzel);
      font-size: 3rem;
      color: var(--color-white);
      line-height: 1.15;
      margin-bottom: 0.5rem;
    }
    .pkg-lead {
      font-size: 1.15rem;
      color: rgba(255, 255, 255, 0.85);
      max-width: 800px;
    }

    .pkg-layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3.5rem;
      align-items: start;
    }
    .detail-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2.25rem;
      margin-bottom: 2.5rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--color-gray-200);
    }
    .section-micro-label {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--color-saffron);
      display: block;
      margin-bottom: 0.35rem;
    }
    .detail-card h3 {
      font-size: 1.75rem;
      margin-bottom: 0.5rem;
    }
    .section-desc {
      color: var(--color-gray-600);
      font-size: 0.95rem;
      margin-bottom: 1.75rem;
      line-height: 1.6;
    }

    /* TIERS */
    .tiers-selector-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
    }
    .tier-choice-card {
      position: relative;
      border: 2px solid var(--color-gray-200);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      cursor: pointer;
      display: flex;
      gap: 0.75rem;
      transition: all var(--transition-fast);
      background: var(--color-gray-50);
    }
    .tier-choice-card:hover {
      border-color: var(--color-gold);
      transform: translateY(-2px);
    }
    .tier-choice-card.selected {
      border-color: var(--color-navy);
      background: var(--color-white);
      box-shadow: var(--shadow-md);
    }
    .recom-badge {
      position: absolute;
      top: -12px;
      right: 14px;
      background: var(--color-gold);
      color: var(--color-navy-dark);
      font-size: 0.65rem;
      font-weight: 800;
      text-transform: uppercase;
      padding: 0.2rem 0.6rem;
      border-radius: var(--radius-full);
      box-shadow: var(--shadow-sm);
    }
    .tier-radio {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid var(--color-gray-400);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 2px;
    }
    .tier-choice-card.selected .tier-radio {
      border-color: var(--color-navy);
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--color-navy);
    }
    .tier-info { display: flex; flex-direction: column; }
    .tier-name { font-size: 0.85rem; font-weight: 700; color: var(--color-navy); }
    .tier-price { font-size: 1.35rem; color: var(--color-navy); margin: 0.25rem 0 0; }
    .tier-sub { font-size: 0.7rem; color: var(--color-gray-500); margin-bottom: 0.5rem; }
    .tier-hotel-desc { font-size: 0.775rem; color: var(--color-gray-600); line-height: 1.4; }

    /* TIMELINE */
    .itinerary-timeline {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      border-left: 2px dashed var(--color-gold);
      padding-left: 1.5rem;
      margin-left: 0.5rem;
    }
    .timeline-day-card {
      position: relative;
      background: var(--color-gray-50);
      padding: 1.5rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-200);
    }
    .day-marker {
      position: absolute;
      left: -2.35rem;
      top: 1.5rem;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--color-navy);
      border: 2px solid var(--color-gold);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .day-num { font-size: 0.65rem; font-weight: 800; color: var(--color-white); }
    .day-title { font-size: 1.15rem; color: var(--color-navy); margin-bottom: 0.5rem; }
    .day-description { font-size: 0.9rem; color: var(--color-gray-700); line-height: 1.6; margin-bottom: 0.75rem; }
    .day-amenities { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .amenity-pill {
      font-size: 0.75rem;
      background: var(--color-white);
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--color-gray-200);
      color: var(--color-gray-800);
    }

    /* INCLUSIONS */
    .inclusions-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }
    .inc-col h4 { color: var(--color-success); font-size: 1.15rem; margin-bottom: 1rem; }
    .exc-col h4 { color: var(--color-danger); font-size: 1.15rem; margin-bottom: 1rem; }
    .inc-list, .exc-list { list-style: none; font-size: 0.88rem; line-height: 1.6; }
    .inc-list li { margin-bottom: 0.5rem; color: var(--color-gray-700); }
    .exc-list li { margin-bottom: 0.5rem; color: var(--color-gray-600); }

    .cancellation-card {
      background: var(--color-sandstone-light);
      border: 1px solid rgba(224, 169, 109, 0.4);
    }
    .cancellation-card h4 { font-size: 1.15rem; margin-bottom: 0.75rem; color: var(--color-navy); }
    .policy-note { font-size: 0.9rem; color: var(--color-gray-800); line-height: 1.6; }

    /* SIDEBAR */
    .sidebar-column {
      position: sticky;
      top: 96px;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .sidebar-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2rem;
      box-shadow: var(--shadow-luxury);
      border: 1px solid var(--color-gray-200);
    }
    .card-eyebrow {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-saffron);
      display: block;
      margin-bottom: 0.35rem;
    }
    .booking-card-title { font-size: 1.25rem; margin-bottom: 1.25rem; }
    .selected-tier-box {
      background: var(--color-gray-50);
      padding: 1rem;
      border-radius: var(--radius-md);
      margin-bottom: 1.25rem;
      border-left: 3px solid var(--color-gold);
    }
    .tier-label { display: block; font-size: 0.75rem; color: var(--color-gray-500); }
    .tier-val { display: block; font-size: 1rem; color: var(--color-navy); margin-top: 2px; }
    .tier-hotel-label { display: block; font-size: 0.75rem; color: var(--color-gray-600); margin-top: 4px; }

    .price-breakdown-box { margin-bottom: 1.5rem; }
    .price-row { display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.5rem; color: var(--color-gray-600); }
    .price-hr { border: 0; border-top: 1px solid var(--color-gray-200); margin: 0.75rem 0; }
    .total-row { font-size: 1rem; font-weight: 700; color: var(--color-navy); align-items: center; }
    .grand-price { font-size: 1.45rem; color: var(--color-navy); font-weight: 800; }

    .guarantees-list {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      font-size: 0.785rem;
      color: var(--color-gray-600);
      margin-bottom: 1.5rem;
    }
    .btn-block { width: 100%; display: block; }

    .booking-config-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: var(--radius-md);
      padding: 0.85rem;
      margin-bottom: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .config-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .config-label {
      font-size: 0.825rem;
      font-weight: 700;
      color: var(--color-navy);
    }
    .pax-stepper {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 9999px;
      padding: 0.2rem 0.5rem;
    }
    .stepper-btn {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid #cbd5e1;
      background: #f1f5f9;
      font-weight: bold;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      color: var(--color-navy);
      transition: all 0.2s ease;
    }
    .stepper-btn:hover:not(:disabled) {
      background: #d4af37;
      color: #0b1a30;
      border-color: #d4af37;
    }
    .stepper-val {
      font-size: 0.85rem;
      font-weight: 700;
      color: #0f172a;
      min-width: 65px;
      text-align: center;
    }
    .sidebar-date-input {
      padding: 0.35rem 0.65rem;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      font-size: 0.825rem;
      font-weight: 600;
      color: #0f172a;
      background: #ffffff;
      outline: none;
    }

    .assistance-card { background: var(--color-navy-dark); color: var(--color-white); }
    .assistance-card h5 { color: var(--color-gold); margin-bottom: 0.4rem; }
    .assistance-card p { font-size: 0.85rem; color: rgba(255, 255, 255, 0.75); margin-bottom: 0.75rem; }
    .phone-link { font-size: 1.25rem; font-weight: 800; color: var(--color-white); }

    @media (max-width: 900px) {
      .pkg-layout { grid-template-columns: 1fr; }
      .pkg-title { font-size: 2.25rem; }
      .inclusions-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class PackageDetailComponent implements OnInit {
  private packageService = inject(PackageService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  Math = Math;
  minDate: string = '';
  package = signal<TourPackage | null>(null);
  selectedTier = signal<'budget' | 'threeStar' | 'fourStar'>('threeStar');
  selectedPersons = signal<number>(2);
  selectedDate = signal<string>('');

  ngOnInit(): void {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.minDate = tomorrow.toISOString().split('T')[0];

    const defDate = new Date();
    defDate.setDate(defDate.getDate() + 7);
    this.selectedDate.set(defDate.toISOString().split('T')[0]);

    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.loadPackage(slug);
      }
    });

    this.route.queryParams.subscribe((queryParams) => {
      if (queryParams['tier'] && ['budget', 'threeStar', 'fourStar'].includes(queryParams['tier'])) {
        this.selectedTier.set(queryParams['tier']);
      }
      if (queryParams['persons']) {
        const p = parseInt(queryParams['persons'], 10);
        if (p >= 1 && p <= 12) this.selectedPersons.set(p);
      }
    });
  }

  adjustPersons(delta: number): void {
    const next = this.selectedPersons() + delta;
    if (next >= 1 && next <= 12) {
      this.selectedPersons.set(next);
    }
  }

  loadPackage(slug: string): void {
    this.packageService.getPackage(slug).subscribe({
      next: (res) => {
        if (res.success) {
          this.package.set(res.package);
        }
      }
    });
  }

  getSelectedPrice(): number {
    const pkg = this.package();
    if (!pkg) return 0;
    const tier = this.selectedTier();
    if (tier === 'budget') return pkg.accommodationTiers?.budget?.price ?? pkg.price;
    if (tier === 'threeStar') return pkg.accommodationTiers?.threeStar?.price ?? pkg.price;
    if (tier === 'fourStar') return pkg.accommodationTiers?.fourStar?.price ?? pkg.price;
    return pkg.price;
  }

  getSelectedTierName(): string {
    const tier = this.selectedTier();
    if (tier === 'budget') return 'Comfort Standard (2-Star)';
    if (tier === 'threeStar') return '3-Star Premium Deluxe';
    if (tier === 'fourStar') return '4-Star Royal Luxury Heritage';
    return 'Standard';
  }

  getSelectedHotelType(): string {
    const pkg = this.package();
    if (!pkg) return '';
    const tier = this.selectedTier();
    return pkg.accommodationTiers?.[tier]?.hotelType || 'Heritage accommodations';
  }

  proceedToBooking(): void {
    const pkg = this.package();
    if (!pkg) return;
    this.router.navigate(['/booking/create', pkg._id], {
      queryParams: { 
        tier: this.selectedTier(),
        persons: this.selectedPersons(),
        date: this.selectedDate()
      }
    });
  }

  getPackageHero(pkg: TourPackage): string {
    return pkg.images?.[0] || getCategoryHeroImage(pkg.category);
  }
}
