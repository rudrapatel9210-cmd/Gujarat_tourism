import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../../core/services/booking.service';
import { ToastService } from '../../../core/services/toast.service';
import { Booking } from '../../../core/models/booking.model';
import {
  getCategoryHeroImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../../core/constants/destination-images';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="my-bookings-page">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <div>
            <span class="editorial-subtitle text-gold">Official Gujarat Tourism Traveller Area</span>
            <h2>My Tour Reservations</h2>
            <p>Track confirmed packages, view official boarding vouchers, or check cancelled/rejected tours.</p>
          </div>
          <a routerLink="/packages" class="btn btn-primary">+ Book Another Tour</a>
        </div>

        <!-- Filter Pills & Search Bar -->
        <div class="filter-bar">
          <div class="filter-pills">
            <button 
              type="button" 
              class="pill-btn" 
              [class.active]="activeFilter() === 'all'"
              (click)="activeFilter.set('all')"
            >
              All Bookings ({{ bookings().length }})
            </button>

            <button 
              type="button" 
              class="pill-btn pill-confirmed" 
              [class.active]="activeFilter() === 'confirmed'"
              (click)="activeFilter.set('confirmed')"
            >
              <span class="dot dot-green"></span>
              Confirmed & Upcoming ({{ confirmedBookings().length }})
            </button>

            <button 
              type="button" 
              class="pill-btn pill-previous" 
              [class.active]="activeFilter() === 'previous'"
              (click)="activeFilter.set('previous')"
            >
              <span class="dot dot-blue"></span>
              Previous Tours ({{ previousBookings().length }})
            </button>

            <button 
              type="button" 
              class="pill-btn pill-cancelled" 
              [class.active]="activeFilter() === 'cancelled'"
              (click)="activeFilter.set('cancelled')"
            >
              <span class="dot dot-red"></span>
              Cancelled / Rejected ({{ cancelledBookings().length }})
            </button>
          </div>

          <div class="search-box">
            <input 
              type="text" 
              [(ngModel)]="searchKeyword" 
              placeholder="Search by package name, ref code..." 
              class="form-control-search"
            />
          </div>
        </div>

        <!-- Bookings List -->
        <div class="bookings-list" *ngIf="!isLoading() && displayedBookings().length > 0">
          <div 
            *ngFor="let b of displayedBookings()" 
            class="luxury-card booking-item-card"
            [class.border-cancelled]="b.bookingStatus === 'cancelled'"
            [class.border-previous]="isPreviousTour(b)"
          >
            <div class="item-img-col">
              <img [src]="getBookingImg(b)" [alt]="b.packageSnapshot?.name" (error)="onBookingImgErr($event)" />
              <span class="img-badge">{{ b.packageSnapshot?.category || 'Gujarat Tour' }}</span>
            </div>

            <div class="item-info-col">
              <div class="top-row">
                <span class="ref-code">REF: {{ b.bookingReference }}</span>
                <div class="status-tags">
                  <span class="badge" [ngClass]="getStatusBadgeClass(b)">
                    {{ getDisplayStatus(b) }}
                  </span>
                  <span class="badge" [class.badge-success]="b.paymentStatus === 'paid'" [class.badge-gold]="b.paymentStatus === 'unpaid'">
                    {{ b.paymentStatus === 'paid' ? 'PAID' : 'PAY ON ARRIVAL' }}
                  </span>
                </div>
              </div>

              <h3 class="pkg-name">
                <a [routerLink]="['/packages', b.packageSnapshot?.slug || '']">{{ b.packageSnapshot?.name }}</a>
              </h3>
              <p class="hotel-class">🏨 {{ b.packageSnapshot?.hotelType }} • ⏱️ {{ b.packageSnapshot?.durationText }}</p>

              <div class="meta-details-grid">
                <div>
                  <span class="meta-label">Departure Date:</span>
                  <strong>📅 {{ b.travelDate | date:'mediumDate' }}</strong>
                </div>
                <div>
                  <span class="meta-label">Party Size:</span>
                  <strong>👥 {{ b.travellerCount }} {{ b.travellerCount === 1 ? 'Guest' : 'Guests' }}</strong>
                </div>
                <div>
                  <span class="meta-label">Total Amount:</span>
                  <strong class="price-highlight">₹{{ b.totalAmount?.toLocaleString('en-IN') }}</strong>
                </div>
              </div>

              <!-- Cancellation note if cancelled -->
              <div class="cancellation-summary" *ngIf="b.bookingStatus === 'cancelled' && b.cancellation">
                <div class="cancel-reason">
                  <strong>Cancellation Reason:</strong> {{ b.cancellation.reason || 'Personal schedule change' }}
                </div>
                <div class="cancel-numbers">
                  <span>20% Policy Fee: <strong>₹{{ b.cancellation.deductionAmount?.toLocaleString('en-IN') }}</strong></span>
                  <span>Eligible Refund: <strong class="text-success">₹{{ b.cancellation.eligibleRefundAmount?.toLocaleString('en-IN') }}</strong></span>
                  <span class="badge badge-sm">Refund: {{ (b.cancellation.refundStatus || 'pending') | uppercase }}</span>
                </div>
              </div>

              <div class="item-actions">
                <!-- If Unpaid and active, show Pay Now button -->
                <a 
                  *ngIf="b.paymentStatus === 'unpaid' && b.bookingStatus !== 'cancelled'" 
                  [routerLink]="['/booking/confirmation', b.bookingReference]" 
                  [queryParams]="{ pay: 'true' }" 
                  class="btn btn-primary btn-sm btn-pay-now"
                >
                  💳 Pay Online Now (₹{{ b.totalAmount?.toLocaleString('en-IN') }})
                </a>

                <!-- View Voucher Button -->
                <a [routerLink]="['/booking/confirmation', b.bookingReference]" class="btn btn-outline btn-sm">
                  📄 View & Print Voucher
                </a>

                <!-- Rebook button if cancelled or previous -->
                <a 
                  *ngIf="b.bookingStatus === 'cancelled' || isPreviousTour(b)" 
                  [routerLink]="['/packages', b.packageSnapshot?.slug || '']" 
                  class="btn btn-primary btn-sm"
                >
                  🔁 Book Again
                </a>

                <!-- Cancel Booking if active and upcoming -->
                <button 
                  *ngIf="b.bookingStatus === 'confirmed' && !isPreviousTour(b)" 
                  (click)="openCancelModal(b)" 
                  class="btn btn-sm btn-cancel"
                >
                  ✕ Cancel Booking
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div class="empty-bookings text-center" *ngIf="!isLoading() && displayedBookings().length === 0">
          <span class="empty-icon">🎫</span>
          <h3>No Bookings Found in This Section</h3>
          <p>Explore our curated Gujarat official tour packages and plan your memorable journey today!</p>
          <a routerLink="/packages" class="btn btn-primary btn-lg" style="margin-top: 1.5rem;">Explore Tour Packages →</a>
        </div>

        <!-- Loading State -->
        <div class="loading-state text-center" *ngIf="isLoading()">
          <div class="spinner"></div>
          <p>Retrieving your travel reservations...</p>
        </div>

        <!-- Cancellation Modal -->
        <div class="modal-backdrop" *ngIf="selectedBookingForCancel() as b" (click)="closeCancelModal()">
          <div class="modal-dialog" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h4>Confirm Reservation Cancellation</h4>
              <button (click)="closeCancelModal()" class="close-btn">×</button>
            </div>
            <div class="modal-body">
              <p>You are requesting cancellation for booking reference <strong>{{ b.bookingReference }}</strong> ({{ b.packageSnapshot?.name }}).</p>

              <div class="policy-notice-box">
                <h5>Official 20% Cancellation Terms:</h5>
                <p>
                  As per Gujarat Tourism terms, cancellations incur an administrative deduction fee of 
                  <strong>20% (₹{{ (b.totalAmount * 0.2).toLocaleString('en-IN') }})</strong>.
                </p>
                <p>
                  Eligible refund balance: <strong class="text-success">₹{{ (b.totalAmount * 0.8).toLocaleString('en-IN') }}</strong>.
                </p>
              </div>

              <div class="form-group" style="margin-top: 1rem;">
                <label class="form-label">Please state your reason for cancellation *</label>
                <textarea 
                  [(ngModel)]="cancelReason" 
                  rows="3" 
                  class="form-control" 
                  placeholder="e.g. Schedule change, emergency, or trip postponement..."
                ></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button (click)="closeCancelModal()" class="btn btn-outline btn-sm">Keep Booking</button>
              <button (click)="submitCancellation()" [disabled]="!cancelReason" class="btn btn-danger btn-sm">
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .my-bookings-page {
      padding: 3rem 1.5rem 5rem;
      background: var(--color-gray-50);
      min-height: 85vh;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1.5rem;
    }
    .page-header h2 { font-size: 2.25rem; color: var(--color-navy); margin: 0.25rem 0; }
    .page-header p { color: var(--color-gray-600); }

    /* FILTER BAR */
    .filter-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .filter-pills {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .pill-btn {
      background: var(--color-white);
      border: 1.5px solid var(--color-gray-200);
      border-radius: var(--radius-full);
      padding: 0.5rem 1rem;
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--color-gray-700);
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      transition: all var(--transition-fast);
    }
    .pill-btn:hover { border-color: var(--color-gray-300); }
    .pill-btn.active {
      background: var(--color-navy);
      border-color: var(--color-navy);
      color: var(--color-white);
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .dot-green { background: #10B981; }
    .dot-blue { background: #0284C7; }
    .dot-red { background: #EF4444; }

    .form-control-search {
      padding: 0.5rem 1rem;
      border: 1.5px solid var(--color-gray-300);
      border-radius: var(--radius-md);
      font-size: 0.85rem;
      min-width: 250px;
    }

    .bookings-list {
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }
    .booking-item-card {
      display: grid;
      grid-template-columns: 260px 1fr;
      overflow: hidden;
      background: var(--color-white);
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-gray-200);
      box-shadow: var(--shadow-sm);
      transition: all var(--transition-fast);
    }
    .booking-item-card:hover {
      box-shadow: var(--shadow-md);
      border-color: var(--color-gray-300);
    }
    .border-cancelled {
      border-left: 5px solid #EF4444;
      background: #FFFDFD;
    }
    .border-previous {
      border-left: 5px solid #0284C7;
    }

    .item-img-col {
      position: relative;
    }
    .item-img-col img {
      width: 100%;
      height: 100%;
      min-height: 200px;
      object-fit: cover;
    }
    .img-badge {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(15, 23, 42, 0.85);
      color: #FFFFFF;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 4px;
      backdrop-filter: blur(4px);
    }

    .item-info-col {
      padding: 1.5rem 2rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .top-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .ref-code { font-family: monospace; font-size: 0.85rem; color: var(--color-gray-500); font-weight: 700; }
    .status-tags { display: flex; gap: 0.5rem; }
    .pkg-name { font-size: 1.35rem; color: var(--color-navy); margin-bottom: 0.25rem; font-weight: 800; }
    .pkg-name a { color: inherit; text-decoration: none; }
    .pkg-name a:hover { color: var(--color-saffron); }
    .hotel-class { font-size: 0.85rem; color: var(--color-saffron); font-weight: 600; margin-bottom: 1rem; }

    .meta-details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.75rem;
      background: var(--color-gray-50);
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      margin-bottom: 1rem;
      border: 1px solid var(--color-gray-200);
    }
    .meta-label { font-size: 0.7rem; color: var(--color-gray-500); display: block; text-transform: uppercase; }
    .price-highlight { color: var(--color-saffron); font-size: 1.1rem; }

    .cancellation-summary {
      background: #FEF2F2;
      border: 1px solid #FCA5A5;
      border-radius: var(--radius-md);
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
      font-size: 0.8rem;
    }
    .cancel-reason { color: #991B1B; margin-bottom: 4px; }
    .cancel-numbers { display: flex; gap: 1rem; color: #7F1D1D; flex-wrap: wrap; }
    .badge-sm { font-size: 0.65rem; background: #FFFFFF; }

    .item-actions {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      flex-wrap: wrap;
    }
    .btn-pay-now {
      background: #E8590C !important;
      border-color: #E8590C !important;
      color: #FFFFFF !important;
      font-weight: 800;
    }
    .btn-cancel {
      background: none;
      border: 1px solid #FCA5A5;
      color: #DC2626;
    }
    .btn-cancel:hover { background: #FEE2E2; }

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
      background: var(--color-white);
      border-radius: var(--radius-lg);
      max-width: 500px;
      width: 100%;
      overflow: hidden;
      box-shadow: var(--shadow-xl);
    }
    .modal-header {
      background: var(--color-navy);
      color: var(--color-white);
      padding: 1.25rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .modal-header h4 { margin: 0; color: var(--color-white); font-size: 1.1rem; }
    .close-btn { background: none; border: none; color: var(--color-white); font-size: 1.5rem; cursor: pointer; }
    .modal-body { padding: 1.5rem; }
    .policy-notice-box {
      background: #FEF2F2;
      border: 1px solid #FCA5A5;
      padding: 1rem;
      border-radius: var(--radius-md);
      font-size: 0.85rem;
      color: #991B1B;
      margin: 1rem 0;
    }
    .policy-notice-box h5 { margin: 0 0 0.25rem; color: #991B1B; font-size: 0.9rem; }
    .modal-footer {
      background: var(--color-gray-50);
      border-top: 1px solid var(--color-gray-200);
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }

    .loading-state, .empty-bookings {
      padding: 5rem 0;
      color: var(--color-gray-500);
    }
    .spinner {
      width: 44px;
      height: 44px;
      border: 4px solid var(--color-gray-200);
      border-top-color: var(--color-saffron);
      border-radius: 50%;
      margin: 0 auto 1rem;
      animation: spin 1s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    @media (max-width: 800px) {
      .booking-item-card { grid-template-columns: 1fr; }
      .item-img-col { height: 180px; }
      .meta-details-grid { grid-template-columns: 1fr 1fr; }
    }
  `]
})
export class MyBookingsComponent implements OnInit {
  private bookingService = inject(BookingService);
  private toast = inject(ToastService);

  bookings = signal<Booking[]>([]);
  isLoading = signal<boolean>(true);
  activeFilter = signal<'all' | 'confirmed' | 'previous' | 'cancelled'>('all');
  searchKeyword = '';

  selectedBookingForCancel = signal<Booking | null>(null);
  cancelReason: string = '';

  confirmedBookings = computed(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return this.bookings().filter(b => 
      b.bookingStatus === 'confirmed' && 
      (b.travelDate ? b.travelDate.split('T')[0] >= todayStr : true)
    );
  });

  previousBookings = computed(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return this.bookings().filter(b => 
      b.bookingStatus === 'completed' || 
      (b.bookingStatus === 'confirmed' && b.travelDate && b.travelDate.split('T')[0] < todayStr)
    );
  });

  cancelledBookings = computed(() => {
    return this.bookings().filter(b => 
      b.bookingStatus === 'cancelled' || b.bookingStatus === 'rejected'
    );
  });

  displayedBookings = computed(() => {
    let list: Booking[] = [];
    const filter = this.activeFilter();

    if (filter === 'confirmed') list = this.confirmedBookings();
    else if (filter === 'previous') list = this.previousBookings();
    else if (filter === 'cancelled') list = this.cancelledBookings();
    else list = this.bookings();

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
    this.loadMyBookings();
  }

  loadMyBookings(): void {
    this.isLoading.set(true);
    this.bookingService.getMyBookings().subscribe({
      next: (res) => {
        this.isLoading.set(false);
        if (res.success && res.bookings) {
          this.bookings.set(res.bookings);
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.toast.error('Unable to fetch tour bookings.');
      }
    });
  }

  isPreviousTour(b: Booking): boolean {
    if (b.bookingStatus === 'completed') return true;
    if (b.bookingStatus === 'confirmed' && b.travelDate) {
      const todayStr = new Date().toISOString().split('T')[0];
      return b.travelDate.split('T')[0] < todayStr;
    }
    return false;
  }

  getDisplayStatus(b: Booking): string {
    if (this.isPreviousTour(b)) return 'COMPLETED';
    return (b.bookingStatus || 'CONFIRMED').toUpperCase();
  }

  getStatusBadgeClass(b: Booking): string {
    if (this.isPreviousTour(b)) return 'badge-info';
    switch (b.bookingStatus) {
      case 'confirmed': return 'badge-success';
      case 'pending': return 'badge-warning';
      case 'cancelled': return 'badge-danger';
      case 'completed': return 'badge-info';
      default: return 'badge-gold';
    }
  }

  openCancelModal(b: Booking): void {
    this.selectedBookingForCancel.set(b);
    this.cancelReason = '';
  }

  closeCancelModal(): void {
    this.selectedBookingForCancel.set(null);
    this.cancelReason = '';
  }

  submitCancellation(): void {
    const booking = this.selectedBookingForCancel();
    if (!booking || !this.cancelReason) return;

    this.bookingService.cancelBooking(booking._id, this.cancelReason).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success(res.message, 'Booking Cancelled');
          this.closeCancelModal();
          this.loadMyBookings();
        }
      },
      error: (err) => {
        this.toast.error(err.error?.message || 'Failed to cancel reservation.');
      }
    });
  }

  getBookingImg(b: Booking): string {
    return b.packageSnapshot?.image || getCategoryHeroImage(b.packageSnapshot?.category);
  }

  onBookingImgErr(e: Event): void {
    const el = e.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    }
  }
}