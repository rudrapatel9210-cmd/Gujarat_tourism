import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DestinationService } from '../../../core/services/destination.service';
import { Destination, Category } from '../../../core/models/destination.model';
import {
  getCategoryHeroImage,
  getDestinationImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../../core/constants/destination-images';

@Component({
  selector: 'app-category-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="category-page" *ngIf="!isLoading(); else loadingTpl">
      <ng-container *ngIf="category(); else notFoundTpl">
        <!-- HERO BANNER -->
        <header class="category-hero" [style.backgroundImage]="'linear-gradient(rgba(10, 25, 47, 0.72), rgba(10, 25, 47, 0.88)), url(' + getHeroImage() + ')'">
          <div class="container hero-inner">
            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
              <a routerLink="/" class="breadcrumb-link">Home</a>
              <span class="breadcrumb-separator">/</span>
              <a routerLink="/destinations" class="breadcrumb-link">Destinations</a>
              <span class="breadcrumb-separator">/</span>
              <span class="breadcrumb-current">{{ category()?.name }}</span>
            </nav>

            <div class="category-badge">
              <span class="cat-icon">{{ category()?.icon }}</span>
              <span class="cat-count-badge">{{ destinations().length }} Curated Destinations</span>
            </div>

            <h1 class="category-title">{{ category()?.name }}</h1>
            <p class="category-tagline">{{ category()?.tagline }}</p>
            <p class="category-description">{{ category()?.description }}</p>

            <div class="hero-actions">
              <a routerLink="/packages" [queryParams]="{ category: category()?.name }" class="btn btn-gold">
                <span class="btn-icon">🎒</span> Explore {{ category()?.name }} Packages
              </a>
              <a routerLink="/plan-trip" class="btn btn-outline-white">
                <span class="btn-icon">🗺️</span> Plan Custom Itinerary
              </a>
            </div>
          </div>
        </header>

        <!-- MAIN CONTENT SECTION -->
        <main class="category-main">
          <div class="container">
            <!-- CONTROLS BAR: SEARCH, SORT & SUMMARY -->
            <section class="controls-bar" aria-label="Search and Filter">
              <div class="search-wrap">
                <span class="search-icon">🔍</span>
                <input 
                  type="text" 
                  [(ngModel)]="searchQuery" 
                  placeholder="Search by name, district, attractions, or keywords..."
                  aria-label="Search destinations in this category"
                  class="search-input"
                />
                <button *ngIf="searchQuery" (click)="searchQuery = ''" class="clear-btn" title="Clear search">✕</button>
              </div>

              <div class="filter-actions">
                <div class="sort-wrap">
                  <label for="sortSelect" class="sort-label">Sort:</label>
                  <select id="sortSelect" [(ngModel)]="sortBy" class="sort-select">
                    <option value="default">Featured Order</option>
                    <option value="name_asc">Name (A – Z)</option>
                    <option value="name_desc">Name (Z – A)</option>
                    <option value="rating_desc">Highest Rated</option>
                  </select>
                </div>
              </div>
            </section>

            <!-- RESULTS STATUS COUNTER -->
            <div class="results-header">
              <p class="results-count">
                Showing <strong>{{ filteredDestinations().length }}</strong> of <strong>{{ destinations().length }}</strong> authentic destinations in <em>{{ category()?.name }}</em>
              </p>
              <button *ngIf="searchQuery" (click)="searchQuery = ''" class="btn-link">
                Reset Search
              </button>
            </div>

            <!-- DESTINATIONS GRID -->
            <section class="destinations-grid" *ngIf="filteredDestinations().length > 0; else noResultsTpl">
              <article 
                *ngFor="let dest of filteredDestinations(); let i = index" 
                class="destination-card"
                [attr.data-index]="i"
              >
                <!-- CARD MEDIA -->
                <div class="card-media-wrapper">
                  <img 
                    [src]="getPrimaryImage(dest)" 
                    [alt]="dest.name"
                    (error)="onImageError($event)"
                    class="card-img"
                    loading="lazy"
                  />
                  <div class="media-overlay"></div>
                  
                  <div class="card-badges-top">
                    <span class="district-badge" *ngIf="dest.location?.district">
                      <span class="pin-icon">📍</span> {{ dest.location?.district }} District
                    </span>
                    <span class="rating-badge" *ngIf="dest.rating">
                      ★ {{ dest.rating }}
                    </span>
                  </div>

                  <span class="category-tag-badge">{{ dest.category }}</span>
                </div>

                <!-- CARD BODY -->
                <div class="card-body">
                  <h2 class="dest-title">
                    <a [routerLink]="['/destinations', dest.slug]">{{ dest.name }}</a>
                  </h2>

                  <p class="dest-tagline">{{ dest.tagline }}</p>

                  <p class="dest-short-desc">
                    {{ dest.shortDescription || (dest.description | slice:0:160) + '...' }}
                  </p>

                  <!-- HISTORICAL OR GEOGRAPHICAL HIGHLIGHT -->
                  <div class="info-callout" *ngIf="dest.historyOrGeography || dest.history">
                    <span class="info-icon">🏛️</span>
                    <p class="info-text">
                      <strong>Heritage Context:</strong> {{ dest.historyOrGeography || dest.history | slice:0:180 }}{{ (dest.historyOrGeography || dest.history)?.length > 180 ? '...' : '' }}
                    </p>
                  </div>

                  <!-- MAIN ATTRACTIONS -->
                  <div class="meta-section" *ngIf="getAttractions(dest).length > 0">
                    <h3 class="meta-title">Key Attractions</h3>
                    <div class="chips-list">
                      <span *ngFor="let attr of getAttractions(dest) | slice:0:3" class="chip chip-gold">
                        ✓ {{ attr }}
                      </span>
                    </div>
                  </div>

                  <!-- SUGGESTED ACTIVITIES -->
                  <div class="meta-section" *ngIf="dest.suggestedActivities && dest.suggestedActivities.length > 0">
                    <h3 class="meta-title">Suggested Activities</h3>
                    <div class="chips-list">
                      <span *ngFor="let act of dest.suggestedActivities | slice:0:3" class="chip chip-teal">
                        ✦ {{ act }}
                      </span>
                    </div>
                  </div>

                  <!-- BEST TIME & NEARBY -->
                  <div class="card-specs">
                    <div class="spec-item" *ngIf="dest.bestTimeToVisit">
                      <span class="spec-label">Best Time to Visit:</span>
                      <span class="spec-val">🗓️ {{ dest.bestTimeToVisit }}</span>
                    </div>
                    <div class="spec-item" *ngIf="dest.nearbyDestinations && dest.nearbyDestinations.length > 0">
                      <span class="spec-label">Nearby:</span>
                      <span class="spec-val">🧭 {{ dest.nearbyDestinations.slice(0, 2).join(', ') }}</span>
                    </div>
                  </div>
                </div>

                <!-- CARD FOOTER ACTIONS -->
                <footer class="card-footer">
                  <a [routerLink]="['/destinations', dest.slug]" class="btn btn-card-primary">
                    View Details →
                  </a>
                  <a routerLink="/packages" [queryParams]="{ search: dest.name }" class="btn btn-card-secondary" title="View tour packages covering {{ dest.name }}">
                    View Tours
                  </a>
                </footer>
              </article>
            </section>

            <!-- NO MATCHES FOUND -->
            <ng-template #noResultsTpl>
              <div class="empty-search-box">
                <span class="empty-icon">🔎</span>
                <h3>No destinations match "{{ searchQuery }}"</h3>
                <p>Try searching for a different keyword or district, or browse all {{ destinations().length }} destinations in this category.</p>
                <button (click)="searchQuery = ''" class="btn btn-gold">
                  Show All {{ category()?.name }} Destinations
                </button>
              </div>
            </ng-template>

            <!-- OTHER CATEGORIES QUICK SWITCHER -->
            <section class="other-categories-section">
              <div class="section-heading-center">
                <span class="editorial-subtitle text-gold">Explore All Nine Pillars</span>
                <h2 class="section-title">Discover Other Gujarat Tourism Categories</h2>
                <div class="gold-divider"></div>
              </div>

              <div class="category-switcher-grid">
                <a 
                  *ngFor="let cat of allCategories()" 
                  [routerLink]="['/destinations/category', cat.slug]"
                  class="cat-switch-card"
                  [class.active-cat]="cat.slug === category()?.slug"
                >
                  <span class="cat-switch-icon">{{ cat.icon }}</span>
                  <div class="cat-switch-info">
                    <h3 class="cat-switch-name">{{ cat.name }}</h3>
                    <span class="cat-switch-count">{{ cat.destinationCount || 8 }} Destinations</span>
                  </div>
                </a>
              </div>
            </section>
          </div>
        </main>
      </ng-container>

      <ng-template #notFoundTpl>
        <div class="container not-found-state">
          <span class="not-found-icon">🏛️</span>
          <h2>Category Not Found</h2>
          <p>The requested Gujarat tourism category could not be found.</p>
          <a routerLink="/destinations" class="btn btn-gold">Browse All Destinations</a>
        </div>
      </ng-template>
    </div>

    <!-- LOADING STATE -->
    <ng-template #loadingTpl>
      <div class="container loading-state">
        <div class="spinner"></div>
        <p>Loading Gujarat Tourism Category...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: #f8fafc;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #1e293b;
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    /* HERO BANNER */
    .category-hero {
      position: relative;
      background-size: cover;
      background-position: center;
      padding: 4.5rem 0 4rem;
      color: #ffffff;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }
    .hero-inner {
      position: relative;
      z-index: 2;
    }

    /* BREADCRUMB */
    .breadcrumb-nav {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: #cbd5e1;
      margin-bottom: 1.5rem;
    }
    .breadcrumb-link {
      color: #e2e8f0;
      text-decoration: none;
      transition: color 0.2s ease;
    }
    .breadcrumb-link:hover {
      color: #d4af37;
    }
    .breadcrumb-separator {
      opacity: 0.6;
    }
    .breadcrumb-current {
      color: #f1f5f9;
      font-weight: 600;
    }

    /* BADGE */
    .category-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(212, 175, 55, 0.2);
      border: 1px solid rgba(212, 175, 55, 0.5);
      border-radius: 9999px;
      padding: 0.35rem 1rem;
      margin-bottom: 1rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: #fde68a;
      backdrop-filter: blur(8px);
    }
    .cat-icon {
      font-size: 1.1rem;
    }

    .category-title {
      font-family: 'Cinzel', 'Playfair Display', Georgia, serif;
      font-size: clamp(2rem, 4vw, 3.25rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--color-white);
      margin-bottom: 0.5rem;
      line-height: 1.2;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
    }
    .category-tagline {
      font-size: 1.25rem;
      color: #fde68a;
      font-weight: 500;
      margin-bottom: 1rem;
      max-width: 800px;
    }
    .category-description {
      font-size: 1.05rem;
      line-height: 1.7;
      color: #e2e8f0;
      max-width: 880px;
      margin-bottom: 2rem;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    /* BUTTONS */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
      border: none;
    }
    .btn-gold {
      background: linear-gradient(135deg, #d4af37 0%, #b89326 100%);
      color: #0b1a30;
      box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
    }
    .btn-gold:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(212, 175, 55, 0.5);
      background: linear-gradient(135deg, #e5be44 0%, #c49d2b 100%);
    }
    .btn-outline-white {
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.4);
      backdrop-filter: blur(8px);
    }
    .btn-outline-white:hover {
      background: rgba(255, 255, 255, 0.2);
      border-color: #ffffff;
      transform: translateY(-2px);
    }
    .btn-link {
      background: none;
      border: none;
      color: #b89326;
      font-weight: 600;
      cursor: pointer;
      text-decoration: underline;
    }

    /* CONTROLS BAR */
    .controls-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      background: #ffffff;
      padding: 1.25rem 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
      margin-top: -1.5rem;
      position: relative;
      z-index: 10;
      border: 1px solid #e2e8f0;
    }
    .search-wrap {
      flex: 1;
      min-width: 280px;
      position: relative;
      display: flex;
      align-items: center;
    }
    .search-icon {
      position: absolute;
      left: 1rem;
      font-size: 1rem;
      opacity: 0.6;
    }
    .search-input {
      width: 100%;
      padding: 0.75rem 2.5rem 0.75rem 2.75rem;
      border: 1px solid #cbd5e1;
      border-radius: 9999px;
      font-size: 0.95rem;
      background: #f8fafc;
      outline: none;
      transition: all 0.2s ease;
    }
    .search-input:focus {
      border-color: #d4af37;
      background: #ffffff;
      box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.15);
    }
    .clear-btn {
      position: absolute;
      right: 1rem;
      background: none;
      border: none;
      cursor: pointer;
      color: #94a3b8;
      font-weight: bold;
      font-size: 0.9rem;
    }
    .filter-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .sort-wrap {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .sort-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: #64748b;
    }
    .sort-select {
      padding: 0.6rem 1rem;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      font-size: 0.9rem;
      font-weight: 500;
      color: #1e293b;
      outline: none;
      cursor: pointer;
    }
    .sort-select:focus {
      border-color: #d4af37;
    }

    /* RESULTS HEADER */
    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 2rem 0 1.5rem;
      font-size: 0.95rem;
      color: #64748b;
    }

    /* DESTINATIONS GRID */
    .destinations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }

    /* CARD STYLING & ANIMATIONS */
    .destination-card {
      background: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
      display: flex;
      flex-direction: column;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
      animation: fadeInCard 0.4s ease-out forwards;
    }
    .destination-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 32px rgba(11, 26, 48, 0.12);
      border-color: #fde68a;
    }

    @keyframes fadeInCard {
      from {
        opacity: 0;
        transform: translateY(16px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* CARD MEDIA */
    .card-media-wrapper {
      position: relative;
      height: 240px;
      overflow: hidden;
      background: #0f172a;
    }
    .card-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    .destination-card:hover .card-img {
      transform: scale(1.08);
    }
    .media-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, transparent 40%, rgba(0, 0, 0, 0.6) 100%);
      pointer-events: none;
    }
    .card-badges-top {
      position: absolute;
      top: 1rem;
      left: 1rem;
      right: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 2;
    }
    .district-badge {
      background: rgba(15, 23, 42, 0.85);
      color: #ffffff;
      padding: 0.3rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      gap: 0.3rem;
    }
    .rating-badge {
      background: #d4af37;
      color: #0b1a30;
      padding: 0.3rem 0.65rem;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .category-tag-badge {
      position: absolute;
      bottom: 0.85rem;
      left: 1rem;
      background: rgba(255, 255, 255, 0.92);
      color: #0b1a30;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 0.25rem 0.65rem;
      border-radius: 4px;
      z-index: 2;
    }

    /* CARD BODY */
    .card-body {
      padding: 1.5rem;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .dest-title {
      font-family: 'Cinzel', serif;
      font-size: 1.35rem;
      font-weight: 700;
      margin-bottom: 0.35rem;
      line-height: 1.3;
    }
    .dest-title a {
      color: #0f172a;
      text-decoration: none;
      transition: color 0.2s ease;
    }
    .dest-title a:hover {
      color: #b89326;
    }
    .dest-tagline {
      font-size: 0.85rem;
      color: #d97706;
      font-weight: 600;
      margin-bottom: 0.85rem;
      line-height: 1.4;
    }
    .dest-short-desc {
      font-size: 0.9rem;
      line-height: 1.6;
      color: #475569;
      margin-bottom: 1rem;
    }

    /* CALLOUT */
    .info-callout {
      background: #f8fafc;
      border-left: 3px solid #d4af37;
      padding: 0.65rem 0.85rem;
      border-radius: 0 8px 8px 0;
      margin-bottom: 1rem;
      display: flex;
      gap: 0.5rem;
      font-size: 0.825rem;
      color: #334155;
      line-height: 1.5;
    }
    .info-icon {
      font-size: 1rem;
      flex-shrink: 0;
    }

    /* META & CHIPS */
    .meta-section {
      margin-bottom: 0.85rem;
    }
    .meta-title {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
      font-weight: 700;
      margin-bottom: 0.4rem;
    }
    .chips-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }
    .chip {
      font-size: 0.75rem;
      padding: 0.25rem 0.55rem;
      border-radius: 6px;
      font-weight: 500;
    }
    .chip-gold {
      background: #fef3c7;
      color: #92400e;
    }
    .chip-teal {
      background: #ccfbf1;
      color: #115e59;
    }

    /* SPECS */
    .card-specs {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px dashed #e2e8f0;
      font-size: 0.8rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .spec-item {
      display: flex;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .spec-label {
      color: #64748b;
      font-weight: 500;
    }
    .spec-val {
      color: #0f172a;
      font-weight: 600;
      text-align: right;
    }

    /* CARD FOOTER */
    .card-footer {
      padding: 1rem 1.5rem 1.5rem;
      display: flex;
      gap: 0.75rem;
      background: #ffffff;
      border-top: 1px solid #f1f5f9;
    }
    .btn-card-primary {
      flex: 1;
      background: #0f172a;
      color: #ffffff;
      font-size: 0.875rem;
      font-weight: 600;
      padding: 0.65rem 1rem;
      border-radius: 8px;
      text-align: center;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .btn-card-primary:hover {
      background: #d4af37;
      color: #0b1a30;
      transform: translateY(-2px);
    }
    .btn-card-secondary {
      background: #f1f5f9;
      color: #334155;
      font-size: 0.875rem;
      font-weight: 600;
      padding: 0.65rem 1rem;
      border-radius: 8px;
      text-align: center;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .btn-card-secondary:hover {
      background: #e2e8f0;
      color: #0f172a;
    }

    /* EMPTY SEARCH */
    .empty-search-box {
      text-align: center;
      padding: 4rem 2rem;
      background: #ffffff;
      border-radius: 16px;
      border: 2px dashed #cbd5e1;
      margin-bottom: 4rem;
    }
    .empty-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 1rem;
    }
    .empty-search-box h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      color: #0f172a;
    }
    .empty-search-box p {
      color: #64748b;
      max-width: 500px;
      margin: 0 auto 1.5rem;
    }

    /* CATEGORIES SWITCHER SECTION */
    .other-categories-section {
      padding: 3rem 0 5rem;
      border-top: 1px solid #e2e8f0;
    }
    .section-heading-center {
      text-align: center;
      margin-bottom: 2.5rem;
    }
    .editorial-subtitle {
      text-transform: uppercase;
      font-size: 0.8rem;
      letter-spacing: 0.15em;
      font-weight: 700;
      display: block;
      margin-bottom: 0.5rem;
    }
    .text-gold {
      color: #d4af37;
    }
    .section-title {
      font-family: 'Cinzel', serif;
      font-size: 2rem;
      color: #0f172a;
      margin-bottom: 0.75rem;
    }
    .gold-divider {
      width: 60px;
      height: 3px;
      background: #d4af37;
      margin: 0 auto;
      border-radius: 2px;
    }

    .category-switcher-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1.25rem;
    }
    .cat-switch-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      background: #ffffff;
      padding: 1rem 1.25rem;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      text-decoration: none;
      color: inherit;
      transition: all 0.25s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
    }
    .cat-switch-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
      border-color: #d4af37;
    }
    .cat-switch-card.active-cat {
      background: #0f172a;
      color: #ffffff;
      border-color: #d4af37;
    }
    .cat-switch-icon {
      font-size: 1.8rem;
    }
    .cat-switch-name {
      font-size: 0.95rem;
      font-weight: 700;
      margin-bottom: 0.2rem;
    }
    .cat-switch-count {
      font-size: 0.8rem;
      color: #64748b;
    }
    .cat-switch-card.active-cat .cat-switch-count {
      color: #fde68a;
    }

    /* STATES */
    .loading-state, .not-found-state {
      padding: 6rem 1rem;
      text-align: center;
    }
    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid #e2e8f0;
      border-top-color: #d4af37;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1.5rem;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .not-found-icon {
      font-size: 3.5rem;
      display: block;
      margin-bottom: 1rem;
    }

    /* RESPONSIVE */
    @media (max-width: 768px) {
      .destinations-grid {
        grid-template-columns: 1fr;
      }
      .controls-bar {
        flex-direction: column;
        align-items: stretch;
      }
      .filter-actions {
        justify-content: space-between;
      }
    }
  `]
})
export class CategoryDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destinationService = inject(DestinationService);

  category = signal<Category | null>(null);
  destinations = signal<Destination[]>([]);
  allCategories = signal<Category[]>([]);
  isLoading = signal<boolean>(true);

  searchQuery: string = '';
  sortBy: string = 'default';

  readonly defaultHeroImage = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
  readonly fallbackCardImage = MISSING_DESTINATION_IMAGE_PLACEHOLDER;

  filteredDestinations = computed(() => {
    let list = [...this.destinations()];
    const query = this.searchQuery.trim().toLowerCase();

    if (query) {
      list = list.filter(d => 
        d.name.toLowerCase().includes(query) ||
        (d.location?.district && d.location.district.toLowerCase().includes(query)) ||
        (d.shortDescription && d.shortDescription.toLowerCase().includes(query)) ||
        (d.description && d.description.toLowerCase().includes(query)) ||
        (d.mainAttractions && d.mainAttractions.some(a => a.toLowerCase().includes(query))) ||
        (d.highlights && d.highlights.some(h => h.toLowerCase().includes(query))) ||
        (d.suggestedActivities && d.suggestedActivities.some(sa => sa.toLowerCase().includes(query)))
      );
    }

    switch (this.sortBy) {
      case 'name_asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name_desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'rating_desc':
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // Featured first or original order
        break;
    }

    return list;
  });

  ngOnInit(): void {
    // Load all categories for the bottom switcher
    this.destinationService.getOfficialCategories().subscribe({
      next: (res) => {
        if (res.success && res.categories) {
          this.allCategories.set(res.categories);
        }
      }
    });

    // Listen to route params
    this.route.paramMap.subscribe(params => {
      const slug = params.get('categorySlug');
      if (slug) {
        this.loadCategoryData(slug);
      }
    });
  }

  loadCategoryData(slug: string): void {
    this.isLoading.set(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.destinationService.getCategoryBySlug(slug).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        if (res.success && res.category) {
          this.category.set(res.category);
          this.destinations.set(res.destinations || []);
        } else {
          this.category.set(null);
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.category.set(null);
      }
    });
  }

  getHeroImage(): string {
    const cat = this.category();
    const routeSlug = this.route.snapshot.paramMap.get('slug') || this.route.snapshot.paramMap.get('categorySlug');
    return cat?.heroImage || getCategoryHeroImage(cat?.slug || routeSlug || cat?.name);
  }

  getPrimaryImage(dest: Destination): string {
    if (dest.images && dest.images.length > 0) {
      const primary = dest.images.find(img => img.isPrimary);
      const url = (primary || dest.images[0])?.url;
      if (url) return url;
    }
    return getDestinationImage(dest.slug || dest.name);
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target && !target.dataset['fallbackApplied']) {
      target.dataset['fallbackApplied'] = 'true';
      target.src = this.fallbackCardImage;
    }
  }

  getAttractions(dest: Destination): string[] {
    return dest.mainAttractions && dest.mainAttractions.length > 0
      ? dest.mainAttractions
      : (dest.highlights || []);
  }
}
