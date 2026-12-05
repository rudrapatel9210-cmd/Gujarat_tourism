import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl } from '@angular/forms';
import { PackageService } from '../../../core/services/package.service';
import { BookingService } from '../../../core/services/booking.service';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { TourPackage } from '../../../core/models/package.model';
import {
  getCategoryHeroImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../../core/constants/destination-images';

@Component({
  selector: 'app-booking-create',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="booking-page" *ngIf="package() as pkg; else loadingTpl">
      <div class="container">
        <!-- Progress Steps -->
        <div class="booking-progress-bar">
          <div class="step-item active">
            <span class="step-circle">1</span>
            <span class="step-text">Trip & Guest Info</span>
          </div>
          <div class="step-line active"></div>
          <div class="step-item active">
            <span class="step-circle">2</span>
            <span class="step-text">Hotel & Review</span>
          </div>
          <div class="step-line"></div>
          <div class="step-item">
            <span class="step-circle">3</span>
            <span class="step-text">Instant Confirmation</span>
          </div>
        </div>

        <!-- Package Hero Summary Banner -->
        <div class="pkg-header-banner">
          <div class="pkg-header-info">
            <span class="badge badge-gold">{{ pkg.category }}</span>
            <h1 class="pkg-title">{{ pkg.name }}</h1>
            <p class="pkg-sub">
              📍 Covering {{ (pkg.destinationsCovered || []).length }} destinations • ⏱️ {{ pkg.durationText }} • 🛡️ Official Gujarat Tourism Guaranteed Tour
            </p>
          </div>
          <div class="pkg-header-price">
            <span class="price-label">Starting From</span>
            <span class="price-val">₹{{ getUnitPrice().toLocaleString('en-IN') }}<small>/person</small></span>
          </div>
        </div>

        <div class="booking-layout">
          <!-- Main Form Column -->
          <div class="booking-form-col">
            <div class="booking-card">
              <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" novalidate>
                
                <!-- SECTION 1: HOW MANY PERSONS / TRAVELLERS -->
                <div class="form-section" id="sectionGuests">
                  <div class="section-title-row">
                    <div>
                      <h3 class="form-section-title">👥 1. How Many Persons Travelling? *</h3>
                      <p class="section-desc">Select total number of guests. We'll automatically prepare traveller cards and calculate hotel rooms.</p>
                    </div>
                  </div>

                  <!-- Quick Person Count Chips -->
                  <div class="quick-persons-selector">
                    <button 
                      type="button" 
                      class="person-chip" 
                      [class.active]="travellersArray.length === 1"
                      (click)="setPersonCount(1)"
                    >
                      <span class="chip-num">1</span>
                      <span class="chip-desc">Solo</span>
                    </button>
                    <button 
                      type="button" 
                      class="person-chip" 
                      [class.active]="travellersArray.length === 2"
                      (click)="setPersonCount(2)"
                    >
                      <span class="chip-num">2</span>
                      <span class="chip-desc">Couple / 2 Persons</span>
                    </button>
                    <button 
                      type="button" 
                      class="person-chip" 
                      [class.active]="travellersArray.length === 3"
                      (click)="setPersonCount(3)"
                    >
                      <span class="chip-num">3</span>
                      <span class="chip-desc">Small Family (3)</span>
                    </button>
                    <button 
                      type="button" 
                      class="person-chip" 
                      [class.active]="travellersArray.length === 4"
                      (click)="setPersonCount(4)"
                    >
                      <span class="chip-num">4</span>
                      <span class="chip-desc">Family (4)</span>
                    </button>
                    <button 
                      type="button" 
                      class="person-chip" 
                      [class.active]="travellersArray.length >= 5"
                      (click)="setPersonCount(5)"
                    >
                      <span class="chip-num">5+</span>
                      <span class="chip-desc">Group (5+)</span>
                    </button>
                  </div>

                  <!-- Stepper Counter -->
                  <div class="stepper-box">
                    <span class="stepper-label">Exact Number of Travellers:</span>
                    <div class="stepper-controls">
                      <button 
                        type="button" 
                        class="stepper-btn" 
                        (click)="decrementPersons()" 
                        [disabled]="travellersArray.length <= 1"
                        aria-label="Decrease persons"
                      >−</button>
                      <span class="stepper-val">{{ travellersArray.length }} {{ travellersArray.length === 1 ? 'Person' : 'Persons' }}</span>
                      <button 
                        type="button" 
                        class="stepper-btn" 
                        (click)="incrementPersons()" 
                        [disabled]="travellersArray.length >= 15"
                        aria-label="Increase persons"
                      >+</button>
                    </div>
                  </div>

                  <!-- Room Occupancy Guidance Note -->
                  <div class="occupancy-info-box">
                    <span class="info-icon">🏨</span>
                    <div>
                      <strong>Room Accommodation Guidance:</strong>
                      <p>For {{ travellersArray.length }} {{ travellersArray.length === 1 ? 'guest' : 'guests' }}, {{ getRoomRecommendation() }}. All rooms include attached private bathrooms and daily complimentary breakfast.</p>
                    </div>
                  </div>
                </div>

                <!-- SECTION 2: TRAVEL DEPARTURE DATE -->
                <div class="form-section" id="sectionTravelDate">
                  <h3 class="form-section-title">📅 2. Select Departure Travel Date *</h3>
                  <p class="section-desc">Choose when your Gujarat adventure begins. Default set to upcoming weekend.</p>

                  <!-- Quick Date Selector Chips -->
                  <div class="quick-dates-row">
                    <button 
                      type="button" 
                      *ngFor="let qd of quickDates" 
                      class="date-chip" 
                      [class.active]="bookingForm.value.travelDate === qd.iso"
                      (click)="selectQuickDate(qd.iso)"
                    >
                      <span class="date-chip-label">{{ qd.label }}</span>
                      <span class="date-chip-sub">{{ qd.display }}</span>
                    </button>
                  </div>

                  <div class="form-row date-picker-row">
                    <div class="form-group" style="max-width: 280px;">
                      <label class="form-label" for="travelDateInput">Specific Departure Date *</label>
                      <input 
                        id="travelDateInput"
                        type="date" 
                        formControlName="travelDate" 
                        [min]="minDate" 
                        class="form-control"
                        [class.is-invalid]="submitted() && f['travelDate'].errors"
                        (change)="onDateChanged()"
                      />
                      <div class="form-error" *ngIf="submitted() && f['travelDate'].errors">
                        <span *ngIf="f['travelDate'].errors['required']">⚠️ Please choose your departure travel date.</span>
                      </div>
                    </div>

                    <div class="date-summary-pill" *ngIf="bookingForm.value.travelDate">
                      <span class="pill-title">🏁 Estimated Return:</span>
                      <strong>{{ getEstimatedReturnDate(pkg.durationDays || 5) }}</strong>
                      <small>({{ pkg.durationDays || 5 }} Days / {{ (pkg.durationDays || 5) - 1 }} Nights)</small>
                    </div>
                  </div>
                </div>

                <!-- SECTION 3: ACCOMMODATION COMFORT TIER -->
                <div class="form-section" id="sectionAccommodation">
                  <h3 class="form-section-title">🏨 3. Accommodation Comfort Tier *</h3>
                  <p class="section-desc">Choose your hotel category. Handpicked official partner hotels with top sanitation and service.</p>

                  <div class="tier-radio-group">
                    <label class="tier-option" [class.active]="selectedTier() === 'budget'">
                      <input type="radio" value="budget" formControlName="accommodationTier" (change)="onTierChange('budget')" />
                      <div class="tier-details">
                        <div class="tier-title-row">
                          <strong>Standard (2-Star)</strong>
                          <span class="tier-price">₹{{ pkg.accommodationTiers?.budget?.price?.toLocaleString('en-IN') }} <small>/person</small></span>
                        </div>
                        <p class="tier-desc">{{ pkg.accommodationTiers?.budget?.hotelType || 'Comfort Standard AC Hotel' }}</p>
                        <span class="tier-badge">Clean AC Rooms • Free Breakfast</span>
                      </div>
                    </label>

                    <label class="tier-option" [class.active]="selectedTier() === 'threeStar'">
                      <div class="recommended-ribbon">Recommended</div>
                      <input type="radio" value="threeStar" formControlName="accommodationTier" (change)="onTierChange('threeStar')" />
                      <div class="tier-details">
                        <div class="tier-title-row">
                          <strong>3-Star Premium Deluxe</strong>
                          <span class="tier-price">₹{{ pkg.accommodationTiers?.threeStar?.price?.toLocaleString('en-IN') }} <small>/person</small></span>
                        </div>
                        <p class="tier-desc">{{ pkg.accommodationTiers?.threeStar?.hotelType || '3-Star Premium Deluxe Hotels & Resorts' }}</p>
                        <span class="tier-badge">Spacious Deluxe AC • Breakfast & Dinner • Pool Access</span>
                      </div>
                    </label>

                    <label class="tier-option" [class.active]="selectedTier() === 'fourStar'">
                      <input type="radio" value="fourStar" formControlName="accommodationTier" (change)="onTierChange('fourStar')" />
                      <div class="tier-details">
                        <div class="tier-title-row">
                          <strong>4-Star Royal Luxury</strong>
                          <span class="tier-price">₹{{ pkg.accommodationTiers?.fourStar?.price?.toLocaleString('en-IN') }} <small>/person</small></span>
                        </div>
                        <p class="tier-desc">{{ pkg.accommodationTiers?.fourStar?.hotelType || '4-Star Royal Luxury Heritage Palace/Resort' }}</p>
                        <span class="tier-badge">Heritage Suite • All Buffet Meals • Welcome Drink • Priority Guide</span>
                      </div>
                    </label>
                  </div>
                </div>

                <!-- SECTION 4: TRAVELLERS INFORMATION -->
                <div class="form-section" id="sectionTravellers">
                  <div class="section-title-row">
                    <div>
                      <h3 class="form-section-title">👤 4. Traveller Information ({{ travellersArray.length }} {{ travellersArray.length === 1 ? 'Guest' : 'Guests' }})</h3>
                      <p class="section-desc">Govt ID proof required at hotel check-in and monument entry gates.</p>
                    </div>
                    <button type="button" class="btn btn-outline btn-sm add-traveller-btn" (click)="addTraveller()">
                      + Add Another Guest
                    </button>
                  </div>

                  <div formArrayName="travellers" class="travellers-list">
                    <div 
                      *ngFor="let travellerGroup of travellersArray.controls; let i = index" 
                      [formGroupName]="i" 
                      class="traveller-card"
                    >
                      <div class="traveller-header">
                        <div class="traveller-id-badge">
                          <span class="badge-num">{{ i + 1 }}</span>
                          <span class="badge-text">
                            <strong>{{ i === 0 ? 'Primary Lead Traveller' : 'Traveller ' + (i + 1) }}</strong>
                            <small *ngIf="i === 0">(Booking voucher will be issued under this name)</small>
                          </span>
                        </div>
                        <button 
                          *ngIf="travellersArray.length > 1" 
                          type="button" 
                          (click)="removeTraveller(i)" 
                          class="remove-btn"
                          title="Remove this traveller"
                        >
                          ✕ Remove
                        </button>
                      </div>

                      <div class="form-row">
                        <div class="form-group flex-2">
                          <label class="form-label">Full Name (As on Govt ID) *</label>
                          <input 
                            type="text" 
                            formControlName="fullName" 
                            class="form-control" 
                            placeholder="e.g. Rudra Patel"
                            [class.is-invalid]="submitted() && getTravellerControl(i, 'fullName').errors"
                          />
                          <div class="form-error" *ngIf="submitted() && getTravellerControl(i, 'fullName').errors">
                            <span>Name is required for reservation.</span>
                          </div>
                        </div>

                        <div class="form-group flex-1">
                          <label class="form-label">Age *</label>
                          <input 
                            type="number" 
                            formControlName="age" 
                            min="1" 
                            max="120" 
                            class="form-control" 
                            placeholder="28"
                            [class.is-invalid]="submitted() && getTravellerControl(i, 'age').errors"
                          />
                          <div class="form-error" *ngIf="submitted() && getTravellerControl(i, 'age').errors">
                            <span>Valid age required (1-120).</span>
                          </div>
                        </div>

                        <div class="form-group flex-1">
                          <label class="form-label">Gender *</label>
                          <select formControlName="gender" class="form-control">
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div class="form-row secondary-traveller-row">
                        <div class="form-group flex-1">
                          <label class="form-label">Meal & Diet Preference</label>
                          <select formControlName="mealPreference" class="form-control">
                            <option value="Pure Vegetarian">Pure Vegetarian (Gujarati / North Indian)</option>
                            <option value="Jain Sattvik">Jain Sattvik (No Onion, Garlic, Roots)</option>
                            <option value="Non-Vegetarian">Non-Vegetarian (Where available)</option>
                            <option value="Vegan">Vegan / Special Diet</option>
                          </select>
                        </div>

                        <div class="form-group flex-1">
                          <label class="form-label">ID Proof Type</label>
                          <select formControlName="idProofType" class="form-control">
                            <option value="Aadhaar Card">Aadhaar Card</option>
                            <option value="Passport">Passport</option>
                            <option value="Voter ID">Voter ID</option>
                            <option value="Driving License">Driving License</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- SECTION 5: CONTACT COMMUNICATION DETAILS -->
                <div class="form-section" formGroupName="contactInfo" id="sectionContact">
                  <h3 class="form-section-title">📞 5. Booking Communication Details *</h3>
                  <p class="section-desc">Your confirmed booking voucher, driver contacts, and itinerary will be sent to this email & phone.</p>

                  <div class="form-row">
                    <div class="form-group flex-1">
                      <label class="form-label" for="contactNameInput">Contact Person Name *</label>
                      <input 
                        id="contactNameInput"
                        type="text" 
                        formControlName="contactName" 
                        class="form-control" 
                        placeholder="e.g. Rudra Patel"
                        [class.is-invalid]="submitted() && contactF['contactName'].errors"
                      />
                      <div class="form-error" *ngIf="submitted() && contactF['contactName'].errors">
                        <span>Contact name is required.</span>
                      </div>
                    </div>

                    <div class="form-group flex-1">
                      <label class="form-label" for="contactEmailInput">Email Address (For Vouchers) *</label>
                      <input 
                        id="contactEmailInput"
                        type="email" 
                        formControlName="contactEmail" 
                        class="form-control" 
                        placeholder="e.g. rudrapatel9210@gmail.com"
                        [class.is-invalid]="submitted() && contactF['contactEmail'].errors"
                      />
                      <div class="form-error" *ngIf="submitted() && contactF['contactEmail'].errors">
                        <span *ngIf="contactF['contactEmail'].errors['required']">Email address is required.</span>
                        <span *ngIf="contactF['contactEmail'].errors['email'] || contactF['contactEmail'].errors['invalidEmail']">
                          ⚠️ Please enter a complete valid email (e.g. rudra&#64;gmail.com).
                        </span>
                      </div>
                    </div>

                    <div class="form-group flex-1">
                      <label class="form-label" for="contactPhoneInput">Mobile Phone Number *</label>
                      <input 
                        id="contactPhoneInput"
                        type="tel" 
                        formControlName="contactPhone" 
                        class="form-control" 
                        placeholder="e.g. 9876543210"
                        [class.is-invalid]="submitted() && contactF['contactPhone'].errors"
                      />
                      <div class="form-error" *ngIf="submitted() && contactF['contactPhone'].errors">
                        <span *ngIf="contactF['contactPhone'].errors['required']">Phone number is required.</span>
                        <span *ngIf="contactF['contactPhone'].errors['pattern']">Please enter a valid 10-digit mobile number.</span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- SECTION 6: SPECIAL REQUESTS -->
                <div class="form-section" id="sectionRequests">
                  <h3 class="form-section-title">📝 6. Special Requests / Notes (Optional)</h3>
                  <textarea 
                    formControlName="specialRequests" 
                    rows="2" 
                    class="form-control" 
                    placeholder="e.g. Ground floor room preference, senior citizen wheelchair assistance, early morning pickup..."
                  ></textarea>
                </div>

                <!-- SECTION 7: TERMS & CANCELLATION AGREEMENT -->
                <div class="policy-agreement-box" id="sectionPolicy" [class.highlight-error]="submitted() && !agreedToPolicy">
                  <label class="checkbox-label">
                    <input 
                      type="checkbox" 
                      required 
                      [(ngModel)]="agreedToPolicy" 
                      [ngModelOptions]="{standalone: true}" 
                      id="policyCheckbox"
                    />
                    <span>
                      I understand and agree to the official Gujarat Tourism booking terms and the 
                      <strong>20% cancellation deduction policy</strong> if cancelled within 7 days of departure.
                    </span>
                  </label>
                  <div class="form-error" *ngIf="submitted() && !agreedToPolicy">
                    <span>⚠️ Please check the box to accept the booking terms and cancellation policy.</span>
                  </div>
                </div>

                <!-- Submit Button -->
                <button 
                  type="submit" 
                  [disabled]="isSubmitting()" 
                  class="btn btn-primary btn-lg btn-block submit-booking-btn"
                >
                  <span *ngIf="!isSubmitting()">
                    Confirm & Place Booking (₹{{ calculateGrandTotal().toLocaleString('en-IN') }}) →
                  </span>
                  <span *ngIf="isSubmitting()" class="spinner-inline">
                    Securing Your Gujarat Reservation...
                  </span>
                </button>
                <p class="submit-reassurance">🔒 100% Secure Official Reservation • Instant Confirmation Voucher</p>
              </form>
            </div>
          </div>

          <!-- Sticky Price & Trip Summary Sidebar -->
          <div class="booking-sidebar-col">
            <div class="summary-card">
              <h3 class="summary-main-title">Reservation Summary</h3>

              <div class="pkg-snapshot-header">
                <img [src]="pkg.images?.[0] || fallbackImg(pkg.category)" [alt]="pkg.name" (error)="onSnapshotImgErr($event)" class="snapshot-img" />
                <div class="snapshot-meta">
                  <span class="badge badge-gold">{{ pkg.category }}</span>
                  <h4 class="snapshot-title">{{ pkg.name }}</h4>
                  <span class="snapshot-dur">⏱️ {{ pkg.durationText }}</span>
                </div>
              </div>

              <div class="trip-quick-stats">
                <div class="stat-pill">
                  <span class="stat-icon">📅</span>
                  <div>
                    <small>Departure</small>
                    <strong>{{ bookingForm.value.travelDate ? formatDateForDisplay(bookingForm.value.travelDate) : 'Select Date' }}</strong>
                  </div>
                </div>
                <div class="stat-pill">
                  <span class="stat-icon">👥</span>
                  <div>
                    <small>Guests</small>
                    <strong>{{ travellersArray.length }} {{ travellersArray.length === 1 ? 'Person' : 'Persons' }}</strong>
                  </div>
                </div>
                <div class="stat-pill">
                  <span class="stat-icon">🏨</span>
                  <div>
                    <small>Rooms</small>
                    <strong>{{ getRoomCount() }} Room(s)</strong>
                  </div>
                </div>
              </div>

              <hr class="summary-divider" />

              <!-- Pricing Calculation -->
              <div class="summary-details">
                <div class="summary-row">
                  <span>Comfort Tier:</span>
                  <strong>{{ getSelectedTierName() }}</strong>
                </div>
                <div class="summary-row">
                  <span>Rate Per Person:</span>
                  <span>₹{{ getUnitPrice().toLocaleString('en-IN') }}</span>
                </div>
                <div class="summary-row">
                  <span>Total Guests:</span>
                  <strong class="highlight-guest">× {{ travellersArray.length }} {{ travellersArray.length === 1 ? 'Traveller' : 'Travellers' }}</strong>
                </div>
                <div class="summary-row">
                  <span>Subtotal:</span>
                  <span>₹{{ calculateSubtotal().toLocaleString('en-IN') }}</span>
                </div>
                <div class="summary-row">
                  <span>Govt GST (5%):</span>
                  <span>₹{{ calculateTax().toLocaleString('en-IN') }}</span>
                </div>

                <hr class="summary-divider" />

                <div class="summary-row grand-total-row">
                  <div>
                    <span class="grand-label">Grand Total Amount:</span>
                    <small class="gst-inclusive">(Inclusive of 5% GST)</small>
                  </div>
                  <strong class="grand-price">₹{{ calculateGrandTotal().toLocaleString('en-IN') }}</strong>
                </div>
              </div>

              <!-- Package Inclusions Highlights -->
              <div class="inclusions-card">
                <h5 class="inc-title">Included in This Package:</h5>
                <ul class="inc-list">
                  <li>✅ {{ travellersArray.length }} Guests Accommodation in {{ getSelectedTierName() }}</li>
                  <li>✅ Daily Authentic Gujarati & Indian Breakfast</li>
                  <li>✅ Dedicated AC Transport for Sightseeing</li>
                  <li>✅ Official Certified Gujarat Tourism Tour Guide</li>
                  <li>✅ Monument Entry Passes & Toll Taxes Included</li>
                </ul>
              </div>

              <div class="helpline-card">
                <span>📞 Need Booking Assistance?</span>
                <strong>Call Toll-Free: 1800-200-5080</strong>
                <small>Official Gujarat Tourism 24/7 Helpline</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ng-template #loadingTpl>
      <div class="loading-state">
        <div class="spinner"></div>
        <p>Loading package details for your reservation...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .booking-page {
      padding: 2.5rem 0 5rem;
      background: var(--color-sandstone-light);
      min-height: calc(100vh - 80px);
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    /* PROGRESS BAR */
    .booking-progress-bar {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 2rem;
      max-width: 650px;
      margin-left: auto;
      margin-right: auto;
    }
    .step-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-gray-400);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .step-item.active {
      color: var(--color-navy);
    }
    .step-circle {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--color-gray-200);
      color: var(--color-gray-600);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
      transition: all var(--transition-fast);
    }
    .step-item.active .step-circle {
      background: var(--color-navy);
      color: var(--color-gold);
    }
    .step-line {
      flex: 1;
      height: 2px;
      background: var(--color-gray-200);
      margin: 0 1rem;
    }
    .step-line.active {
      background: var(--color-gold);
    }

    /* HEADER BANNER */
    .pkg-header-banner {
      background: linear-gradient(135deg, var(--color-navy) 0%, #1e3a5f 100%);
      color: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 1.75rem 2.25rem;
      margin-bottom: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: var(--shadow-luxury);
      flex-wrap: wrap;
      gap: 1.5rem;
    }
    .pkg-header-info { max-width: 700px; }
    .pkg-title {
      font-size: 1.6rem;
      font-weight: 800;
      color: var(--color-white);
      margin: 0.5rem 0 0.35rem;
      line-height: 1.25;
    }
    .pkg-sub {
      color: #cbd5e1;
      font-size: 0.9rem;
      margin: 0;
    }
    .pkg-header-price {
      text-align: right;
      background: rgba(255, 255, 255, 0.08);
      padding: 0.75rem 1.5rem;
      border-radius: var(--radius-lg);
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    .price-label {
      display: block;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--color-gold);
      font-weight: 700;
    }
    .price-val {
      font-size: 1.8rem;
      font-weight: 800;
      color: var(--color-gold);
    }
    .price-val small {
      font-size: 0.85rem;
      color: #cbd5e1;
      font-weight: 500;
    }

    /* LAYOUT */
    .booking-layout {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 2rem;
      align-items: start;
    }

    /* MAIN CARD */
    .booking-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2.25rem;
      box-shadow: var(--shadow-luxury);
      border: 1px solid var(--color-gray-200);
    }
    .form-section {
      margin-bottom: 2.25rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid var(--color-gray-200);
    }
    .form-section:last-of-type {
      border-bottom: none;
      padding-bottom: 0;
    }
    .form-section-title {
      font-size: 1.2rem;
      color: var(--color-navy);
      font-weight: 700;
      margin: 0 0 0.35rem;
    }
    .section-desc {
      font-size: 0.875rem;
      color: var(--color-gray-600);
      margin: 0 0 1.25rem;
    }

    /* QUICK PERSON SELECTOR */
    .quick-persons-selector {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }
    .person-chip {
      flex: 1;
      min-width: 90px;
      background: var(--color-gray-50);
      border: 2px solid var(--color-gray-200);
      border-radius: var(--radius-md);
      padding: 0.65rem 0.75rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .person-chip:hover {
      border-color: var(--color-gold);
      background: var(--color-white);
    }
    .person-chip.active {
      border-color: var(--color-navy);
      background: #f0f7ff;
      box-shadow: 0 2px 8px rgba(15, 30, 54, 0.12);
    }
    .chip-num {
      font-size: 1.25rem;
      font-weight: 800;
      color: var(--color-navy);
      line-height: 1;
    }
    .chip-desc {
      font-size: 0.75rem;
      color: var(--color-gray-600);
      margin-top: 3px;
      font-weight: 600;
    }
    .person-chip.active .chip-num {
      color: var(--color-saffron);
    }

    /* STEPPER CONTROLS */
    .stepper-box {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #f8fafc;
      padding: 0.75rem 1.25rem;
      border-radius: var(--radius-md);
      border: 1px dashed var(--color-gray-300);
      margin-bottom: 1rem;
    }
    .stepper-label {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--color-navy);
    }
    .stepper-controls {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .stepper-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--color-gray-300);
      background: var(--color-white);
      color: var(--color-navy);
      font-size: 1.2rem;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all var(--transition-fast);
    }
    .stepper-btn:hover:not(:disabled) {
      background: var(--color-navy);
      color: var(--color-white);
      border-color: var(--color-navy);
    }
    .stepper-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .stepper-val {
      font-size: 1rem;
      font-weight: 700;
      color: var(--color-navy);
      min-width: 90px;
      text-align: center;
    }

    /* OCCUPANCY GUIDANCE */
    .occupancy-info-box {
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      border-radius: var(--radius-md);
      padding: 0.85rem 1rem;
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
      color: #065f46;
      font-size: 0.85rem;
    }
    .occupancy-info-box strong { display: block; color: #047857; margin-bottom: 2px; }
    .occupancy-info-box p { margin: 0; line-height: 1.4; }
    .info-icon { font-size: 1.25rem; line-height: 1; }

    /* QUICK DATES ROW */
    .quick-dates-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 1.25rem;
    }
    .date-chip {
      flex: 1;
      min-width: 140px;
      background: var(--color-gray-50);
      border: 1.5px solid var(--color-gray-200);
      border-radius: var(--radius-md);
      padding: 0.6rem 0.75rem;
      text-align: left;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .date-chip:hover {
      border-color: var(--color-gold);
      background: var(--color-white);
    }
    .date-chip.active {
      border-color: var(--color-navy);
      background: #f0f7ff;
      box-shadow: 0 2px 6px rgba(15, 30, 54, 0.08);
    }
    .date-chip-label {
      display: block;
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--color-navy);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .date-chip-sub {
      display: block;
      font-size: 0.85rem;
      color: var(--color-saffron);
      font-weight: 600;
      margin-top: 2px;
    }

    .date-picker-row {
      align-items: flex-start;
      gap: 1.5rem;
    }
    .date-summary-pill {
      background: #f8fafc;
      border: 1px solid var(--color-gray-200);
      border-radius: var(--radius-md);
      padding: 0.65rem 1rem;
      margin-top: 1.5rem;
    }
    .pill-title { font-size: 0.75rem; color: var(--color-gray-600); display: block; text-transform: uppercase; }
    .date-summary-pill strong { font-size: 0.95rem; color: var(--color-navy); display: block; }
    .date-summary-pill small { color: var(--color-gray-500); font-size: 0.8rem; }

    /* ACCOMMODATION TIERS */
    .tier-radio-group {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .tier-option {
      position: relative;
      border: 2px solid var(--color-gray-200);
      border-radius: var(--radius-lg);
      padding: 1.25rem 1.5rem;
      cursor: pointer;
      display: flex;
      gap: 1rem;
      background: var(--color-gray-50);
      transition: all var(--transition-fast);
      overflow: hidden;
    }
    .tier-option.active {
      border-color: var(--color-navy);
      background: var(--color-white);
      box-shadow: var(--shadow-md);
    }
    .tier-option input[type="radio"] {
      margin-top: 4px;
      accent-color: var(--color-saffron);
    }
    .recommended-ribbon {
      position: absolute;
      top: 0;
      right: 0;
      background: var(--color-gold);
      color: var(--color-navy);
      font-size: 0.7rem;
      font-weight: 800;
      padding: 3px 12px;
      border-bottom-left-radius: var(--radius-md);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .tier-details { flex: 1; }
    .tier-title-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 0.35rem;
    }
    .tier-title-row strong { font-size: 1rem; color: var(--color-navy); }
    .tier-price { font-size: 1.15rem; font-weight: 800; color: var(--color-saffron); }
    .tier-price small { font-size: 0.75rem; font-weight: 500; color: var(--color-gray-600); }
    .tier-desc { font-size: 0.85rem; color: var(--color-gray-700); margin: 0 0 0.5rem; }
    .tier-badge {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 600;
      color: #065f46;
      background: #ecfdf5;
      padding: 2px 8px;
      border-radius: 4px;
    }

    /* TRAVELLERS LIST */
    .section-title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }
    .add-traveller-btn {
      white-space: nowrap;
      font-weight: 600;
    }
    .travellers-list {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
    .traveller-card {
      background: #fafbfc;
      border: 1.5px solid var(--color-gray-200);
      border-radius: var(--radius-lg);
      padding: 1.25rem 1.5rem;
      transition: all var(--transition-fast);
    }
    .traveller-card:hover {
      border-color: var(--color-gray-300);
    }
    .traveller-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px dashed var(--color-gray-200);
    }
    .traveller-id-badge {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .badge-num {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--color-navy);
      color: var(--color-gold);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.85rem;
    }
    .badge-text strong {
      font-size: 0.95rem;
      color: var(--color-navy);
      display: block;
    }
    .badge-text small {
      font-size: 0.75rem;
      color: var(--color-gray-500);
    }
    .remove-btn {
      background: none;
      border: 1px solid #fecaca;
      border-radius: var(--radius-sm);
      color: #dc2626;
      font-size: 0.75rem;
      cursor: pointer;
      font-weight: 600;
      padding: 3px 8px;
      transition: all var(--transition-fast);
    }
    .remove-btn:hover {
      background: #fee2e2;
    }

    .form-row {
      display: flex;
      gap: 1rem;
      margin-bottom: 0.75rem;
    }
    .flex-1 { flex: 1; min-width: 0; }
    .flex-2 { flex: 2; min-width: 0; }
    .secondary-traveller-row {
      margin-top: 0.5rem;
      padding-top: 0.5rem;
      border-top: 1px solid #f1f5f9;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }
    .form-label {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--color-navy);
      margin-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .form-control {
      padding: 0.65rem 0.85rem;
      border: 1.5px solid var(--color-gray-300);
      border-radius: var(--radius-md);
      font-size: 0.9rem;
      font-family: inherit;
      color: var(--color-navy);
      transition: border-color var(--transition-fast);
      background: var(--color-white);
    }
    .form-control:focus {
      outline: none;
      border-color: var(--color-navy);
      box-shadow: 0 0 0 3px rgba(15, 30, 54, 0.1);
    }
    .form-control.is-invalid {
      border-color: #dc2626 !important;
      background: #fffafa;
    }
    .form-error {
      color: #dc2626;
      font-size: 0.75rem;
      font-weight: 600;
      margin-top: 4px;
    }

    /* POLICY BOX */
    .policy-agreement-box {
      background: var(--color-sandstone-light);
      padding: 1.25rem 1.5rem;
      border-radius: var(--radius-md);
      margin-bottom: 1.75rem;
      border: 1.5px solid var(--color-sandstone);
      transition: border-color var(--transition-fast);
    }
    .policy-agreement-box.highlight-error {
      border-color: #dc2626;
      background: #fff5f5;
    }
    .checkbox-label {
      display: flex;
      gap: 0.85rem;
      font-size: 0.875rem;
      color: var(--color-navy);
      cursor: pointer;
      align-items: flex-start;
      line-height: 1.4;
    }
    .checkbox-label input[type="checkbox"] {
      margin-top: 3px;
      width: 18px;
      height: 18px;
      accent-color: var(--color-saffron);
    }

    .submit-booking-btn {
      width: 100%;
      padding: 1rem;
      font-size: 1.1rem;
      font-weight: 800;
      letter-spacing: 0.5px;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(230, 92, 0, 0.35);
    }
    .submit-reassurance {
      text-align: center;
      font-size: 0.8rem;
      color: var(--color-gray-600);
      margin-top: 0.75rem;
    }

    /* SIDEBAR */
    .summary-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 1.75rem;
      box-shadow: var(--shadow-luxury);
      border: 1px solid var(--color-gray-200);
      position: sticky;
      top: 96px;
    }
    .summary-main-title {
      font-size: 1.15rem;
      font-weight: 800;
      color: var(--color-navy);
      margin: 0 0 1.25rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid var(--color-gray-200);
    }
    .pkg-snapshot-header {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-bottom: 1.25rem;
    }
    .snapshot-img {
      width: 72px;
      height: 72px;
      border-radius: var(--radius-md);
      object-fit: cover;
      box-shadow: var(--shadow-sm);
    }
    .snapshot-meta { flex: 1; min-width: 0; }
    .snapshot-title {
      font-size: 0.95rem;
      color: var(--color-navy);
      margin: 0.25rem 0;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .snapshot-dur { font-size: 0.8rem; color: var(--color-gray-600); }

    .trip-quick-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
      margin-bottom: 1.25rem;
    }
    .stat-pill {
      background: #f8fafc;
      border: 1px solid var(--color-gray-200);
      border-radius: var(--radius-md);
      padding: 0.5rem 0.4rem;
      text-align: center;
    }
    .stat-icon { font-size: 1rem; display: block; margin-bottom: 2px; }
    .stat-pill small {
      display: block;
      font-size: 0.65rem;
      text-transform: uppercase;
      color: var(--color-gray-500);
      font-weight: 700;
    }
    .stat-pill strong {
      display: block;
      font-size: 0.75rem;
      color: var(--color-navy);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .summary-divider {
      border: 0;
      border-top: 1px solid var(--color-gray-200);
      margin: 1.25rem 0;
    }
    .summary-details {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.875rem;
      color: var(--color-gray-700);
    }
    .highlight-guest {
      color: var(--color-saffron);
      font-weight: 700;
    }
    .grand-total-row {
      align-items: center;
      padding-top: 0.5rem;
    }
    .grand-label {
      font-size: 1rem;
      font-weight: 800;
      color: var(--color-navy);
      display: block;
    }
    .gst-inclusive {
      font-size: 0.75rem;
      color: var(--color-gray-500);
    }
    .grand-price {
      font-size: 1.6rem;
      color: var(--color-navy);
      font-weight: 900;
    }

    .inclusions-card {
      background: #f8fafc;
      border: 1px solid var(--color-gray-200);
      border-radius: var(--radius-md);
      padding: 1rem;
      margin-top: 1.25rem;
    }
    .inc-title {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 800;
      color: var(--color-navy);
      margin: 0 0 0.5rem;
    }
    .inc-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .inc-list li {
      font-size: 0.78rem;
      color: var(--color-gray-700);
      line-height: 1.35;
    }

    .helpline-card {
      margin-top: 1.25rem;
      background: #fffbeb;
      border: 1px solid #fef3c7;
      padding: 0.85rem;
      border-radius: var(--radius-md);
      text-align: center;
    }
    .helpline-card span { display: block; font-size: 0.75rem; color: #92400e; font-weight: 700; }
    .helpline-card strong { display: block; font-size: 0.95rem; color: #b45309; margin: 2px 0; }
    .helpline-card small { font-size: 0.7rem; color: #78350f; }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 400px;
      gap: 1rem;
      color: var(--color-gray-600);
    }
    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid var(--color-gray-200);
      border-top-color: var(--color-navy);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 960px) {
      .booking-layout { grid-template-columns: 1fr; }
      .summary-card { position: static; margin-top: 1.5rem; }
      .form-row { flex-direction: column; gap: 0.75rem; }
    }
  `]
})
export class BookingCreateComponent implements OnInit {
  private fb = inject(FormBuilder);
  private packageService = inject(PackageService);
  private bookingService = inject(BookingService);
  private authService = inject(AuthService);
  private toast = inject(ToastService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  package = signal<TourPackage | null>(null);
  selectedTier = signal<'budget' | 'threeStar' | 'fourStar'>('threeStar');
  submitted = signal<boolean>(false);
  isSubmitting = signal<boolean>(false);
  agreedToPolicy: boolean = false;
  minDate: string = '';

  bookingForm!: FormGroup;

  quickDates: Array<{ label: string; display: string; iso: string }> = [];

  ngOnInit(): void {
    // 1. Calculate minimum allowable date (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.minDate = tomorrow.toISOString().split('T')[0];

    // 2. Compute handy quick departure dates
    this.calculateQuickDates();

    // 3. Set a smart default departure date (first quick date: upcoming Saturday or 7 days out)
    const defaultDate = this.quickDates[0]?.iso || this.minDate;

    // 4. Resolve authenticated user info
    const currentUser = this.authService.currentUser();
    const defaultName = currentUser?.name || '';
    const defaultEmail = currentUser?.email || '';
    const defaultPhone = currentUser?.phone || '';

    // 5. Initialize Booking Reactive Form
    this.bookingForm = this.fb.group({
      travelDate: [defaultDate, [Validators.required]],
      accommodationTier: ['threeStar', [Validators.required]],
      travellers: this.fb.array([
        this.createTravellerGroup(defaultName, 28, 'Male', 'Pure Vegetarian')
      ]),
      contactInfo: this.fb.group({
        contactName: [defaultName, [Validators.required, Validators.minLength(2)]],
        contactEmail: [defaultEmail, [Validators.required, this.customEmailValidator]],
        contactPhone: [defaultPhone, [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
      }),
      specialRequests: ['']
    });

    // 6. Read packageId route parameter
    this.route.paramMap.subscribe((params) => {
      const packageId = params.get('packageId');
      if (packageId) {
        this.packageService.getPackage(packageId).subscribe({
          next: (res) => {
            if (res.success) {
              this.package.set(res.package);
            }
          },
          error: (err) => {
            this.toast.error('Unable to load package details. Please try again.');
          }
        });
      }
    });

    // 7. Read query parameters (e.g. ?tier=fourStar&persons=2&date=2026-11-20)
    this.route.queryParams.subscribe((queryParams) => {
      if (queryParams['tier'] && ['budget', 'threeStar', 'fourStar'].includes(queryParams['tier'])) {
        this.selectedTier.set(queryParams['tier']);
        this.bookingForm.patchValue({ accommodationTier: queryParams['tier'] });
      }

      if (queryParams['date']) {
        this.bookingForm.patchValue({ travelDate: queryParams['date'] });
      }

      if (queryParams['persons']) {
        const count = parseInt(queryParams['persons'], 10);
        if (!isNaN(count) && count >= 1 && count <= 15) {
          this.setPersonCount(count);
        }
      }
    });
  }

  // Pre-calculate 3 popular departure date options
  private calculateQuickDates(): void {
    const list: Array<{ label: string; display: string; iso: string }> = [];

    // Option 1: Next Saturday
    const nextSat = new Date();
    nextSat.setDate(nextSat.getDate() + ((6 - nextSat.getDay() + 7) % 7 || 7));
    list.push({
      label: 'Next Saturday',
      display: nextSat.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      iso: nextSat.toISOString().split('T')[0]
    });

    // Option 2: Following Weekend (+7 days)
    const nextWeekSat = new Date(nextSat);
    nextWeekSat.setDate(nextWeekSat.getDate() + 7);
    list.push({
      label: 'In 2 Weeks',
      display: nextWeekSat.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      iso: nextWeekSat.toISOString().split('T')[0]
    });

    // Option 3: Next Month start (+21 days)
    const nextMonth = new Date();
    nextMonth.setDate(nextMonth.getDate() + 21);
    list.push({
      label: 'Next Month',
      display: nextMonth.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      iso: nextMonth.toISOString().split('T')[0]
    });

    this.quickDates = list;
  }

  // Custom email validator that catches incomplete domains like .c or .co instead of .com
  customEmailValidator(control: AbstractControl): { [key: string]: any } | null {
    if (!control.value) return null;
    const email = String(control.value).trim();
    // Standard RFC 5322 compliant email regex with valid TLD of at least 2 chars
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return { invalidEmail: true };
    }
    // Also guard against common partials like .c
    if (email.endsWith('.c') || email.endsWith('@gmail.c')) {
      return { invalidEmail: true };
    }
    return null;
  }

  get f() {
    return this.bookingForm.controls;
  }

  get contactF() {
    return (this.bookingForm.get('contactInfo') as FormGroup).controls;
  }

  get travellersArray(): FormArray {
    return this.bookingForm.get('travellers') as FormArray;
  }

  getTravellerControl(index: number, field: string): AbstractControl {
    return this.travellersArray.at(index).get(field)!;
  }

  createTravellerGroup(
    name: string = '', 
    age: number = 28, 
    gender: string = 'Male',
    meal: string = 'Pure Vegetarian'
  ): FormGroup {
    return this.fb.group({
      fullName: [name, [Validators.required, Validators.minLength(2)]],
      age: [age, [Validators.required, Validators.min(1), Validators.max(120)]],
      gender: [gender, [Validators.required]],
      mealPreference: [meal],
      idProofType: ['Aadhaar Card'],
      idProofNumber: ['']
    });
  }

  setPersonCount(targetCount: number): void {
    if (targetCount < 1) targetCount = 1;
    if (targetCount > 15) targetCount = 15;

    const currentCount = this.travellersArray.length;
    if (targetCount > currentCount) {
      for (let i = currentCount; i < targetCount; i++) {
        this.travellersArray.push(this.createTravellerGroup('', 25, 'Female'));
      }
    } else if (targetCount < currentCount) {
      while (this.travellersArray.length > targetCount) {
        this.travellersArray.removeAt(this.travellersArray.length - 1);
      }
    }
  }

  incrementPersons(): void {
    if (this.travellersArray.length < 15) {
      this.travellersArray.push(this.createTravellerGroup('', 25, 'Male'));
    }
  }

  decrementPersons(): void {
    if (this.travellersArray.length > 1) {
      this.travellersArray.removeAt(this.travellersArray.length - 1);
    }
  }

  addTraveller(): void {
    this.incrementPersons();
  }

  removeTraveller(index: number): void {
    if (this.travellersArray.length > 1) {
      this.travellersArray.removeAt(index);
    }
  }

  selectQuickDate(iso: string): void {
    this.bookingForm.patchValue({ travelDate: iso });
  }

  onDateChanged(): void {
    // Validated automatically via formControl
  }

  onTierChange(tier: 'budget' | 'threeStar' | 'fourStar'): void {
    this.selectedTier.set(tier);
  }

  getUnitPrice(): number {
    const pkg = this.package();
    if (!pkg) return 0;
    const tier = this.selectedTier();
    return pkg.accommodationTiers?.[tier]?.price ?? pkg.price;
  }

  getSelectedTierName(): string {
    const tier = this.selectedTier();
    if (tier === 'budget') return 'Standard 2-Star';
    if (tier === 'threeStar') return '3-Star Premium Deluxe';
    if (tier === 'fourStar') return '4-Star Royal Luxury';
    return 'Standard';
  }

  getRoomCount(): number {
    const persons = this.travellersArray.length;
    return Math.max(1, Math.ceil(persons / 2));
  }

  getRoomRecommendation(): string {
    const count = this.travellersArray.length;
    if (count === 1) return '1 Private Room (Single Occupancy)';
    if (count === 2) return '1 Double Room (Twin / King Sharing)';
    if (count === 3) return '1 Spacious Room with Extra Mattress or 2 Rooms';
    if (count === 4) return '2 Double Deluxe Rooms';
    return `${Math.ceil(count / 2)} Deluxe Rooms provided for your group`;
  }

  formatDateForDisplay(isoString: string): string {
    if (!isoString) return 'Select Date';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return isoString;
    }
  }

  getEstimatedReturnDate(days: number): string {
    const startStr = this.bookingForm.value.travelDate;
    if (!startStr) return 'TBD';
    try {
      const start = new Date(startStr);
      start.setDate(start.getDate() + Math.max(1, days - 1));
      return start.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return 'TBD';
    }
  }

  calculateSubtotal(): number {
    return this.getUnitPrice() * this.travellersArray.length;
  }

  calculateTax(): number {
    return Math.round(this.calculateSubtotal() * 0.05); // 5% GST
  }

  calculateGrandTotal(): number {
    return this.calculateSubtotal() + this.calculateTax();
  }

  onSubmit(): void {
    this.submitted.set(true);

    // 1. Check Travel Date
    if (!this.bookingForm.value.travelDate) {
      this.toast.error('Please choose your departure travel date in Section 2.');
      this.scrollToElement('sectionTravelDate');
      return;
    }

    // 2. Check Travellers List
    let invalidTravellerIndex = -1;
    for (let i = 0; i < this.travellersArray.length; i++) {
      const group = this.travellersArray.at(i) as FormGroup;
      if (group.invalid) {
        invalidTravellerIndex = i;
        break;
      }
    }

    if (invalidTravellerIndex !== -1) {
      this.toast.error(`Please provide valid name and age for Traveller ${invalidTravellerIndex + 1}.`);
      this.scrollToElement('sectionTravellers');
      return;
    }

    // 3. Check Contact Info
    const contactGroup = this.bookingForm.get('contactInfo') as FormGroup;
    if (contactGroup.invalid) {
      if (contactGroup.get('contactName')?.invalid) {
        this.toast.error('Please enter the primary contact person name.');
        this.scrollToElement('contactNameInput');
        return;
      }
      if (contactGroup.get('contactEmail')?.invalid) {
        this.toast.error('Please enter a valid email address (e.g. yourname@gmail.com).');
        this.scrollToElement('contactEmailInput');
        return;
      }
      if (contactGroup.get('contactPhone')?.invalid) {
        this.toast.error('Please enter a valid 10-digit mobile phone number.');
        this.scrollToElement('contactPhoneInput');
        return;
      }
      this.toast.error('Please complete all contact communication details.');
      this.scrollToElement('sectionContact');
      return;
    }

    // 4. Check Policy Agreement
    if (!this.agreedToPolicy) {
      this.toast.warning('Please accept the official booking terms & cancellation policy to proceed.');
      this.scrollToElement('sectionPolicy');
      return;
    }

    const pkg = this.package();
    if (!pkg) {
      this.toast.error('Tour package information missing. Please reload the page.');
      return;
    }

    this.isSubmitting.set(true);

    const bookingPayload = {
      packageId: pkg._id,
      travelDate: this.bookingForm.value.travelDate,
      accommodationTier: this.selectedTier(),
      travellers: this.bookingForm.value.travellers,
      contactInfo: {
        contactName: String(this.bookingForm.value.contactInfo.contactName).trim(),
        contactEmail: String(this.bookingForm.value.contactInfo.contactEmail).trim(),
        contactPhone: String(this.bookingForm.value.contactInfo.contactPhone).trim()
      },
      specialRequests: this.bookingForm.value.specialRequests
    };

    this.bookingService.createBooking(bookingPayload).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success && res.booking) {
          this.toast.success('Your Gujarat tour reservation has been placed successfully!', 'Reservation Confirmed');
          this.router.navigate(['/booking/confirmation', res.booking.bookingReference]);
        }
      },
      error: (err) => {
        this.isSubmitting.set(false);
        const msg = err.error?.message || 'Booking submission failed. Please verify dates and details.';
        this.toast.error(msg);
      }
    });
  }

  private scrollToElement(elementId: string): void {
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input, select, textarea') as HTMLElement;
        if (input) {
          input.focus();
        } else if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) {
          el.focus();
        }
      }
    }, 50);
  }

  fallbackImg(category?: string): string {
    return getCategoryHeroImage(category);
  }

  onSnapshotImgErr(event: Event): void {
    const el = event.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    }
  }
}