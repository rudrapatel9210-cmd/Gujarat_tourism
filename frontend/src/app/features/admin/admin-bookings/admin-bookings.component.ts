import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';
import { ToastService } from '../../../core/services/toast.service';
import { Booking } from '../../../core/models/booking.model';
import { AdminNavComponent } from '../admin-nav/admin-nav.component';

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, AdminNavComponent],
  template: `
    <app-admin-nav></app-admin-nav>
    <div class="admin-bookings-page">
      <div class="container">
        <!-- Header -->
        <div class="page-header">
          <div>
            <span class="badge badge-navy">Central Reservations Desk</span>
            <h2>Bookings & Passenger Operations</h2>
            <p>Track all customer reservations, update fulfillment states, and review travel manifests.</p>
          </div>
          <div class="header-filters">
            <input 
              type="text" 
              [(ngModel)]="searchKeyword" 
              (ngModelChange)="onFilterChange()" 
              placeholder="Search reference or guest..." 
              class="search-input"
            />
            <select [(ngModel)]="statusFilter" (change)="onFilterChange()" class="filter-select">
              <option value="All">All Booking Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
            <select [(ngModel)]="paymentFilter" (change)="onFilterChange()" class="filter-select">
              <option value="All">All Payment States</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>
        </div>

        <!-- Table Card -->
        <div class="table-card">
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Booking Ref</th>
                  <th>Customer Info</th>
                  <th>Package Details</th>
                  <th>Travel Date</th>
                  <th>Party</th>
                  <th>Total Amount</th>
                  <th>Booking Status</th>
                  <th>Payment Status</th>
                  <th>Voucher</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let b of bookings()">
                  <td>
                    <strong class="ref-text">{{ b.bookingReference }}</strong>
                    <small class="date-sub">{{ b.createdAt | date:'shortDate' }}</small>
                  </td>
                  <td>
                    <strong>{{ b.contactInfo?.contactName || b.user?.name }}</strong>
                    <span class="contact-sub">{{ b.contactInfo?.contactPhone }}</span>
                    <span class="contact-sub">{{ b.contactInfo?.contactEmail }}</span>
                  </td>
                  <td>
                    <span>{{ b.packageSnapshot?.name }}</span>
                    <small class="tier-sub">{{ b.packageSnapshot?.hotelType }}</small>
                  </td>
                  <td><strong>{{ b.travelDate | date:'mediumDate' }}</strong></td>
                  <td>👥 {{ b.travellerCount }}</td>
                  <td><strong>₹{{ b.totalAmount?.toLocaleString('en-IN') }}</strong></td>
                  <td>
                    <select 
                      [ngModel]="b.bookingStatus" 
                      (ngModelChange)="onStatusChange(b, $event)"
                      class="status-select"
                      [ngClass]="'status-' + b.bookingStatus"
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="pending">Pending</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                  <td>
                    <select 
                      [ngModel]="b.paymentStatus" 
                      (ngModelChange)="onPaymentChange(b, $event)"
                      class="status-select"
                      [ngClass]="'pay-' + b.paymentStatus"
                    >
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                      <option value="refunded">Refunded</option>
                      <option value="failed">Failed</option>
                    </select>
                  </td>
                  <td>
                    <a [routerLink]="['/booking/confirmation', b.bookingReference]" class="view-link">
                      Voucher ↗
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="empty-state text-center" *ngIf="!isLoading() && bookings().length === 0">
            <p>No bookings matching the current filters.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-bookings-page {
      padding: 3rem 1.5rem 5rem;
      background: var(--color-gray-50);
      min-height: 85vh;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2.5rem;
      flex-wrap: wrap;
      gap: 1.5rem;
    }
    .page-header h2 { font-size: 2rem; color: var(--color-navy); margin: 0.35rem 0; }
    .header-filters { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .search-input {
      padding: 0.5rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--color-gray-300); outline: none;
    }
    .filter-select {
      padding: 0.5rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--color-gray-300); outline: none; background: white;
    }

    .table-card {
      background: var(--color-white); border-radius: var(--radius-xl); padding: 2rem; box-shadow: var(--shadow-sm); border: 1px solid var(--color-gray-200);
    }
    .table-responsive { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
    .data-table th, .data-table td { padding: 0.85rem 0.75rem; text-align: left; border-bottom: 1px solid var(--color-gray-200); }
    .data-table th { background: var(--color-gray-50); font-weight: 700; color: var(--color-navy); font-size: 0.75rem; text-transform: uppercase; }
    .ref-text { font-family: monospace; font-size: 0.8rem; color: var(--color-navy); }
    .date-sub { display: block; font-size: 0.7rem; color: var(--color-gray-500); }
    .contact-sub { display: block; font-size: 0.75rem; color: var(--color-gray-600); }
    .tier-sub { display: block; font-size: 0.75rem; color: var(--color-gray-500); }
    
    .status-select {
      padding: 0.3rem 0.6rem; border-radius: var(--radius-sm); border: 1px solid var(--color-gray-300); font-size: 0.8rem; font-weight: 600; outline: none;
    }
    .status-confirmed { background: #d1fae5; color: #065f46; border-color: #a7f3d0; }
    .status-pending { background: #fef3c7; color: #92400e; border-color: #fde68a; }
    .status-cancelled { background: #fee2e2; color: #991b1b; border-color: #fca5a5; }
    .status-completed { background: #e0e7ff; color: #3730a3; border-color: #c7d2fe; }

    .pay-paid { background: #d1fae5; color: #065f46; }
    .pay-unpaid { background: #fef3c7; color: #92400e; }

    .view-link { color: var(--color-navy); font-weight: 700; }
    .view-link:hover { color: var(--color-gold); }
    .empty-state { padding: 3rem 0; color: var(--color-gray-500); }
  `]
})
export class AdminBookingsComponent implements OnInit {
  private adminService = inject(AdminService);
  private toast = inject(ToastService);

  bookings = signal<Booking[]>([]);
  isLoading = signal<boolean>(true);

  searchKeyword: string = '';
  statusFilter: string = 'All';
  paymentFilter: string = 'All';

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.isLoading.set(true);
    this.adminService
      .getAllBookings({
        search: this.searchKeyword,
        status: this.statusFilter,
        paymentStatus: this.paymentFilter,
        limit: 50
      })
      .subscribe({
        next: (res) => {
          this.isLoading.set(false);
          if (res.success) {
            this.bookings.set(res.bookings);
          }
        },
        error: () => this.isLoading.set(false)
      });
  }

  onFilterChange(): void {
    this.loadBookings();
  }

  onStatusChange(booking: Booking, newStatus: string): void {
    this.adminService.updateBookingStatus(booking._id, { bookingStatus: newStatus }).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success(`Booking status updated to ${newStatus}`);
          this.loadBookings();
        }
      }
    });
  }

  onPaymentChange(booking: Booking, newPayment: string): void {
    this.adminService.updateBookingStatus(booking._id, { paymentStatus: newPayment }).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success(`Payment status updated to ${newPayment}`);
          this.loadBookings();
        }
      }
    });
  }
}
