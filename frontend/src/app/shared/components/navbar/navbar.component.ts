import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="site-header" [class.scrolled]="isScrolled()">
      <!-- Main Navigation -->
      <nav class="container nav-container">
        <a routerLink="/" class="brand-logo" (click)="closeMobileMenu()">
          <div class="logo-emblem">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
            </svg>
          </div>
          <div class="brand-text">
            <span class="brand-title">GUJARAT</span>
            <span class="brand-subtitle">TOURISM & TRAVEL</span>
          </div>
        </a>

        <!-- Desktop Navigation Links -->
        <ul class="nav-links">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a></li>
          <li><a routerLink="/destinations" routerLinkActive="active">Destinations</a></li>
          <li><a routerLink="/packages" routerLinkActive="active">Tour Packages</a></li>
          <li><a routerLink="/plan-trip" routerLinkActive="active">Plan Trip</a></li>
          <li><a routerLink="/cuisine" routerLinkActive="active">Gujarati Cuisine</a></li>
          <li><a routerLink="/about" routerLinkActive="active">About Gujarat</a></li>
          <li><a routerLink="/contact" routerLinkActive="active">Contact</a></li>
        </ul>

        <!-- User / Auth Section -->
        <div class="nav-actions">
          <ng-container *ngIf="authService.currentUser() as user; else guestTpl">
            
            <!-- NEW: Categorized Package Management Quick Access Button -->
            <a 
              routerLink="/profile" 
              [queryParams]="{ tab: 'bookings' }" 
              class="nav-my-packages-btn" 
              title="Open Categorized Package Management (Confirmed, Previous & Cancelled)"
            >
              <span class="btn-pkg-icon">📦</span>
              <span class="btn-pkg-label">My Packages</span>
              <span class="category-status-dots">
                <span class="cat-dot dot-green" title="Confirmed Packages"></span>
                <span class="cat-dot dot-blue" title="Previous Tours"></span>
                <span class="cat-dot dot-red" title="Cancelled / Rejected"></span>
              </span>
            </a>

            <div class="user-dropdown-container">
              <button class="user-badge-btn" (click)="toggleUserMenu()">
                <div class="user-avatar">{{ user.name.charAt(0) }}</div>
                <span class="user-name">{{ user.name.split(' ')[0] }}</span>
                <span class="arrow-icon">▾</span>
              </button>

              <div class="user-dropdown-menu" *ngIf="userMenuOpen()">
                <div class="dropdown-header">
                  <strong>{{ user.name }}</strong>
                  <span class="user-role-badge" [class.admin]="user.role === 'admin'">{{ user.role }}</span>
                </div>
                <hr class="dropdown-divider">
                <a routerLink="/profile" class="dropdown-item" (click)="closeAllMenus()">
                  👤 My Profile Dashboard
                </a>
                
                <!-- Categorized Package Management Sub-Menu -->
                <div class="dropdown-category-section">
                  <span class="dropdown-cat-heading">PACKAGE MANAGEMENT</span>
                  <a routerLink="/profile" [queryParams]="{ tab: 'bookings', filter: 'confirmed' }" class="dropdown-item cat-item" (click)="closeAllMenus()">
                    <span class="cat-dot dot-green"></span> Confirmed & Upcoming
                  </a>
                  <a routerLink="/profile" [queryParams]="{ tab: 'bookings', filter: 'previous' }" class="dropdown-item cat-item" (click)="closeAllMenus()">
                    <span class="cat-dot dot-blue"></span> Previous Completed
                  </a>
                  <a routerLink="/profile" [queryParams]="{ tab: 'bookings', filter: 'cancelled' }" class="dropdown-item cat-item" (click)="closeAllMenus()">
                    <span class="cat-dot dot-red"></span> Cancelled / Rejected
                  </a>
                </div>

                <hr class="dropdown-divider">
                <a *ngIf="user.role === 'admin'" routerLink="/admin/dashboard" class="dropdown-item admin-item" (click)="closeAllMenus()">
                  ⚙️ Admin Dashboard
                </a>
                <a *ngIf="user.role === 'admin'" routerLink="/admin/destinations" class="dropdown-item admin-item" (click)="closeAllMenus()">
                  📍 Destinations Manager
                </a>
                <hr class="dropdown-divider" *ngIf="user.role === 'admin'">
                <button class="dropdown-item logout-item" (click)="logout()">
                  🚪 Sign Out
                </button>
              </div>
            </div>
          </ng-container>

          <ng-template #guestTpl>
            <div class="guest-btns">
              <a routerLink="/auth/login" class="btn btn-outline btn-sm">Sign In</a>
              <a routerLink="/auth/register" class="btn btn-primary btn-sm">Register</a>
            </div>
          </ng-template>

          <!-- Mobile Hamburger Toggle -->
          <button class="mobile-toggle" (click)="toggleMobileMenu()" aria-label="Toggle navigation">
            <span class="hamburger-bar" [class.open]="mobileMenuOpen()"></span>
            <span class="hamburger-bar" [class.open]="mobileMenuOpen()"></span>
            <span class="hamburger-bar" [class.open]="mobileMenuOpen()"></span>
          </button>
        </div>
      </nav>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" [class.active]="mobileMenuOpen()">
        <ul class="mobile-nav-links">
          <li><a routerLink="/" (click)="closeMobileMenu()">Home</a></li>
          <li><a routerLink="/destinations" (click)="closeMobileMenu()">Destinations</a></li>
          <li><a routerLink="/packages" (click)="closeMobileMenu()">Tour Packages</a></li>
          <li><a routerLink="/plan-trip" (click)="closeMobileMenu()">Plan Trip</a></li>
          <li><a routerLink="/cuisine" (click)="closeMobileMenu()">Gujarati Cuisine</a></li>
          <li><a routerLink="/about" (click)="closeMobileMenu()">About Gujarat</a></li>
          <li><a routerLink="/contact" (click)="closeMobileMenu()">Contact</a></li>
          
          <ng-container *ngIf="authService.currentUser() as user">
            <li class="mobile-divider"></li>
            <li><a routerLink="/profile" (click)="closeMobileMenu()">My Profile</a></li>
            <li><a routerLink="/my-bookings" (click)="closeMobileMenu()">My Bookings</a></li>
            <li *ngIf="user.role === 'admin'"><a routerLink="/admin/dashboard" (click)="closeMobileMenu()">Admin Dashboard</a></li>
            <li><a (click)="logout(); closeMobileMenu()" class="text-danger">Sign Out</a></li>
          </ng-container>
        </ul>
      </div>
    </header>
  `,
  styles: [`
    .site-header {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: #FFFFFF;
      transition: all var(--transition-normal);
      border-bottom: 1px solid var(--color-border);
    }
    .site-header.scrolled {
      box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.08);
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(8px);
    }

    /* Announcement Bar */
    .top-announcement {
      background: var(--color-primary-light);
      color: #9A3412;
      font-size: 0.8rem;
      padding: 0.45rem 0;
      border-bottom: 1px solid rgba(232, 89, 12, 0.15);
      font-weight: 500;
    }
    .announcement-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    .announcement-left {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .announcement-badge {
      background: var(--color-primary);
      color: #FFFFFF;
      padding: 0.15rem 0.5rem;
      border-radius: var(--radius-full);
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .top-contact {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }
    .contact-item {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      color: #9A3412;
      transition: color var(--transition-fast);
    }
    .contact-item:hover {
      color: var(--color-primary-hover);
    }
    .divider { opacity: 0.3; }

    /* Nav Container */
    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 72px;
      max-width: 1400px;
      width: 100%;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: var(--color-dark);
      flex-shrink: 0;
    }
    .logo-emblem {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: linear-gradient(135deg, var(--color-primary) 0%, #EA580C 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 10px rgba(232, 89, 12, 0.3);
      transition: transform var(--transition-fast);
      flex-shrink: 0;
    }
    .brand-logo:hover .logo-emblem {
      transform: rotate(15deg);
    }
    .brand-text {
      display: flex;
      flex-direction: column;
    }
    .brand-title {
      font-family: var(--font-serif);
      font-weight: 700;
      font-size: 1.25rem;
      letter-spacing: 0.05em;
      color: var(--color-dark);
      line-height: 1.1;
      white-space: nowrap;
    }
    .brand-subtitle {
      font-family: var(--font-sans);
      font-size: 0.65rem;
      font-weight: 700;
      color: var(--color-primary);
      letter-spacing: 0.16em;
      white-space: nowrap;
    }

    /* Navigation Links - Single Line & Cleanly Spaced */
    .nav-links {
      display: flex;
      align-items: center;
      gap: clamp(0.75rem, 1.4vw, 1.25rem);
      list-style: none;
      margin: 0 1rem;
      padding: 0;
      flex-shrink: 0;
    }
    .nav-links a {
      color: var(--color-slate);
      font-size: 0.88rem;
      font-weight: 600;
      position: relative;
      padding: 0.5rem 0.2rem;
      white-space: nowrap;
      transition: color var(--transition-fast);
      text-decoration: none;
      display: inline-block;
    }
    .nav-links a:hover {
      color: var(--color-primary);
    }
    .nav-links a.active {
      color: var(--color-primary);
    }
    .nav-links a.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 2.5px;
      background: var(--color-primary);
      border-radius: var(--radius-full);
    }

    /* Actions with Clear Separation Divider */
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-left: auto;
      padding-left: 1.25rem;
      border-left: 1.5px solid var(--color-border);
      flex-shrink: 0;
    }
    .guest-btns {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    /* NEW: Dedicated Package Management Button in Navbar - Perfectly Sized & Positioned */
    .nav-my-packages-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background: #FFF7ED;
      border: 1.5px solid #FDBA74;
      padding: 0.35rem 0.75rem;
      border-radius: var(--radius-full);
      color: #9A3412;
      font-size: 0.8rem;
      font-weight: 700;
      text-decoration: none;
      box-shadow: 0 1px 4px rgba(232, 89, 12, 0.12);
      transition: all var(--transition-fast);
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav-my-packages-btn:hover {
      background: #E8590C;
      color: #FFFFFF;
      border-color: #E8590C;
      transform: translateY(-1px);
      box-shadow: 0 4px 10px rgba(232, 89, 12, 0.25);
    }
    .btn-pkg-icon { font-size: 0.95rem; }
    .category-status-dots {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      margin-left: 1px;
    }
    .cat-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
    .dot-green { background: #10B981; }
    .dot-blue { background: #0284C7; }
    .dot-red { background: #EF4444; }

    /* Dropdown Category Sub-Section */
    .dropdown-category-section {
      background: #F8FAFC;
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
      padding: 0.35rem 0;
      margin: 0.25rem 0;
    }
    .dropdown-cat-heading {
      display: block;
      padding: 0.25rem 1rem;
      font-size: 0.65rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--color-muted);
      font-weight: 800;
    }
    .cat-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.8rem;
      padding: 0.45rem 1rem;
    }

    /* User Profile Menu */
    .user-dropdown-container {
      position: relative;
    }
    .user-badge-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: var(--color-bg-surface);
      border: 1px solid var(--color-border);
      padding: 0.35rem 0.75rem;
      border-radius: var(--radius-full);
      color: var(--color-dark);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .user-badge-btn:hover {
      background: var(--color-primary-light);
      border-color: var(--color-primary);
    }
    .user-avatar {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--color-primary);
      color: #FFFFFF;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
    }
    .user-name {
      font-size: 0.85rem;
      font-weight: 600;
    }
    .arrow-icon { font-size: 0.7rem; color: var(--color-muted); }

    .user-dropdown-menu {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      background: #FFFFFF;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-luxury);
      min-width: 220px;
      padding: 0.5rem 0;
      z-index: 100;
      animation: fadeIn 0.2s ease;
    }
    .dropdown-header {
      padding: 0.75rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      color: var(--color-dark);
    }
    .user-role-badge {
      font-size: 0.7rem;
      text-transform: uppercase;
      color: var(--color-primary);
      font-weight: 700;
    }
    .user-role-badge.admin {
      color: #DC2626;
    }
    .dropdown-divider {
      border: 0;
      border-top: 1px solid var(--color-border);
      margin: 0.25rem 0;
    }
    .dropdown-item {
      display: block;
      width: 100%;
      text-align: left;
      padding: 0.6rem 1rem;
      color: var(--color-slate);
      font-size: 0.875rem;
      background: none;
      border: none;
      cursor: pointer;
      transition: background var(--transition-fast);
    }
    .dropdown-item:hover {
      background: var(--color-bg-surface);
      color: var(--color-primary);
    }
    .admin-item {
      color: #D97706;
      font-weight: 600;
    }
    .logout-item {
      color: #DC2626;
    }

    /* Mobile */
    .mobile-toggle {
      display: none;
      flex-direction: column;
      justify-content: space-around;
      width: 28px;
      height: 24px;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0;
    }
    .hamburger-bar {
      width: 100%;
      height: 2px;
      background: var(--color-dark);
      border-radius: 2px;
      transition: all var(--transition-fast);
    }

    .mobile-drawer {
      display: none;
    }

    @media (max-width: 1140px) {
      .top-contact { display: none; }
      .nav-links { display: none; }
      .mobile-toggle { display: flex; }
      .mobile-drawer {
        display: block;
        max-height: 0;
        overflow: hidden;
        transition: max-height var(--transition-normal);
        background: #FFFFFF;
        border-top: 1px solid var(--color-border);
      }
      .mobile-drawer.active {
        max-height: 500px;
        padding-bottom: 1rem;
      }
      .mobile-nav-links {
        list-style: none;
        padding: 1rem 1.5rem;
      }
      .mobile-nav-links li {
        padding: 0.6rem 0;
      }
      .mobile-nav-links a {
        color: var(--color-slate);
        font-size: 1rem;
        font-weight: 600;
      }
      .mobile-divider {
        border-top: 1px solid var(--color-border);
        margin: 0.5rem 0;
      }
    }
  `]
})
export class NavbarComponent {
  authService = inject(AuthService);

  isScrolled = signal<boolean>(false);
  userMenuOpen = signal<boolean>(false);
  mobileMenuOpen = signal<boolean>(false);

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled.set(window.scrollY > 20);
      });
    }
  }

  toggleUserMenu() {
    this.userMenuOpen.update(v => !v);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }

  closeAllMenus() {
    this.userMenuOpen.set(false);
    this.mobileMenuOpen.set(false);
  }

  logout() {
    this.closeAllMenus();
    this.authService.logout();
  }
}
