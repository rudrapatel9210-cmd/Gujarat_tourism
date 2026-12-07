import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="admin-subnav">
      <div class="container admin-nav-inner">
        <div class="admin-brand">
          <img
            src="/assets/logo/gujarat-tourism-logo.png"
            alt="Gujarat Tourism Logo"
            class="admin-emblem"
          />
          <div class="brand-text">
            <strong>Gujarat Tourism</strong>
            <span class="badge-role">Admin Console</span>
          </div>
        </div>

        <div class="admin-links">
          <a routerLink="/admin/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-tab">
            📊 Dashboard
          </a>
          <a routerLink="/admin/destinations" routerLinkActive="active" class="nav-tab">
            📍 Destinations
          </a>
          <a routerLink="/admin/packages" routerLinkActive="active" class="nav-tab">
            📦 Tour Packages
          </a>
          <a routerLink="/admin/bookings" routerLinkActive="active" class="nav-tab">
            🎫 Reservations
          </a>
          <a routerLink="/admin/customers" routerLinkActive="active" class="nav-tab">
            👥 Customers
          </a>
          <a routerLink="/admin/enquiries" routerLinkActive="active" class="nav-tab">
            ✉️ Enquiries
          </a>
        </div>

        <div class="admin-actions">
          <a routerLink="/" class="btn-live-site" title="Return to public website">
            🌐 Live Site ↗
          </a>
          <button (click)="logout()" class="btn-logout" title="Sign out of admin console">
            🚪 Logout
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .admin-subnav {
      background: #0F172A;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      position: sticky;
      top: 72px; /* below main navbar */
      z-index: 900;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .admin-nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      padding: 0.75rem 1.5rem;
      flex-wrap: wrap;
    }
    .admin-brand {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .admin-emblem {
      width: 34px;
      height: 34px;
      object-fit: contain;
      display: block;
      flex-shrink: 0;
    }
    .brand-text strong {
      color: #FFFFFF;
      font-size: 0.95rem;
      display: block;
      line-height: 1.1;
    }
    .badge-role {
      font-size: 0.65rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-gold);
    }

    .admin-links {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      flex-wrap: wrap;
    }
    .nav-tab {
      padding: 0.45rem 0.85rem;
      border-radius: var(--radius-md);
      color: rgba(255, 255, 255, 0.75);
      font-size: 0.85rem;
      font-weight: 600;
      text-decoration: none;
      transition: all var(--transition-fast);
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }
    .nav-tab:hover {
      color: #FFFFFF;
      background: rgba(255, 255, 255, 0.08);
    }
    .nav-tab.active {
      color: #0F172A;
      background: var(--color-gold);
      font-weight: 700;
      box-shadow: 0 2px 6px rgba(212, 175, 55, 0.3);
    }

    .admin-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .btn-live-site {
      color: rgba(255, 255, 255, 0.85);
      font-size: 0.8rem;
      font-weight: 600;
      padding: 0.35rem 0.75rem;
      border-radius: var(--radius-full);
      border: 1px solid rgba(255, 255, 255, 0.2);
      text-decoration: none;
      transition: all var(--transition-fast);
    }
    .btn-live-site:hover {
      color: #FFFFFF;
      border-color: #FFFFFF;
      background: rgba(255, 255, 255, 0.08);
    }
    .btn-logout {
      background: none;
      border: none;
      color: #F87171;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
      padding: 0.35rem 0.6rem;
      border-radius: var(--radius-sm);
      transition: all var(--transition-fast);
    }
    .btn-logout:hover {
      background: rgba(239, 68, 68, 0.15);
      color: #EF4444;
    }

    @media (max-width: 900px) {
      .admin-subnav { position: static; }
      .admin-nav-inner { flex-direction: column; align-items: stretch; gap: 0.75rem; }
      .admin-links { overflow-x: auto; padding-bottom: 0.25rem; }
    }
  `]
})
export class AdminNavComponent {
  private authService = inject(AuthService);

  logout(): void {
    this.authService.logout();
  }
}
