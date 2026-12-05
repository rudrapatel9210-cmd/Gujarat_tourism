import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { BookingService } from '../../../core/services/booking.service';
import { ToastService } from '../../../core/services/toast.service';
import { Booking } from '../../../core/models/booking.model';
import {
  getCategoryHeroImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../../core/constants/destination-images';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="profile-page">
      <div class="container">
        
        <!-- ============================================================== -->
        <!-- TOP PROFILE HERO BANNER                                        -->
        <!-- ============================================================== -->
        <div class="profile-hero-banner" *ngIf="authService.currentUser() as user">
          <div class="hero-avatar-col">
            <div class="avatar-large">{{ user.name.charAt(0) }}</div>
            <span class="online-indicator" title="Active Session"></span>
          </div>

          <div class="hero-info-col">
            <div class="name-badge-row">
              <h1 class="user-display-name">{{ user.name }}</h1>
              <span class="verified-badge">✓ Official Verified Explorer</span>
              <span class="role-badge" [class.admin]="user.role === 'admin'">
                {{ user.role === 'admin' ? '🛡️ Administrator' : '🎫 TCGL Member' }}
              </span>
            </div>

            <p class="hero-contact-line">
              <span>📧 {{ user.email }}</span>
              <span *ngIf="user.phone"> • 📞 {{ user.phone }}</span>
              <span *ngIf="user.address?.city"> • 📍 {{ user.address?.city }}, {{ user.address?.state || 'Gujarat' }}</span>
            </p>

            <!-- Quick Travel Stats Strip -->
            <div class="travel-stats-strip">
              <div class="stat-box" (click)="activeBookingFilter.set('all'); activeMainTab.set('bookings')">
                <span class="stat-count">{{ allBookings().length }}</span>
                <span class="stat-label">Total Reserved</span>
              </div>
              <div class="stat-box active-tours" (click)="activeBookingFilter.set('confirmed'); activeMainTab.set('bookings')">
                <span class="stat-count">{{ confirmedBookings().length }}</span>
                <span class="stat-label">Confirmed & Upcoming</span>
              </div>
              <div class="stat-box previous-tours" (click)="activeBookingFilter.set('previous'); activeMainTab.set('bookings')">
                <span class="stat-count">{{ previousBookings().length }}</span>
                <span class="stat-label">Previous Travelled</span>
              </div>
              <div class="stat-box rejected-tours" (click)="activeBookingFilter.set('cancelled'); activeMainTab.set('bookings')">
                <span class="stat-count">{{ cancelledBookings().length }}</span>
                <span class="stat-label">Cancelled / Rejected</span>
              </div>
            </div>
          </div>

          <div class="hero-cta-col">
            <!-- NEW: Prominent Categorized Package Management Quick Access Button -->
            <button 
              type="button" 
              class="btn btn-hero-categorized-packages" 
              (click)="openCategorizedPackages()"
              title="Open Categorized Package Management (Confirmed, Previous, Cancelled)"
            >
              <div class="btn-top-title">
                <span class="box-icon">📦</span>
                <strong>Categorized Package Management</strong>
              </div>
              <span class="btn-live-breakdown">
                🟢 {{ confirmedBookings().length }} Confirmed • 🔵 {{ previousBookings().length }} Past • 🔴 {{ cancelledBookings().length }} Cancelled
              </span>
            </button>

            <a routerLink="/packages" class="btn btn-hero-cta">
              + Explore New Tours
            </a>
          </div>
        </div>

        <!-- ============================================================== -->
        <!-- MAIN PROFILE NAVIGATION TABS                                   -->
        <!-- ============================================================== -->
        <div class="profile-tabs-nav">
          <button 
            type="button" 
            class="tab-nav-btn" 
            [class.active]="activeMainTab() === 'bookings'"
            (click)="activeMainTab.set('bookings')"
          >
            <span class="tab-icon">🎫</span>
            <span>My Tour Packages ({{ allBookings().length }})</span>
          </button>

          <button 
            type="button" 
            class="tab-nav-btn" 
            [class.active]="activeMainTab() === 'settings'"
            (click)="activeMainTab.set('settings')"
          >
            <span class="tab-icon">👤</span>
            <span>Personal Details & Contact</span>
          </button>

          <button 
            type="button" 
            class="tab-nav-btn" 
            [class.active]="activeMainTab() === 'security'"
            (click)="activeMainTab.set('security')"
          >
            <span class="tab-icon">🔒</span>
            <span>Account Security</span>
          </button>

          <button 
            type="button" 
            class="tab-nav-btn" 
            [class.active]="activeMainTab() === 'perks'"
            (click)="activeMainTab.set('perks')"
          >
            <span class="tab-icon">🏛️</span>
            <span>Gujarat Explorer Club</span>
          </button>
        </div>

        <!-- ============================================================== -->
        <!-- TAB 1: MY TOUR PACKAGES (BOOKED, REJECTED, PREVIOUS)          -->
        <!-- ============================================================== -->
        <div class="tab-pane" *ngIf="activeMainTab() === 'bookings'">
          
          <!-- NEW: Categorized Package Management Interactive Command Bar -->
          <div class="categorized-management-header-banner" id="categorizedPackagesSection">
            <div class="banner-title-box">
              <div class="icon-circle">📦</div>
              <div>
                <span class="banner-tag">OFFICIAL TRAVELLER CONSOLE</span>
                <h2 class="banner-heading">Categorized Package Management</h2>
                <p class="banner-sub">
                  Easily view, filter, track vouchers, and settle payments for all your Gujarat tour packages by category.
                </p>
              </div>
            </div>

            <!-- 4 Instant One-Click Category Buttons -->
            <div class="quick-category-action-buttons">
              <button 
                type="button" 
                class="cat-action-btn cat-confirmed"
                [class.selected]="activeBookingFilter() === 'confirmed'"
                (click)="switchCategory('confirmed')"
              >
                <span class="btn-icon">🟢</span>
                <div class="btn-labels">
                  <strong>Confirmed & Upcoming</strong>
                  <small>{{ confirmedBookings().length }} Active Tour{{ confirmedBookings().length === 1 ? '' : 's' }}</small>
                </div>
              </button>

              <button 
                type="button" 
                class="cat-action-btn cat-previous"
                [class.selected]="activeBookingFilter() === 'previous'"
                (click)="switchCategory('previous')"
              >
                <span class="btn-icon">🔵</span>
                <div class="btn-labels">
                  <strong>Previous Completed</strong>
                  <small>{{ previousBookings().length }} Past Journey{{ previousBookings().length === 1 ? '' : 's' }}</small>
                </div>
              </button>

              <button 
                type="button" 
                class="cat-action-btn cat-cancelled"
                [class.selected]="activeBookingFilter() === 'cancelled'"
                (click)="switchCategory('cancelled')"
              >
                <span class="btn-icon">🔴</span>
                <div class="btn-labels">
                  <strong>Cancelled / Rejected</strong>
                  <small>{{ cancelledBookings().length }} Cancelled{{ cancelledBookings().length === 1 ? '' : 's' }}</small>
                </div>
              </button>

              <button 
                type="button" 
                class="cat-action-btn cat-all"
                [class.selected]="activeBookingFilter() === 'all'"
                (click)="switchCategory('all')"
              >
                <span class="btn-icon">📁</span>
                <div class="btn-labels">
                  <strong>All Packages</strong>
                  <small>{{ allBookings().length }} Total Record{{ allBookings().length === 1 ? '' : 's' }}</small>
                </div>
              </button>
            </div>
          </div>
          
          <!-- Booking Filter Pills Bar -->
          <div class="filter-pills-bar">
            <div class="pills-group">
              <button 
                type="button" 
                class="filter-pill" 
                [class.active]="activeBookingFilter() === 'all'"
                (click)="activeBookingFilter.set('all')"
              >
                All Packages ({{ allBookings().length }})
              </button>

              <button 
                type="button" 
                class="filter-pill active-pill" 
                [class.active]="activeBookingFilter() === 'confirmed'"
                (click)="activeBookingFilter.set('confirmed')"
              >
                <span class="pill-dot confirmed-dot"></span>
                Confirmed & Upcoming ({{ confirmedBookings().length }})
              </button>

              <button 
                type="button" 
                class="filter-pill previous-pill" 
                [class.active]="activeBookingFilter() === 'previous'"
                (click)="activeBookingFilter.set('previous')"
              >
                <span class="pill-dot previous-dot"></span>
                Previous Completed ({{ previousBookings().length }})
              </button>

              <button 
                type="button" 
                class="filter-pill cancelled-pill" 
                [class.active]="activeBookingFilter() === 'cancelled'"
                (click)="activeBookingFilter.set('cancelled')"
              >
                <span class="pill-dot cancelled-dot"></span>
                Cancelled / Rejected ({{ cancelledBookings().length }})
              </button>
            </div>

            <div class="search-sort-box">
              <input 
                type="text" 
                [(ngModel)]="searchKeyword" 
                placeholder="Search packages by name, reference..." 
                class="search-input"
              />
            </div>
          </div>

          <!-- Loading State -->
          <div class="loading-state" *ngIf="isLoadingBookings()">
            <div class="spinner"></div>
            <p>Loading your Gujarat tour reservations...</p>
          </div>

          <!-- Empty State -->
          <div class="empty-state-card" *ngIf="!isLoadingBookings() && displayedBookings().length === 0">
            <div class="empty-icon">🏖️</div>
            <h3>No Packages Found Under This Category</h3>
            <p *ngIf="activeBookingFilter() === 'confirmed'">
              You don't have any upcoming confirmed tours right now. Book a memorable Gujarat adventure today!
            </p>
            <p *ngIf="activeBookingFilter() === 'previous'">
              No past completed tours recorded yet. Your completed journeys will appear here with reviews and rebooking options.
            </p>
            <p *ngIf="activeBookingFilter() === 'cancelled'">
              No cancelled or rejected packages found. All your trips have proceeded smoothly!
            </p>
            <p *ngIf="activeBookingFilter() === 'all'">
              You haven't booked any tour packages yet. Explore our official Gujarat itineraries.
            </p>
            <a routerLink="/packages" class="btn btn-primary btn-empty-cta">Browse Tour Packages →</a>
          </div>

          <!-- Bookings List Cards -->
          <div class="bookings-grid" *ngIf="!isLoadingBookings() && displayedBookings().length > 0">
            <div 
              *ngFor="let b of displayedBookings()" 
              class="pkg-booking-card"
              [class.card-cancelled]="b.bookingStatus === 'cancelled'"
              [class.card-previous]="isPreviousTour(b)"
            >
              <!-- Card Image Column -->
              <div class="card-media-col">
                <img 
                  [src]="getBookingCardImage(b)" 
                  [alt]="b.packageSnapshot?.name" 
                  (error)="onBookingCardImgErr($event)"
                  class="card-pkg-image"
                />
                <span class="media-category-badge">{{ b.packageSnapshot?.category || 'Gujarat Tour' }}</span>
              </div>

              <!-- Card Content Column -->
              <div class="card-content-col">
                <div class="card-top-row">
                  <div class="ref-and-timing">
                    <span class="booking-ref-tag">REF: {{ b.bookingReference }}</span>
                    <span class="timing-badge" *ngIf="b.bookingStatus === 'confirmed' && !isPreviousTour(b)">
                      📅 In {{ getDaysUntilDeparture(b.travelDate) }} Days
                    </span>
                    <span class="timing-badge timing-previous" *ngIf="isPreviousTour(b)">
                      🏁 Completed Journey
                    </span>
                    <span class="timing-badge timing-cancelled" *ngIf="b.bookingStatus === 'cancelled'">
                      ❌ Cancelled / Rejected
                    </span>
                  </div>

                  <div class="status-pills-row">
                    <span 
                      class="badge" 
                      [class.badge-success]="b.bookingStatus === 'confirmed' && !isPreviousTour(b)"
                      [class.badge-info]="isPreviousTour(b)"
                      [class.badge-danger]="b.bookingStatus === 'cancelled'"
                    >
                      {{ isPreviousTour(b) ? 'COMPLETED' : (b.bookingStatus | uppercase) }}
                    </span>

                    <span 
                      class="badge" 
                      [class.badge-success]="b.paymentStatus === 'paid'"
                      [class.badge-warning]="b.paymentStatus === 'unpaid'"
                    >
                      {{ b.paymentStatus === 'paid' ? 'PAID' : 'PAY ON ARRIVAL' }}
                    </span>
                  </div>
                </div>

                <h3 class="card-pkg-title">
                  <a [routerLink]="['/packages', b.packageSnapshot?.slug || '']">{{ b.packageSnapshot?.name }}</a>
                </h3>
                <p class="card-hotel-line">
                  🏨 <strong>{{ b.packageSnapshot?.hotelType || 'Deluxe Hotel' }}</strong> • ⏱️ {{ b.packageSnapshot?.durationText }}
                </p>

                <!-- Travel Meta Grid -->
                <div class="card-meta-grid">
                  <div class="meta-item">
                    <span class="meta-lbl">Departure Date:</span>
                    <strong class="meta-val">📅 {{ b.travelDate | date:'mediumDate' }}</strong>
                  </div>
                  <div class="meta-item">
                    <span class="meta-lbl">Travellers:</span>
                    <strong class="meta-val">👥 {{ b.travellerCount }} {{ b.travellerCount === 1 ? 'Guest' : 'Guests' }}</strong>
                  </div>
                  <div class="meta-item">
                    <span class="meta-lbl">Lead Guest:</span>
                    <strong class="meta-val">👤 {{ b.contactInfo?.contactName }}</strong>
                  </div>
                  <div class="meta-item">
                    <span class="meta-lbl">Total Fare:</span>
                    <strong class="meta-val price-val">₹{{ b.totalAmount?.toLocaleString('en-IN') }}</strong>
                  </div>
                </div>

                <!-- Cancelled / Rejected Specific Notice -->
                <div class="cancellation-breakdown-box" *ngIf="b.bookingStatus === 'cancelled' && b.cancellation">
                  <div class="cancel-reason-line">
                    <strong>Cancellation Reason:</strong> {{ b.cancellation.reason || 'Personal schedule change' }}
                  </div>
                  <div class="cancel-financials-line">
                    <span>20% Policy Fee: <strong>₹{{ b.cancellation.deductionAmount?.toLocaleString('en-IN') }}</strong></span>
                    <span>Eligible Refund: <strong class="text-success">₹{{ b.cancellation.eligibleRefundAmount?.toLocaleString('en-IN') }}</strong></span>
                    <span class="refund-status-tag">Status: {{ (b.cancellation.refundStatus || 'pending') | uppercase }}</span>
                  </div>
                </div>

                <!-- Card Action Buttons -->
                <div class="card-actions-row">
                  <!-- View / Print Voucher -->
                  <a [routerLink]="['/booking/confirmation', b.bookingReference]" class="btn btn-outline btn-sm">
                    📄 View & Print Voucher
                  </a>

                  <!-- Pay Now Button if UNPAID and NOT cancelled -->
                  <a 
                    *ngIf="b.paymentStatus === 'unpaid' && b.bookingStatus !== 'cancelled'" 
                    [routerLink]="['/booking/confirmation', b.bookingReference]" 
                    [queryParams]="{ pay: 'true' }"
                    class="btn btn-pay-now btn-sm"
                  >
                    💳 Pay Online (₹{{ b.totalAmount?.toLocaleString('en-IN') }})
                  </a>

                  <!-- Rebook Tour Button if Cancelled or Previous -->
                  <a 
                    *ngIf="b.bookingStatus === 'cancelled' || isPreviousTour(b)" 
                    [routerLink]="['/packages', b.packageSnapshot?.slug || '']" 
                    class="btn btn-primary btn-sm"
                  >
                    🔁 Book This Package Again
                  </a>

                  <!-- Cancel Reservation Button if upcoming and active -->
                  <button 
                    *ngIf="b.bookingStatus === 'confirmed' && !isPreviousTour(b)" 
                    type="button" 
                    (click)="openCancelModal(b)" 
                    class="btn btn-cancel-booking btn-sm"
                  >
                    ✕ Cancel Tour
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- ============================================================== -->
        <!-- TAB 2: PERSONAL DETAILS & CONTACT SETTINGS                    -->
        <!-- ============================================================== -->
        <div class="tab-pane" *ngIf="activeMainTab() === 'settings'">
          <div class="settings-card">
            <div class="card-heading-box">
              <h2>Official Traveller Profile Information</h2>
              <p>Keep your profile details updated to ensure smooth hotel check-ins, flight/coach pickups, and communication.</p>
            </div>

            <form [formGroup]="profileForm" (ngSubmit)="onUpdateProfile()" class="profile-edit-form">
              <h4 class="form-subsection-title">1. Personal & Contact Details</h4>
              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label">Full Name (As on Govt ID) *</label>
                  <input type="text" formControlName="name" class="form-control" />
                </div>
                <div class="form-group">
                  <label class="form-label">Email Address (Official & Read Only)</label>
                  <input type="email" [value]="authService.currentUser()?.email" disabled class="form-control disabled-input" />
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label">Primary Mobile Phone Number *</label>
                  <input type="tel" formControlName="phone" placeholder="10-digit mobile number" class="form-control" />
                </div>
                <div class="form-group" formGroupName="address">
                  <label class="form-label">Resident City</label>
                  <input type="text" formControlName="city" placeholder="e.g. Ahmedabad, Mumbai, Surat" class="form-control" />
                </div>
              </div>

              <h4 class="form-subsection-title" style="margin-top: 1.5rem;">2. Postal & State Address</h4>
              <div class="form-grid-3" formGroupName="address">
                <div class="form-group">
                  <label class="form-label">Street / Colony Address</label>
                  <input type="text" formControlName="street" placeholder="e.g. 42 Heritage Bungalows" class="form-control" />
                </div>
                <div class="form-group">
                  <label class="form-label">State</label>
                  <input type="text" formControlName="state" placeholder="Gujarat" class="form-control" />
                </div>
                <div class="form-group">
                  <label class="form-label">PIN Code</label>
                  <input type="text" formControlName="pincode" placeholder="380001" class="form-control" />
                </div>
              </div>

              <div class="form-submit-row">
                <button type="submit" [disabled]="isUpdatingProfile()" class="btn btn-primary btn-save">
                  {{ isUpdatingProfile() ? 'Saving Updated Profile...' : 'Save Profile Changes' }}
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- ============================================================== -->
        <!-- TAB 3: ACCOUNT SECURITY & PASSWORD                            -->
        <!-- ============================================================== -->
        <div class="tab-pane" *ngIf="activeMainTab() === 'security'">
          <div class="settings-card">
            <div class="card-heading-box">
              <h2>Account Credentials & Security</h2>
              <p>Protect your Gujarat Tourism profile by updating your password periodically.</p>
            </div>

            <form [formGroup]="passwordForm" (ngSubmit)="onChangePassword()" class="profile-edit-form">
              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label">Current Password *</label>
                  <input type="password" formControlName="currentPassword" class="form-control" placeholder="••••••••" />
                </div>
                <div class="form-group">
                  <label class="form-label">New Password (Min 6 characters) *</label>
                  <input type="password" formControlName="newPassword" class="form-control" placeholder="••••••••" />
                </div>
              </div>

              <div class="form-submit-row">
                <button type="submit" [disabled]="isUpdatingPassword()" class="btn btn-primary btn-save">
                  {{ isUpdatingPassword() ? 'Updating Password...' : 'Update Password' }}
                </button>
              </div>
            </form>

            <hr class="section-divider" />

            <div class="security-info-box">
              <span class="sec-icon">🛡️</span>
              <div>
                <strong>Two-Factor Email Verification Active:</strong>
                <p>Every booking, voucher retrieval, and sensitive action is protected by Gujarat Tourism security protocols.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- ============================================================== -->
        <!-- TAB 4: GUJARAT EXPLORER CLUB & HELPLINE                       -->
        <!-- ============================================================== -->
        <div class="tab-pane" *ngIf="activeMainTab() === 'perks'">
          <div class="perks-grid">
            <div class="perk-card">
              <span class="perk-icon">🏛️</span>
              <h3>Official TCGL Explorer Membership</h3>
              <p>As a registered Gujarat Tourism traveller, you are entitled to priority counter check-in at all major state heritage circuits, including Rani Ki Vav, Statue of Unity, and Somnath Temple.</p>
            </div>

            <div class="perk-card">
              <span class="perk-icon">📞</span>
              <h3>24/7 Official State Tourism Helpline</h3>
              <p>Direct assistance for emergency route guidance, transport questions, and booking changes:</p>
              <strong class="helpline-num">Toll-Free: 1800-200-5080</strong>
              <small>Email: helpdesk&#64;gujarattourism.gov.in</small>
            </div>

            <div class="perk-card">
              <span class="perk-icon">🚗</span>
              <h3>Approved Chauffeur & Cab Network</h3>
              <p>All tour package bookings include verified, GPS-tracked vehicles with certified tourist vehicle permits across Gujarat and Diu.</p>
            </div>

            <div class="perk-card">
              <span class="perk-icon">🍽️</span>
              <h3>Authentic Cuisine & Dietary Guarantee</h3>
              <p>Guaranteed authentic pure vegetarian and Jain Sattvik meals at partner heritage havelis and resorts throughout Saurashtra, Kutch, and North Gujarat.</p>
            </div>
          </div>
        </div>

      </div>

      <!-- ============================================================== -->
      <!-- CANCELLATION MODAL                                             -->
      <!-- ============================================================== -->
      <div class="modal-backdrop" *ngIf="selectedBookingForCancel() as b" (click)="closeCancelModal()">
        <div class="modal-dialog" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>Confirm Tour Cancellation</h3>
            <button type="button" class="close-x" (click)="closeCancelModal()">✕</button>
          </div>

          <div class="modal-body">
            <p class="modal-intro">
              Are you sure you want to cancel your reservation for 
              <strong>{{ b.packageSnapshot?.name }}</strong>?
            </p>

            <div class="cancellation-policy-callout">
              <strong>⚠️ Gujarat Tourism Cancellation Policy:</strong>
              <p>
                In accordance with official booking terms, cancellations within 7 days of departure are subject to a 
                <strong>20% administrative deduction fee</strong>.
              </p>
              <div class="refund-calc-preview">
                <div><span>Total Booking Fare:</span> <strong>₹{{ b.totalAmount?.toLocaleString('en-IN') }}</strong></div>
                <div><span>20% Policy Fee:</span> <strong>₹{{ Math.round((b.totalAmount * 0.20)).toLocaleString('en-IN') }}</strong></div>
                <div><span>Eligible Refund:</span> <strong class="text-success">₹{{ Math.round((b.totalAmount * 0.80)).toLocaleString('en-IN') }}</strong></div>
              </div>
            </div>

            <div class="form-group" style="margin-top: 1rem;">
              <label class="form-label">Please state reason for cancellation (Optional):</label>
              <textarea 
                [(ngModel)]="cancelReason" 
                rows="2" 
                class="form-control" 
                placeholder="e.g. Personal schedule conflict, health reasons..."
              ></textarea>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-outline" (click)="closeCancelModal()" [disabled]="isCancelling()">
              Keep My Reservation
            </button>
            <button type="button" class="btn btn-danger" (click)="confirmCancellation()" [disabled]="isCancelling()">
              {{ isCancelling() ? 'Processing Cancellation...' : 'Confirm 20% Policy Cancellation' }}
            </button>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .profile-page {
      padding: 2.5rem 0 5rem;
      background: #F8FAFC;
      min-height: 90vh;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    /* HERO BANNER */
    .profile-hero-banner {
      background: linear-gradient(135deg, #0F172A 0%, #1e3a5f 100%);
      color: #FFFFFF;
      border-radius: 16px;
      padding: 2.25rem 2.5rem;
      margin-bottom: 2rem;
      display: flex;
      align-items: center;
      gap: 2rem;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.25);
      flex-wrap: wrap;
    }
    .hero-avatar-col {
      position: relative;
    }
    .avatar-large {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: #E8590C;
      color: #FFFFFF;
      font-size: 2.5rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 3px solid #FDBA74;
      box-shadow: 0 8px 20px rgba(232, 89, 12, 0.35);
    }
    .online-indicator {
      position: absolute;
      bottom: 4px;
      right: 4px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #10B981;
      border: 3px solid #0F172A;
    }

    .hero-info-col { flex: 1; min-width: 300px; }
    .name-badge-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .user-display-name {
      font-size: 1.8rem;
      font-weight: 800;
      color: #FFFFFF;
      margin: 0;
    }
    .verified-badge {
      font-size: 0.72rem;
      background: #ECFDF5;
      color: #047857;
      padding: 3px 10px;
      border-radius: 999px;
      font-weight: 700;
      border: 1px solid #A7F3D0;
    }
    .role-badge {
      font-size: 0.72rem;
      background: rgba(255, 255, 255, 0.15);
      color: #FFFFFF;
      padding: 3px 10px;
      border-radius: 999px;
      font-weight: 700;
    }
    .role-badge.admin {
      background: #EF4444;
      color: #FFFFFF;
    }
    .hero-contact-line {
      font-size: 0.85rem;
      color: #CBD5E1;
      margin: 0.4rem 0 1.25rem;
    }

    /* STATS STRIP */
    .travel-stats-strip {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .stat-box {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      padding: 0.5rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
    }
    .stat-box:hover {
      background: rgba(255, 255, 255, 0.18);
      transform: translateY(-2px);
    }
    .stat-count {
      font-size: 1.25rem;
      font-weight: 800;
      color: #E8590C;
    }
    .stat-label {
      font-size: 0.68rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #CBD5E1;
      font-weight: 600;
    }
    .hero-cta-col {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .btn-hero-categorized-packages {
      background: #FFFFFF;
      border: 2px solid #FDBA74;
      border-radius: 10px;
      padding: 0.75rem 1.25rem;
      color: #0F172A;
      text-align: left;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
      transition: all 0.2s ease;
    }
    .btn-hero-categorized-packages:hover {
      background: #FFF7ED;
      border-color: #E8590C;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(232, 89, 12, 0.25);
    }
    .btn-top-title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.95rem;
      color: #0F172A;
    }
    .btn-top-title strong { color: #0F172A; }
    .box-icon { font-size: 1.15rem; }
    .btn-live-breakdown {
      display: block;
      font-size: 0.72rem;
      color: #64748B;
      margin-top: 3px;
      font-weight: 600;
    }

    .btn-hero-cta {
      background: #E8590C;
      color: #FFFFFF;
      font-weight: 800;
      padding: 0.85rem 1.5rem;
      border-radius: 8px;
      text-decoration: none;
      display: inline-block;
      text-align: center;
      white-space: nowrap;
      box-shadow: 0 4px 15px rgba(232, 89, 12, 0.4);
      transition: all 0.2s ease;
    }
    .btn-hero-cta:hover {
      background: #C2410C;
      transform: translateY(-2px);
    }

    /* CATEGORIZED MANAGEMENT COMMAND BAR */
    .categorized-management-header-banner {
      background: #FFFFFF;
      border: 1.5px solid #E2E8F0;
      border-radius: 14px;
      padding: 1.5rem 1.75rem;
      margin-bottom: 1.75rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
    }
    .banner-title-box {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.25rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #E2E8F0;
    }
    .icon-circle {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: #FFF7ED;
      border: 1px solid #FDBA74;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      flex-shrink: 0;
    }
    .banner-tag {
      font-size: 0.68rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #E8590C;
      display: block;
    }
    .banner-heading {
      font-size: 1.35rem;
      font-weight: 800;
      color: #0F172A;
      margin: 2px 0 4px;
    }
    .banner-sub {
      font-size: 0.85rem;
      color: #64748B;
      margin: 0;
    }

    .quick-category-action-buttons {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }
    .cat-action-btn {
      background: #F8FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 10px;
      padding: 0.85rem 1rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
      text-align: left;
      transition: all 0.2s ease;
    }
    .cat-action-btn:hover {
      background: #FFFFFF;
      border-color: #CBD5E1;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    }
    .cat-action-btn.selected {
      background: #FFFFFF;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.1);
    }
    .cat-action-btn.cat-confirmed.selected {
      border-color: #10B981;
      background: #F0FDF4;
    }
    .cat-action-btn.cat-previous.selected {
      border-color: #0284C7;
      background: #F0F9FF;
    }
    .cat-action-btn.cat-cancelled.selected {
      border-color: #EF4444;
      background: #FEF2F2;
    }
    .cat-action-btn.cat-all.selected {
      border-color: #0F172A;
      background: #F8FAFC;
    }
    .btn-icon { font-size: 1.25rem; }
    .btn-labels { display: flex; flex-direction: column; }
    .btn-labels strong {
      font-size: 0.85rem;
      color: #0F172A;
      line-height: 1.2;
    }
    .btn-labels small {
      font-size: 0.72rem;
      color: #64748B;
      margin-top: 3px;
      font-weight: 600;
    }

    /* MAIN TABS NAV */
    .profile-tabs-nav {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 2rem;
      border-bottom: 2px solid #E2E8F0;
      padding-bottom: 0.25rem;
      overflow-x: auto;
    }
    .tab-nav-btn {
      background: none;
      border: none;
      padding: 0.85rem 1.25rem;
      font-size: 0.95rem;
      font-weight: 700;
      color: #64748B;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      border-bottom: 3px solid transparent;
      margin-bottom: -4px;
      transition: all 0.2s ease;
      white-space: nowrap;
    }
    .tab-nav-btn:hover { color: #0F172A; }
    .tab-nav-btn.active {
      color: #E8590C;
      border-bottom-color: #E8590C;
    }

    /* FILTER PILLS BAR */
    .filter-pills-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.75rem;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .pills-group {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .filter-pill {
      background: #FFFFFF;
      border: 1.5px solid #E2E8F0;
      border-radius: 999px;
      padding: 0.5rem 1rem;
      font-size: 0.82rem;
      font-weight: 700;
      color: #475569;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      transition: all 0.2s ease;
    }
    .filter-pill:hover { border-color: #CBD5E1; }
    .filter-pill.active {
      background: #0F172A;
      border-color: #0F172A;
      color: #FFFFFF;
    }
    .pill-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .confirmed-dot { background: #10B981; }
    .previous-dot { background: #0284C7; }
    .cancelled-dot { background: #EF4444; }

    .search-input {
      padding: 0.5rem 1rem;
      border: 1.5px solid #CBD5E1;
      border-radius: 8px;
      font-size: 0.85rem;
      min-width: 260px;
    }

    /* BOOKINGS GRID */
    .bookings-grid {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .pkg-booking-card {
      background: #FFFFFF;
      border: 1.5px solid #E2E8F0;
      border-radius: 14px;
      display: grid;
      grid-template-columns: 240px 1fr;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
      transition: all 0.2s ease;
    }
    .pkg-booking-card:hover {
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
      border-color: #CBD5E1;
    }
    .card-cancelled {
      border-left: 5px solid #EF4444;
      background: #FFFBFB;
    }
    .card-previous {
      border-left: 5px solid #0284C7;
    }

    .card-media-col {
      position: relative;
    }
    .card-pkg-image {
      width: 100%;
      height: 100%;
      min-height: 200px;
      object-fit: cover;
    }
    .media-category-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      background: rgba(15, 23, 42, 0.85);
      color: #FFFFFF;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
      backdrop-filter: blur(4px);
    }

    .card-content-col {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .card-top-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .booking-ref-tag {
      font-size: 0.75rem;
      font-weight: 800;
      color: #64748B;
      letter-spacing: 0.5px;
    }
    .timing-badge {
      font-size: 0.72rem;
      font-weight: 700;
      background: #ECFDF5;
      color: #047857;
      padding: 2px 8px;
      border-radius: 4px;
      margin-left: 6px;
    }
    .timing-previous {
      background: #F0F9FF;
      color: #0369A1;
    }
    .timing-cancelled {
      background: #FEF2F2;
      color: #B91C1C;
    }

    .status-pills-row {
      display: flex;
      gap: 0.4rem;
    }
    .badge {
      font-size: 0.7rem;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 4px;
    }
    .badge-success { background: #ECFDF5; color: #047857; }
    .badge-warning { background: #FEF3C7; color: #B45309; }
    .badge-danger { background: #FEE2E2; color: #991B1B; }
    .badge-info { background: #E0F2FE; color: #0369A1; }

    .card-pkg-title {
      font-size: 1.25rem;
      font-weight: 800;
      color: #0F172A;
      margin: 0 0 0.25rem;
    }
    .card-pkg-title a {
      color: inherit;
      text-decoration: none;
    }
    .card-pkg-title a:hover { color: #E8590C; }
    .card-hotel-line {
      font-size: 0.85rem;
      color: #475569;
      margin: 0 0 1rem;
    }

    .card-meta-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.75rem;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
    }
    .meta-item { display: flex; flex-direction: column; }
    .meta-lbl {
      font-size: 0.65rem;
      font-weight: 700;
      color: #64748B;
      text-transform: uppercase;
    }
    .meta-val {
      font-size: 0.85rem;
      color: #0F172A;
      margin-top: 2px;
    }
    .price-val {
      font-size: 1.1rem;
      color: #E8590C;
      font-weight: 800;
    }

    .cancellation-breakdown-box {
      background: #FEF2F2;
      border: 1px solid #FCA5A5;
      border-radius: 8px;
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
      font-size: 0.8rem;
    }
    .cancel-reason-line { color: #991B1B; margin-bottom: 4px; }
    .cancel-financials-line {
      display: flex;
      gap: 1rem;
      color: #7F1D1D;
      flex-wrap: wrap;
    }
    .refund-status-tag {
      background: #FFFFFF;
      padding: 1px 6px;
      border-radius: 4px;
      font-weight: 700;
    }

    .card-actions-row {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      flex-wrap: wrap;
      padding-top: 0.5rem;
    }
    .btn-sm {
      padding: 0.45rem 0.85rem;
      font-size: 0.82rem;
      font-weight: 700;
      border-radius: 6px;
      text-decoration: none;
      cursor: pointer;
    }
    .btn-pay-now {
      background: #E8590C;
      color: #FFFFFF;
      border: none;
    }
    .btn-cancel-booking {
      background: none;
      border: 1px solid #FCA5A5;
      color: #DC2626;
    }
    .btn-cancel-booking:hover {
      background: #FEE2E2;
    }

    /* SETTINGS CARD */
    .settings-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 2.25rem 2.5rem;
      border: 1px solid #E2E8F0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
      max-width: 800px;
    }
    .card-heading-box {
      margin-bottom: 1.75rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #E2E8F0;
    }
    .card-heading-box h2 {
      font-size: 1.5rem;
      color: #0F172A;
      margin: 0 0 0.35rem;
      font-weight: 800;
    }
    .card-heading-box p { font-size: 0.85rem; color: #64748B; margin: 0; }
    .form-subsection-title {
      font-size: 1rem;
      font-weight: 700;
      color: #0F172A;
      margin: 0 0 1rem;
    }
    .form-grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
      margin-bottom: 1rem;
    }
    .form-grid-3 {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 1.25rem;
      margin-bottom: 1rem;
    }
    .form-group { display: flex; flex-direction: column; }
    .form-label {
      font-size: 0.78rem;
      font-weight: 700;
      color: #0F172A;
      margin-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .form-control {
      padding: 0.65rem 0.85rem;
      border: 1.5px solid #CBD5E1;
      border-radius: 8px;
      font-size: 0.9rem;
      color: #0F172A;
    }
    .disabled-input {
      background: #F1F5F9;
      color: #64748B;
      cursor: not-allowed;
    }
    .form-submit-row { margin-top: 1.5rem; }
    .btn-save {
      padding: 0.75rem 1.75rem;
      font-size: 0.95rem;
      font-weight: 800;
    }
    .section-divider {
      border: 0;
      border-top: 1px solid #E2E8F0;
      margin: 2rem 0;
    }

    .security-info-box {
      background: #F0FDF4;
      border: 1px solid #BBF7D0;
      border-radius: 8px;
      padding: 1rem 1.25rem;
      display: flex;
      gap: 0.75rem;
      align-items: center;
      color: #166534;
      font-size: 0.85rem;
    }

    /* PERKS GRID */
    .perks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .perk-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 1.75rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
    }
    .perk-icon { font-size: 2rem; display: block; margin-bottom: 0.75rem; }
    .perk-card h3 { font-size: 1.1rem; color: #0F172A; font-weight: 800; margin: 0 0 0.5rem; }
    .perk-card p { font-size: 0.85rem; color: #475569; line-height: 1.5; margin: 0; }
    .helpline-num { display: block; font-size: 1.1rem; color: #E8590C; margin: 0.5rem 0 2px; }

    /* EMPTY & LOADING */
    .empty-state-card {
      background: #FFFFFF;
      border-radius: 14px;
      border: 1.5px dashed #CBD5E1;
      padding: 4rem 2rem;
      text-align: center;
      color: #64748B;
    }
    .empty-icon { font-size: 3rem; margin-bottom: 1rem; }
    .empty-state-card h3 { font-size: 1.35rem; color: #0F172A; margin: 0 0 0.5rem; }
    .btn-empty-cta { margin-top: 1.25rem; }
    .loading-state {
      text-align: center;
      padding: 4rem 0;
      color: #64748B;
    }
    .spinner {
      width: 44px;
      height: 44px;
      border: 4px solid #E2E8F0;
      border-top-color: #E8590C;
      border-radius: 50%;
      margin: 0 auto 1rem;
      animation: spin 1s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* MODAL */
    .modal-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.7);
      backdrop-filter: blur(4px);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .modal-dialog {
      background: #FFFFFF;
      border-radius: 14px;
      max-width: 500px;
      width: 100%;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
      overflow: hidden;
    }
    .modal-header {
      background: #0F172A;
      color: #FFFFFF;
      padding: 1.25rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .modal-header h3 { font-size: 1.1rem; color: #FFFFFF; margin: 0; }
    .close-x { background: none; border: none; color: #FFFFFF; font-size: 1.25rem; cursor: pointer; }
    .modal-body { padding: 1.5rem; }
    .modal-intro { font-size: 0.95rem; color: #0F172A; margin-bottom: 1rem; }
    .cancellation-policy-callout {
      background: #FEF2F2;
      border: 1px solid #FCA5A5;
      padding: 1rem;
      border-radius: 8px;
      font-size: 0.85rem;
      color: #991B1B;
    }
    .refund-calc-preview {
      margin-top: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px dashed #F87171;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .refund-calc-preview div { display: flex; justify-content: space-between; font-size: 0.8rem; }
    .modal-footer {
      background: #F8FAFC;
      border-top: 1px solid #E2E8F0;
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }

    @media (max-width: 850px) {
      .pkg-booking-card { grid-template-columns: 1fr; }
      .card-media-col { height: 180px; }
      .card-meta-grid { grid-template-columns: 1fr 1fr; }
      .form-grid-2, .form-grid-3 { grid-template-columns: 1fr; }
    }
  `]
})
export class UserProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  authService = inject(AuthService);
  private bookingService = inject(BookingService);
  private toast = inject(ToastService);
  private route = inject(ActivatedRoute);

  Math = Math;
  today = new Date();

  // Tab State
  activeMainTab = signal<'bookings' | 'settings' | 'security' | 'perks'>('bookings');
  activeBookingFilter = signal<'all' | 'confirmed' | 'previous' | 'cancelled'>('all');
  searchKeyword = '';

  // Bookings State
  allBookings = signal<Booking[]>([]);
  isLoadingBookings = signal<boolean>(true);

  // Cancellation Modal State
  selectedBookingForCancel = signal<Booking | null>(null);
  cancelReason = '';
  isCancelling = signal<boolean>(false);

  // Forms
  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  isUpdatingProfile = signal<boolean>(false);
  isUpdatingPassword = signal<boolean>(false);

  // Filtered computed signals
  confirmedBookings = computed(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return this.allBookings().filter(b => 
      b.bookingStatus === 'confirmed' && 
      (b.travelDate ? b.travelDate.split('T')[0] >= todayStr : true)
    );
  });

  previousBookings = computed(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return this.allBookings().filter(b => 
      b.bookingStatus === 'completed' || 
      (b.bookingStatus === 'confirmed' && b.travelDate && b.travelDate.split('T')[0] < todayStr)
    );
  });

  cancelledBookings = computed(() => {
    return this.allBookings().filter(b => 
      b.bookingStatus === 'cancelled' || b.bookingStatus === 'rejected'
    );
  });

  displayedBookings = computed(() => {
    let list: Booking[] = [];
    const filter = this.activeBookingFilter();

    if (filter === 'confirmed') {
      list = this.confirmedBookings();
    } else if (filter === 'previous') {
      list = this.previousBookings();
    } else if (filter === 'cancelled') {
      list = this.cancelledBookings();
    } else {
      list = this.allBookings();
    }

    if (this.searchKeyword && this.searchKeyword.trim()) {
      const q = this.searchKeyword.toLowerCase().trim();
      list = list.filter(b => 
        (b.packageSnapshot?.name || '').toLowerCase().includes(q) ||
        (b.bookingReference || '').toLowerCase().includes(q) ||
        (b.packageSnapshot?.category || '').toLowerCase().includes(q)
      );
    }

    return list;
  });

  ngOnInit(): void {
    const user = this.authService.currentUser();

    // 1. Initialize Profile Form
    this.profileForm = this.fb.group({
      name: [user?.name || '', [Validators.required]],
      phone: [user?.phone || ''],
      address: this.fb.group({
        street: [user?.address?.street || ''],
        city: [user?.address?.city || ''],
        state: [user?.address?.state || 'Gujarat'],
        pincode: [user?.address?.pincode || '']
      })
    });

    // 2. Initialize Password Form
    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });

    // 3. Load User Bookings
    this.loadUserBookings();

    // 4. Query Params routing for tab switching (e.g. ?tab=bookings&filter=cancelled)
    this.route.queryParams.subscribe(qp => {
      if (qp['tab'] && ['bookings', 'settings', 'security', 'perks'].includes(qp['tab'])) {
        this.activeMainTab.set(qp['tab']);
      }
      if (qp['filter'] && ['all', 'confirmed', 'previous', 'cancelled'].includes(qp['filter'])) {
        this.activeBookingFilter.set(qp['filter']);
      }
    });
  }

  loadUserBookings(): void {
    this.isLoadingBookings.set(true);
    this.bookingService.getMyBookings().subscribe({
      next: (res) => {
        this.isLoadingBookings.set(false);
        if (res.success && res.bookings) {
          this.allBookings.set(res.bookings);
        }
      },
      error: () => {
        this.isLoadingBookings.set(false);
        this.toast.error('Unable to fetch your tour reservations.');
      }
    });
  }

  openCategorizedPackages(category: 'all' | 'confirmed' | 'previous' | 'cancelled' = 'confirmed'): void {
    this.activeMainTab.set('bookings');
    this.activeBookingFilter.set(category);
    setTimeout(() => {
      const el = document.getElementById('categorizedPackagesSection');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }

  switchCategory(category: 'all' | 'confirmed' | 'previous' | 'cancelled'): void {
    this.activeBookingFilter.set(category);
  }

  isPreviousTour(b: Booking): boolean {
    if (b.bookingStatus === 'completed') return true;
    if (b.bookingStatus === 'confirmed' && b.travelDate) {
      const todayStr = new Date().toISOString().split('T')[0];
      return b.travelDate.split('T')[0] < todayStr;
    }
    return false;
  }

  getDaysUntilDeparture(travelDateStr?: string): number {
    if (!travelDateStr) return 0;
    try {
      const target = new Date(travelDateStr);
      const now = new Date();
      const diffTime = target.getTime() - now.getTime();
      return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    } catch {
      return 0;
    }
  }

  openCancelModal(booking: Booking): void {
    this.selectedBookingForCancel.set(booking);
    this.cancelReason = '';
  }

  closeCancelModal(): void {
    if (!this.isCancelling()) {
      this.selectedBookingForCancel.set(null);
    }
  }

  confirmCancellation(): void {
    const b = this.selectedBookingForCancel();
    if (!b) return;

    this.isCancelling.set(true);
    this.bookingService.cancelBooking(b._id, this.cancelReason || 'Personal schedule change').subscribe({
      next: (res) => {
        this.isCancelling.set(false);
        this.closeCancelModal();
        if (res.success) {
          this.toast.success(res.message, 'Cancellation Processed');
          this.loadUserBookings();
        }
      },
      error: (err) => {
        this.isCancelling.set(false);
        const msg = err.error?.message || 'Cancellation could not be completed.';
        this.toast.error(msg);
      }
    });
  }

  onUpdateProfile(): void {
    if (this.profileForm.invalid) return;

    this.isUpdatingProfile.set(true);
    this.authService.updateProfile(this.profileForm.value).subscribe({
      next: () => {
        this.isUpdatingProfile.set(false);
        this.toast.success('Your official profile details have been saved.');
      },
      error: (err) => {
        this.isUpdatingProfile.set(false);
        this.toast.error(err.error?.message || 'Failed to update profile.');
      }
    });
  }

  onChangePassword(): void {
    if (this.passwordForm.invalid) return;

    this.isUpdatingPassword.set(true);
    this.authService.changePassword(this.passwordForm.value).subscribe({
      next: () => {
        this.isUpdatingPassword.set(false);
        this.toast.success('Password changed successfully.');
        this.passwordForm.reset();
      },
      error: (err) => {
        this.isUpdatingPassword.set(false);
        this.toast.error(err.error?.message || 'Failed to change password.');
      }
    });
  }

  getBookingCardImage(b: Booking): string {
    return b.packageSnapshot?.image || getCategoryHeroImage(b.packageSnapshot?.category);
  }

  onBookingCardImgErr(e: Event): void {
    const el = e.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    }
  }
}