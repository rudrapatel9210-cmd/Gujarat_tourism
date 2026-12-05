import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PackageService } from '../../../core/services/package.service';
import { AuthService } from '../../../core/services/auth.service';
import { TourPackage } from '../../../core/models/package.model';
import {
  getCategoryHeroImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../../core/constants/destination-images';

@Component({
  selector: 'app-packages-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- HEADER HERO -->
    <section class="packages-hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content text-center">
        <span class="editorial-subtitle text-gold">Curated Journeys</span>
        <h1 class="page-title">Official Gujarat Tour Packages</h1>
        <p class="page-lead">
          All-inclusive itineraries with verified heritage stays, 4x4 forest safaris, cultural guides, and flexible accommodation tiers.
        </p>
      </div>
    </section>

    <!-- LOGGED IN USER QUICK ACCESS BAR -->
    <div class="user-booking-quicklink-bar" *ngIf="authService.currentUser()">
      <div class="container quicklink-container">
        <div class="quicklink-text">
          <span class="icon">📦</span>
          <span><strong>Track Your Reservations:</strong> View your confirmed, past, or cancelled Gujarat packages.</span>
        </div>
        <a routerLink="/profile" [queryParams]="{ tab: 'bookings' }" class="btn btn-sm btn-quick-packages">
          Open Categorized Package Management →
        </a>
      </div>
    </div>

    <!-- FILTERS BAR -->
    <section class="filters-section">
      <div class="container">
        <div class="filter-controls-card">
          <!-- Top Row: Search and Sort -->
          <div class="controls-top-row">
            <div class="search-box">
              <span class="search-icon">🔍</span>
              <input 
                type="text" 
                [(ngModel)]="searchKeyword" 
                (ngModelChange)="onFilterChange()" 
                placeholder="Search packages (e.g., Kutch, Gir, Somnath, Dwarka)..."
              />
              <button *ngIf="searchKeyword" (click)="searchKeyword = ''; onFilterChange()" class="clear-btn">✕</button>
            </div>

            <!-- Duration Select -->
            <div class="filter-select-group">
              <label>Duration:</label>
              <select [(ngModel)]="selectedDuration" (change)="onFilterChange()">
                <option value="">All Durations</option>
                <option value="3">1 - 3 Days (Short Escapes)</option>
                <option value="5">4 - 6 Days (Classic Trails)</option>
                <option value="7">7+ Days (Grand Circuit)</option>
              </select>
            </div>

            <!-- Sort By -->
            <div class="filter-select-group">
              <label>Sort By:</label>
              <select [(ngModel)]="selectedSort" (change)="loadPackages()">
                <option value="featured">Featured First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="duration_asc">Duration: Shortest</option>
                <option value="duration_desc">Duration: Longest</option>
              </select>
            </div>
          </div>

          <!-- Category Pills -->
          <div class="category-pills-row">
            <span class="pills-label">Categories:</span>
            <div class="pills-scroll">
              <button 
                *ngFor="let cat of categories" 
                class="pill-btn" 
                [class.active]="selectedCategory === cat"
                (click)="onCategorySelect(cat)"
              >
                {{ cat }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PACKAGES LISTING -->
    <section class="section">
      <div class="container">
        <!-- Results Summary -->
        <div class="results-header" *ngIf="!isLoading()">
          <span class="results-count">Showing <strong>{{ total() }}</strong> curated tour packages</span>
          <button *ngIf="hasActiveFilters()" (click)="resetFilters()" class="reset-filters-btn">
            Reset Filters ✕
          </button>
        </div>

        <!-- Skeletons -->
        <div class="packages-grid" *ngIf="isLoading()">
          <div class="skeleton-card" *ngFor="let i of [1,2,3]"></div>
        </div>

        <!-- Package Cards -->
        <div class="packages-grid" *ngIf="!isLoading() && packages().length > 0">
          <div *ngFor="let pkg of packages()" class="luxury-card package-card">
            <div class="card-img-wrap">
              <img [src]="getPackageImage(pkg)" [alt]="pkg.name" (error)="onPkgImgErr($event)" loading="lazy" />
              <span class="duration-badge">{{ pkg.durationText }}</span>
              <span class="avail-badge" *ngIf="pkg.availability">✓ Available</span>
            </div>
            
            <div class="card-body">
              <div class="pkg-top-meta">
                <span class="badge badge-gold">{{ pkg.category }}</span>
                <span class="rating-tag">★ {{ pkg.rating }}</span>
              </div>
              <h3 class="pkg-title">{{ pkg.name }}</h3>
              <p class="pkg-desc">{{ pkg.description | slice:0:130 }}...</p>
              
              <!-- Highlights -->
              <ul class="pkg-highlights">
                <li *ngFor="let h of pkg.highlights | slice:0:3">✦ {{ h }}</li>
              </ul>

              <!-- Accommodation Tiers Preview -->
              <div class="tier-pills-preview">
                <span class="tier-tag">Budget: ₹{{ pkg.accommodationTiers?.budget?.price?.toLocaleString('en-IN') }}</span>
                <span class="tier-tag active-tier">3-Star: ₹{{ pkg.accommodationTiers?.threeStar?.price?.toLocaleString('en-IN') }}</span>
                <span class="tier-tag">4-Star: ₹{{ pkg.accommodationTiers?.fourStar?.price?.toLocaleString('en-IN') }}</span>
              </div>

              <!-- Price Footer & CTAs -->
              <div class="pkg-price-footer">
                <div class="price-box">
                  <span class="price-label">Starting From</span>
                  <span class="price-val">₹{{ pkg.price.toLocaleString('en-IN') }}</span>
                  <span class="price-sub">per person + 5% GST</span>
                </div>
                <div class="pkg-btns">
                  <a [routerLink]="['/packages', pkg.slug]" class="btn btn-outline btn-sm">Itinerary</a>
                  <a [routerLink]="['/booking/create', pkg._id]" class="btn btn-primary btn-sm">Book Tour</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div class="empty-state" *ngIf="!isLoading() && packages().length === 0">
          <span class="empty-icon">🧳</span>
          <h3>No Packages Found</h3>
          <p>No tour packages matched your selected search criteria. Try modifying your filters or view all packages.</p>
          <button (click)="resetFilters()" class="btn btn-primary">View All Packages</button>
        </div>

        <!-- Pagination -->
        <div class="pagination-row" *ngIf="totalPages() > 1">
          <button 
            [disabled]="currentPage() === 1" 
            (click)="changePage(currentPage() - 1)" 
            class="page-btn"
          >
            ← Previous
          </button>
          <span class="page-info">Page {{ currentPage() }} of {{ totalPages() }}</span>
          <button 
            [disabled]="currentPage() === totalPages()" 
            (click)="changePage(currentPage() + 1)" 
            class="page-btn"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .packages-hero {
      position: relative;
      padding: 5rem 0 4rem;
      background: url('/assets/destinations/rani-ki-vav.jpg') center/cover no-repeat;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(7, 11, 25, 0.75) 0%, rgba(7, 11, 25, 0.9) 100%);
    }
    .hero-content {
      position: relative;
      z-index: 2;
    }
    .page-title {
      font-family: var(--font-cinzel);
      font-size: 3rem;
      color: var(--color-white);
      margin-bottom: 0.75rem;
    }
    .page-lead {
      color: rgba(255, 255, 255, 0.85);
      font-size: 1.15rem;
      max-width: 650px;
      margin: 0 auto;
    }

    .filters-section {
      margin-top: -2rem;
      position: relative;
      z-index: 10;
    }
    .filter-controls-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 1.5rem;
      box-shadow: var(--shadow-luxury);
      border: 1px solid var(--color-gray-200);
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
    .controls-top-row {
      display: flex;
      gap: 1.5rem;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
    }
    .search-box {
      flex: 1.5;
      min-width: 280px;
      position: relative;
      display: flex;
      align-items: center;
      background: var(--color-gray-100);
      border-radius: var(--radius-full);
      padding: 0.4rem 1rem;
      border: 1px solid var(--color-gray-300);
    }
    .search-icon { font-size: 1rem; opacity: 0.6; margin-right: 0.5rem; }
    .search-box input {
      border: none;
      background: transparent;
      outline: none;
      width: 100%;
      font-size: 0.95rem;
      color: var(--color-gray-800);
    }
    .clear-btn { background: none; border: none; cursor: pointer; color: var(--color-gray-500); }
    .filter-select-group {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-navy);
    }
    .filter-select-group select {
      padding: 0.5rem 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-300);
      outline: none;
      background: var(--color-white);
    }

    .category-pills-row {
      display: flex;
      align-items: center;
      gap: 1rem;
      border-top: 1px solid var(--color-gray-100);
      padding-top: 1rem;
    }
    .pills-label {
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-navy);
      min-width: 70px;
    }
    .pills-scroll {
      display: flex;
      gap: 0.5rem;
      overflow-x: auto;
      padding-bottom: 4px;
    }
    .pill-btn {
      white-space: nowrap;
      padding: 0.4rem 1rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--color-gray-300);
      background: var(--color-gray-50);
      font-size: 0.825rem;
      font-weight: 600;
      color: var(--color-gray-700);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .pill-btn:hover { background: var(--color-gray-200); color: var(--color-navy); }
    .pill-btn.active {
      background: var(--color-navy);
      color: var(--color-gold);
      border-color: var(--color-navy);
    }

    /* GRID & CARDS */
    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .results-count { font-size: 1rem; color: var(--color-gray-600); }
    .reset-filters-btn { background: none; border: none; color: var(--color-saffron); font-weight: 600; cursor: pointer; }

    .packages-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2.25rem;
    }
    .package-card {
      display: flex;
      flex-direction: column;
    }
    .card-img-wrap {
      position: relative;
      height: 240px;
      overflow: hidden;
    }
    .card-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
      transition: transform var(--transition-slow);
    }
    .package-card:hover .card-img-wrap img {
      transform: scale(1.08);
    }
    .duration-badge {
      position: absolute;
      bottom: 14px;
      left: 14px;
      background: var(--color-navy);
      color: var(--color-white);
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-full);
      font-size: 0.8rem;
      font-weight: 700;
    }
    .avail-badge {
      position: absolute;
      top: 14px;
      right: 14px;
      background: var(--color-success);
      color: var(--color-white);
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.7rem;
      font-weight: 700;
    }
    .card-body {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .pkg-top-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.6rem;
    }
    .rating-tag { font-size: 0.85rem; font-weight: 700; color: #997819; }
    .pkg-title {
      font-size: 1.4rem;
      margin-bottom: 0.5rem;
    }
    .pkg-desc {
      font-size: 0.875rem;
      color: var(--color-gray-600);
      margin-bottom: 1rem;
      line-height: 1.5;
    }
    .pkg-highlights {
      list-style: none;
      margin-bottom: 1.25rem;
    }
    .pkg-highlights li {
      font-size: 0.8rem;
      color: var(--color-gray-700);
      margin-bottom: 0.3rem;
    }

    .tier-pills-preview {
      display: flex;
      gap: 0.4rem;
      flex-wrap: wrap;
      margin-bottom: 1.25rem;
    }
    .tier-tag {
      font-size: 0.725rem;
      padding: 0.2rem 0.5rem;
      border-radius: var(--radius-sm);
      background: var(--color-gray-100);
      color: var(--color-gray-700);
    }
    .active-tier {
      background: rgba(212, 175, 55, 0.15);
      color: #997819;
      font-weight: 600;
    }

    .pkg-price-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid var(--color-gray-200);
      padding-top: 1.25rem;
      margin-top: auto;
    }
    .price-box { display: flex; flex-direction: column; }
    .price-label { font-size: 0.7rem; text-transform: uppercase; color: var(--color-gray-500); }
    .price-val { font-size: 1.45rem; font-weight: 800; color: var(--color-navy); }
    .price-sub { font-size: 0.7rem; color: var(--color-gray-500); }
    .pkg-btns { display: flex; gap: 0.5rem; }

    /* EMPTY STATE */
    .empty-state {
      text-align: center;
      padding: 4rem 1rem;
      background: var(--color-white);
      border-radius: var(--radius-xl);
      border: 1px dashed var(--color-gray-300);
    }
    .empty-icon { font-size: 3rem; margin-bottom: 1rem; display: block; }

    .skeleton-card {
      height: 440px;
      border-radius: var(--radius-lg);
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: skeletonPulse 1.5s infinite;
    }

    .pagination-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1.5rem;
      margin-top: 3.5rem;
    }
    .page-btn {
      padding: 0.6rem 1.25rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--color-gray-300);
      background: var(--color-white);
      cursor: pointer;
      font-weight: 600;
      color: var(--color-navy);
    }
    .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
    .page-info { font-size: 0.9rem; color: var(--color-gray-600); }

    .user-booking-quicklink-bar {
      background: linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%);
      border-bottom: 1px solid #FDBA74;
      padding: 0.75rem 1rem;
    }
    .quicklink-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .quicklink-text {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.85rem;
      color: #9A3412;
    }
    .quicklink-text .icon { font-size: 1.1rem; }
    .btn-quick-packages {
      background: #E8590C;
      color: #FFFFFF;
      font-weight: 700;
      padding: 0.45rem 1rem;
      border-radius: var(--radius-full);
      text-decoration: none;
      font-size: 0.82rem;
      box-shadow: 0 2px 6px rgba(232, 89, 12, 0.25);
      transition: all var(--transition-fast);
    }
    .btn-quick-packages:hover {
      background: #C2410C;
      transform: translateY(-1px);
    }

    @media (max-width: 768px) {
      .controls-top-row { flex-direction: column; align-items: stretch; }
      .packages-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class PackagesListComponent implements OnInit {
  private packageService = inject(PackageService);
  private route = inject(ActivatedRoute);
  authService = inject(AuthService);

  packages = signal<TourPackage[]>([]);
  isLoading = signal<boolean>(true);
  total = signal<number>(0);
  totalPages = signal<number>(1);
  currentPage = signal<number>(1);

  searchKeyword: string = '';
  selectedCategory: string = 'All';
  selectedDuration: string = '';
  selectedSort: string = 'featured';

  categories: string[] = [
    'All',
    'Heritage Sites',
    'Religious Sites',
    'Sanctuaries',
    'Beaches',
    'UNESCO World Heritage'
  ];

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['search']) this.searchKeyword = params['search'];
      if (params['category']) this.selectedCategory = params['category'];
      if (params['duration']) this.selectedDuration = params['duration'];
      this.loadPackages();
    });
  }

  loadPackages(): void {
    this.isLoading.set(true);
    const durNum = this.selectedDuration ? parseInt(this.selectedDuration, 10) : undefined;
    this.packageService
      .getPackages({
        search: this.searchKeyword,
        category: this.selectedCategory,
        duration: durNum,
        sort: this.selectedSort,
        page: this.currentPage(),
        limit: 9
      })
      .subscribe({
        next: (res) => {
          this.isLoading.set(false);
          if (res.success) {
            this.packages.set(res.packages);
            this.total.set(res.total);
            this.totalPages.set(res.totalPages);
          }
        },
        error: () => {
          this.isLoading.set(false);
        }
      });
  }

  onFilterChange(): void {
    this.currentPage.set(1);
    this.loadPackages();
  }

  onCategorySelect(cat: string): void {
    this.selectedCategory = cat;
    this.currentPage.set(1);
    this.loadPackages();
  }

  changePage(page: number): void {
    this.currentPage.set(page);
    this.loadPackages();
    window.scrollTo({ top: 350, behavior: 'smooth' });
  }

  hasActiveFilters(): boolean {
    return Boolean(this.searchKeyword) || this.selectedCategory !== 'All' || Boolean(this.selectedDuration);
  }

  resetFilters(): void {
    this.searchKeyword = '';
    this.selectedCategory = 'All';
    this.selectedDuration = '';
    this.selectedSort = 'featured';
    this.currentPage.set(1);
    this.loadPackages();
  }

  getPackageImage(pkg: TourPackage): string {
    return pkg.images?.[0] || getCategoryHeroImage(pkg.category);
  }

  onPkgImgErr(e: Event): void {
    const el = e.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    }
  }
}
