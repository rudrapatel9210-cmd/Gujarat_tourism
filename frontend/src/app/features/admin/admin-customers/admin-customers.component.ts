import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';
import { User } from '../../../core/models/user.model';
import { AdminNavComponent } from '../admin-nav/admin-nav.component';

@Component({
  selector: 'app-admin-customers',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, AdminNavComponent],
  template: `
    <app-admin-nav></app-admin-nav>
    <div class="admin-customers-page">
      <div class="container">
        <!-- Header -->
        <div class="page-header">
          <div>
            <span class="badge badge-navy">Registered Travellers</span>
            <h2>Customer Directory</h2>
            <p>Manage customer accounts, view booking history statistics, and contact information.</p>
          </div>
          <div class="search-box">
            <input 
              type="text" 
              [(ngModel)]="searchKeyword" 
              (ngModelChange)="onSearchChange()" 
              placeholder="Search by name, email, phone..." 
              class="search-input"
            />
          </div>
        </div>

        <div class="table-card">
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Email Address</th>
                  <th>Phone</th>
                  <th>City / State</th>
                  <th>Total Reservations</th>
                  <th>Total Value Spent</th>
                  <th>Member Since</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let c of customers()">
                  <td>
                    <strong>{{ c.name }}</strong>
                  </td>
                  <td>{{ c.email }}</td>
                  <td>{{ c.phone || '—' }}</td>
                  <td>{{ c.address?.city || 'Gujarat' }}, {{ c.address?.state || 'India' }}</td>
                  <td>
                    <span class="badge badge-gold">
                      {{ c.bookingsCount || 0 }} Tours
                    </span>
                  </td>
                  <td>
                    <strong>₹{{ (c.totalSpent || 0).toLocaleString('en-IN') }}</strong>
                  </td>
                  <td>{{ c.createdAt | date:'mediumDate' }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="empty-state text-center" *ngIf="!isLoading() && customers().length === 0">
            <p>No customers found matching the search criteria.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-customers-page {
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
    .search-input {
      padding: 0.6rem 1.25rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-300);
      outline: none;
      min-width: 280px;
    }
    .table-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--color-gray-200);
    }
    .table-responsive { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
    .data-table th, .data-table td { padding: 0.85rem 1rem; text-align: left; border-bottom: 1px solid var(--color-gray-200); }
    .data-table th { background: var(--color-gray-50); font-weight: 700; color: var(--color-navy); font-size: 0.75rem; text-transform: uppercase; }
    .empty-state { padding: 3rem 0; color: var(--color-gray-500); }
  `]
})
export class AdminCustomersComponent implements OnInit {
  private adminService = inject(AdminService);

  customers = signal<User[]>([]);
  isLoading = signal<boolean>(true);
  searchKeyword: string = '';

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.isLoading.set(true);
    this.adminService.getAllCustomers({ search: this.searchKeyword }).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        if (res.success) {
          this.customers.set(res.customers);
        }
      },
      error: () => this.isLoading.set(false)
    });
  }

  onSearchChange(): void {
    this.loadCustomers();
  }
}
