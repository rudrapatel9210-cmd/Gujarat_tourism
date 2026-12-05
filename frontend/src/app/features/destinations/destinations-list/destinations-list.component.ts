import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DestinationService } from '../../../core/services/destination.service';
import { Destination } from '../../../core/models/destination.model';
import {
  getDestinationImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../../core/constants/destination-images';

@Component({
  selector: 'app-destinations-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- HEADER HERO -->
    <section class="destinations-hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content text-center">
        <span class="editorial-subtitle text-gold">Explore the Map of Gujarat</span>
        <h1 class="page-title">Destinations & Sacred Sanctuaries</h1>
        <p class="page-lead">
          Explore iconic landmarks, ancient stepwells, and sacred ocean-side sanctuaries across Gujarat.
        </p>
      </div>
    </section>

    <!-- SEARCH & FILTER BAR -->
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
                (ngModelChange)="onSearchChange()" 
                placeholder="Search by name, district, or keyword..."
              />
              <button *ngIf="searchKeyword" (click)="searchKeyword = ''; onSearchChange()" class="clear-btn">✕</button>
            </div>

            <div class="sort-box">
              <label>Sort By:</label>
              <select [(ngModel)]="selectedSort" (change)="loadDestinations()">
                <option value="rating_desc">Highest Rated</option>
                <option value="name_asc">Name (A to Z)</option>
                <option value="name_desc">Name (Z to A)</option>
                <option value="newest">Recently Added</option>
              </select>
            </div>
          </div>

          <!-- Category Filter Pills -->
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

    <!-- DESTINATIONS GRID -->
    <section class="section">
      <div class="container">
        <!-- Result Count / Active Filters Info -->
        <div class="results-header" *ngIf="!isLoading()">
          <span class="results-count">Showing <strong>{{ total() }}</strong> destinations</span>
          <button *ngIf="hasActiveFilters()" (click)="resetFilters()" class="reset-filters-btn">
            Reset Filters ✕
          </button>
        </div>

        <!-- Skeleton Loader -->
        <div class="destinations-grid" *ngIf="isLoading()">
          <div class="skeleton-card" *ngFor="let i of [1,2,3,4,5,6]"></div>
        </div>

        <!-- Cards Grid -->
        <div class="destinations-grid" *ngIf="!isLoading() && destinations().length > 0">
          <div *ngFor="let dest of destinations()" class="luxury-card destination-card">
            <div class="card-img-wrap">
              <img [src]="getDestImg(dest)" [alt]="dest.name" (error)="onImgErr($event)" loading="lazy" />
              <span class="category-chip">{{ dest.category }}</span>
              <span class="rating-badge">★ {{ dest.rating }}</span>
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="location-pill">📍 {{ dest.location?.district || 'Gujarat' }}</span>
                <span class="timings-pill">🕒 {{ dest.timings }}</span>
              </div>
              <h3 class="card-title">{{ dest.name }}</h3>
              <p class="card-tagline">{{ dest.tagline }}</p>
              
              <!-- Key Highlights preview -->
              <ul class="highlights-preview" *ngIf="(dest.mainAttractions?.length || dest.highlights?.length)">
                <li *ngFor="let h of (dest.mainAttractions || dest.highlights) | slice:0:2">✓ {{ h }}</li>
              </ul>

              <div class="card-footer">
                <div class="fee-info">
                  <span class="fee-lbl">Entry Fee:</span>
                  <span class="fee-val">{{ dest.entryFee || 'Free' }}</span>
                </div>
                <a [routerLink]="['/destinations', dest.slug]" class="btn btn-outline btn-sm">
                  View Details →
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div class="empty-state" *ngIf="!isLoading() && destinations().length === 0">
          <span class="empty-icon">🏛️</span>
          <h3>No Destinations Found</h3>
          <p>We could not find any destinations matching your current search and filter criteria.</p>
          <button (click)="resetFilters()" class="btn btn-primary">Clear All Filters</button>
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
    .destinations-hero {
      position: relative;
      padding: 5rem 0 4rem;
      background: url('/assets/destinations/modhera-sun-temple.jpg') center/cover no-repeat;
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

    /* FILTERS */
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
      flex: 1;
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
    .clear-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--color-gray-500);
      font-weight: bold;
    }
    .sort-box {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-navy);
    }
    .sort-box select {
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
    }
    .region-row {
      border-top: 1px solid var(--color-gray-100);
      padding-top: 0.75rem;
    }
    .pills-label {
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-navy);
      min-width: 90px;
    }
    .pills-scroll {
      display: flex;
      gap: 0.5rem;
      overflow-x: auto;
      padding-bottom: 4px;
      scrollbar-width: thin;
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
    .pill-btn:hover {
      background: var(--color-gray-200);
      color: var(--color-navy);
    }
    .pill-btn.active {
      background: var(--color-navy);
      color: var(--color-gold);
      border-color: var(--color-navy);
      box-shadow: var(--shadow-sm);
    }
    .pill-sm {
      padding: 0.3rem 0.85rem;
      font-size: 0.775rem;
    }

    /* RESULTS */
    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .results-count {
      font-size: 1rem;
      color: var(--color-gray-600);
    }
    .reset-filters-btn {
      background: none;
      border: none;
      color: var(--color-saffron);
      font-weight: 600;
      cursor: pointer;
      font-size: 0.9rem;
    }

    /* GRID & CARDS */
    .destinations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
    }
    .destination-card {
      display: flex;
      flex-direction: column;
    }
    .card-img-wrap {
      position: relative;
      height: 220px;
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
    .destination-card:hover .card-img-wrap img {
      transform: scale(1.08);
    }
    .category-chip {
      position: absolute;
      top: 14px;
      left: 14px;
      background: rgba(7, 11, 25, 0.85);
      color: var(--color-gold);
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .rating-badge {
      position: absolute;
      top: 14px;
      right: 14px;
      background: rgba(255, 255, 255, 0.95);
      color: #997819;
      font-weight: 700;
      font-size: 0.8rem;
      padding: 0.25rem 0.6rem;
      border-radius: var(--radius-full);
    }
    .card-body {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .card-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      color: var(--color-gray-500);
      margin-bottom: 0.5rem;
    }
    .region-pill { color: var(--color-saffron); font-weight: 600; }
    .card-title {
      font-size: 1.35rem;
      margin-bottom: 0.35rem;
    }
    .card-tagline {
      font-size: 0.875rem;
      color: var(--color-gray-600);
      margin-bottom: 0.75rem;
      line-height: 1.5;
    }
    .highlights-preview {
      list-style: none;
      margin-bottom: 1.25rem;
      flex: 1;
    }
    .highlights-preview li {
      font-size: 0.8rem;
      color: var(--color-gray-700);
      margin-bottom: 0.25rem;
    }
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid var(--color-gray-200);
      padding-top: 1rem;
    }
    .fee-lbl { display: block; font-size: 0.7rem; color: var(--color-gray-500); }
    .fee-val { font-size: 0.85rem; font-weight: 700; color: var(--color-navy); }

    /* EMPTY STATE */
    .empty-state {
      text-align: center;
      padding: 4rem 1rem;
      background: var(--color-white);
      border-radius: var(--radius-xl);
      border: 1px dashed var(--color-gray-300);
    }
    .empty-icon { font-size: 3rem; margin-bottom: 1rem; display: block; }
    .empty-state h3 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    .empty-state p { color: var(--color-gray-600); margin-bottom: 1.5rem; }

    /* SKELETON */
    .skeleton-card {
      height: 380px;
      border-radius: var(--radius-lg);
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: skeletonPulse 1.5s infinite;
    }

    /* PAGINATION */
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
      transition: all var(--transition-fast);
    }
    .page-btn:hover:not(:disabled) {
      border-color: var(--color-gold);
      color: var(--color-gold);
    }
    .page-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .page-info { font-size: 0.9rem; color: var(--color-gray-600); }

    @media (max-width: 768px) {
      .page-title { font-size: 2.25rem; }
      .category-pills-row { flex-direction: column; align-items: flex-start; }
      .pills-scroll { width: 100%; }
    }
  `]
})
export class DestinationsListComponent implements OnInit {
  private destinationService = inject(DestinationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  destinations = signal<Destination[]>([]);
  isLoading = signal<boolean>(true);
  total = signal<number>(0);
  totalPages = signal<number>(1);
  currentPage = signal<number>(1);

  searchKeyword: string = '';
  selectedCategory: string = 'All';
  selectedSort: string = 'rating_desc';
  readonly fallbackImg = MISSING_DESTINATION_IMAGE_PLACEHOLDER;

  categories: string[] = [
    'All',
    'Heritage Sites',
    'Religious Sites',
    'Flora & Fauna',
    'Beaches',
    'Sanctuaries',
    'Weekend Getaways',
    'Museums',
    'Wellness Tourism',
    'Indus Valley Civilization'
  ];

  getDestImg(dest: Destination): string {
    if (dest.images && dest.images.length > 0) {
      const primary = dest.images.find(img => img.isPrimary);
      const url = (primary || dest.images[0])?.url;
      if (url) return url;
    }
    return getDestinationImage(dest.slug || dest.name);
  }

  onImgErr(e: Event): void {
    const el = e.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = this.fallbackImg;
    }
  }

  ngOnInit(): void {
    this.destinationService.getOfficialCategories().subscribe({
      next: (res) => {
        if (res.success && res.categories && res.categories.length > 0) {
          this.categories = ['All', ...res.categories.map(c => c.name)];
        }
      }
    });

    this.route.queryParams.subscribe((params) => {
      if (params['search']) this.searchKeyword = params['search'];
      if (params['category']) this.selectedCategory = params['category'];
      if (params['page']) this.currentPage.set(parseInt(params['page'], 10) || 1);
      this.loadDestinations();
    });
  }

  loadDestinations(): void {
    this.isLoading.set(true);
    this.destinationService
      .getDestinations({
        search: this.searchKeyword,
        category: this.selectedCategory,
        sort: this.selectedSort,
        page: this.currentPage(),
        limit: 9
      })
      .subscribe({
        next: (res) => {
          this.isLoading.set(false);
          if (res.success) {
            this.destinations.set(res.destinations);
            this.total.set(res.total);
            this.totalPages.set(res.totalPages);
          }
        },
        error: () => {
          this.isLoading.set(false);
        }
      });
  }

  onSearchChange(): void {
    this.currentPage.set(1);
    this.loadDestinations();
  }

  onCategorySelect(cat: string): void {
    this.selectedCategory = cat;
    this.currentPage.set(1);
    this.loadDestinations();
  }

  changePage(newPage: number): void {
    this.currentPage.set(newPage);
    this.loadDestinations();
    window.scrollTo({ top: 400, behavior: 'smooth' });
  }

  hasActiveFilters(): boolean {
    return (
      Boolean(this.searchKeyword) ||
      this.selectedCategory !== 'All'
    );
  }

  resetFilters(): void {
    this.searchKeyword = '';
    this.selectedCategory = 'All';
    this.selectedSort = 'rating_desc';
    this.currentPage.set(1);
    this.loadDestinations();
  }
}
