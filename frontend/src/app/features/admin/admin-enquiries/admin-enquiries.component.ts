import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';
import { ToastService } from '../../../core/services/toast.service';
import { Enquiry } from '../../../core/models/enquiry.model';
import { AdminNavComponent } from '../admin-nav/admin-nav.component';

@Component({
  selector: 'app-admin-enquiries',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, AdminNavComponent],
  template: `
    <app-admin-nav></app-admin-nav>
    <div class="admin-enquiries-page">
      <div class="container">
        <!-- Header -->
        <div class="page-header">
          <div>
            <span class="badge badge-navy">Visitor Desk</span>
            <h2>Contact Enquiries & Assistance</h2>
            <p>Review customer feedback, permit inquiries, and dispatch status updates.</p>
          </div>
          <div class="filter-group">
            <select [(ngModel)]="statusFilter" (change)="loadEnquiries()" class="filter-select">
              <option value="All">All Inquiries</option>
              <option value="new">New</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div class="enquiries-grid" *ngIf="!isLoading() && enquiries().length > 0">
          <div *ngFor="let e of enquiries()" class="luxury-card enquiry-card" [class.new-card]="e.status === 'new'">
            <div class="card-top-row">
              <span class="badge" [ngClass]="getStatusBadge(e.status)">{{ e.status | uppercase }}</span>
              <span class="date-badge">{{ e.createdAt | date:'mediumDate' }}</span>
            </div>

            <h4 class="enquiry-subject">{{ e.subject }}</h4>
            <p class="enquiry-msg">{{ e.message }}</p>

            <div class="contact-details-box">
              <span>👤 <strong>{{ e.name }}</strong></span>
              <span>✉️ {{ e.email }}</span>
              <span>📞 {{ e.phone }}</span>
            </div>

            <!-- Admin Notes & Action -->
            <div class="admin-action-row">
              <select 
                [ngModel]="e.status" 
                (ngModelChange)="updateStatus(e, $event)"
                class="status-select"
              >
                <option value="new">Mark New</option>
                <option value="in_progress">Mark In Progress</option>
                <option value="resolved">Mark Resolved</option>
              </select>

              <button (click)="deleteEnquiry(e)" class="del-btn">Delete ✕</button>
            </div>
          </div>
        </div>

        <div class="empty-state text-center" *ngIf="!isLoading() && enquiries().length === 0">
          <p>No contact enquiries found.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-enquiries-page {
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
    .filter-select {
      padding: 0.6rem 1.25rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-300);
      outline: none;
      background: white;
    }

    .enquiries-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: 1.75rem;
    }
    .enquiry-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 1.75rem;
      display: flex;
      flex-direction: column;
      border: 1px solid var(--color-gray-200);
    }
    .new-card { border-left: 4px solid var(--color-gold); }
    .card-top-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    .date-badge { font-size: 0.8rem; color: var(--color-gray-500); }
    .enquiry-subject { font-size: 1.2rem; color: var(--color-navy); margin-bottom: 0.5rem; }
    .enquiry-msg { font-size: 0.9rem; color: var(--color-gray-700); line-height: 1.6; margin-bottom: 1.25rem; flex: 1; }

    .contact-details-box {
      background: var(--color-gray-50);
      padding: 0.85rem 1rem;
      border-radius: var(--radius-md);
      font-size: 0.825rem;
      color: var(--color-gray-700);
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      margin-bottom: 1.25rem;
    }

    .admin-action-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid var(--color-gray-200);
      padding-top: 1rem;
    }
    .status-select {
      padding: 0.4rem 0.8rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-300);
      font-size: 0.85rem;
      font-weight: 600;
    }
    .del-btn {
      background: none;
      border: none;
      color: var(--color-danger);
      font-size: 0.85rem;
      font-weight: 700;
      cursor: pointer;
    }
    .empty-state { padding: 4rem 0; color: var(--color-gray-500); }
  `]
})
export class AdminEnquiriesComponent implements OnInit {
  private adminService = inject(AdminService);
  private toast = inject(ToastService);

  enquiries = signal<Enquiry[]>([]);
  isLoading = signal<boolean>(true);
  statusFilter: string = 'All';

  ngOnInit(): void {
    this.loadEnquiries();
  }

  loadEnquiries(): void {
    this.isLoading.set(true);
    this.adminService.getEnquiries({ status: this.statusFilter }).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        if (res.success) {
          this.enquiries.set(res.enquiries);
        }
      },
      error: () => this.isLoading.set(false)
    });
  }

  getStatusBadge(status: string): string {
    switch (status) {
      case 'new': return 'badge-gold';
      case 'in_progress': return 'badge-warning';
      case 'resolved': return 'badge-success';
      default: return 'badge-navy';
    }
  }

  updateStatus(enquiry: Enquiry, newStatus: string): void {
    this.adminService.updateEnquiry(enquiry._id, { status: newStatus }).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success(`Enquiry marked as ${newStatus}`);
          this.loadEnquiries();
        }
      }
    });
  }

  deleteEnquiry(enquiry: Enquiry): void {
    if (confirm('Are you sure you want to delete this enquiry?')) {
      this.adminService.deleteEnquiry(enquiry._id).subscribe({
        next: () => {
          this.toast.success('Enquiry deleted');
          this.loadEnquiries();
        }
      });
    }
  }
}
