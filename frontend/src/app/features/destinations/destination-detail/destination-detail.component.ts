import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { DestinationService } from '../../../core/services/destination.service';
import { Destination } from '../../../core/models/destination.model';
import {
  getDestinationImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../../core/constants/destination-images';

@Component({
  selector: 'app-destination-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="destination-detail-page" *ngIf="destination() as dest; else loadingTpl">
      <!-- HERO HEADER -->
      <section class="detail-hero" [style.background-image]="'url(' + activeImageUrl() + ')'">
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <div class="hero-breadcrumbs">
            <a routerLink="/">Home</a> / 
            <a routerLink="/destinations">Destinations</a> / 
            <a [routerLink]="['/destinations/category', dest.categorySlug || getCatSlug(dest.category)]">{{ dest.category }}</a> / 
            <span>{{ dest.name }}</span>
          </div>
          <a [routerLink]="['/destinations/category', dest.categorySlug || getCatSlug(dest.category)]" class="badge badge-gold">{{ dest.category }}</a>
          <h1 class="dest-title">{{ dest.name }}</h1>
          <p class="dest-tagline">{{ dest.tagline }}</p>
          <div class="dest-meta-chips">
            <span class="meta-chip">📍 {{ dest.location?.district }} District, Gujarat</span>
            <span class="meta-chip">★ {{ dest.rating }} Rating</span>
            <span class="meta-chip">🕒 {{ dest.timings }}</span>
            <span class="meta-chip">🎟️ {{ dest.entryFee }}</span>
          </div>
        </div>
      </section>

      <!-- MAIN CONTENT & GALLERY -->
      <section class="section detail-body-section">
        <div class="container detail-layout">
          <!-- Main Editorial Column -->
          <div class="main-column">
            <!-- Gallery Thumbnails -->
            <div class="gallery-wrapper" *ngIf="dest.images.length > 1">
              <div class="gallery-thumbnails">
                <button 
                  *ngFor="let img of dest.images; let i = index" 
                  class="thumb-btn" 
                  [class.active]="activeImageIndex() === i"
                  (click)="setActiveImage(i)"
                >
                  <img [src]="img.url" [alt]="img.caption || dest.name" (error)="onGalleryImgErr($event)" />
                </button>
              </div>
              <p class="image-caption" *ngIf="dest.images[activeImageIndex()]?.caption">
                📷 {{ dest.images[activeImageIndex()].caption }}
              </p>
            </div>

            <!-- Overview -->
            <div class="content-block">
              <h2 class="block-title">About {{ dest.name }}</h2>
              <p class="dest-short-lead" *ngIf="dest.shortDescription"><strong>{{ dest.shortDescription }}</strong></p>
              <p class="editorial-paragraph">{{ dest.detailedDescription || dest.description }}</p>
            </div>

            <!-- Historical & Geographical Background -->
            <div class="content-block" *ngIf="dest.historyOrGeography || dest.history">
              <h3 class="block-subtitle">Historical & Geographical Significance</h3>
              <p class="editorial-paragraph">{{ dest.historyOrGeography || dest.history }}</p>
            </div>

            <!-- Main Attractions List -->
            <div class="content-block" *ngIf="(dest.mainAttractions?.length || dest.highlights?.length)">
              <h3 class="block-subtitle">Main Attractions</h3>
              <div class="highlights-grid">
                <div *ngFor="let h of (dest.mainAttractions || dest.highlights)" class="highlight-item">
                  <span class="hl-icon">✦</span>
                  <p>{{ h }}</p>
                </div>
              </div>
            </div>

            <!-- Suggested Activities -->
            <div class="content-block" *ngIf="dest.suggestedActivities?.length">
              <h3 class="block-subtitle">Suggested Activities & Experiences</h3>
              <div class="highlights-grid">
                <div *ngFor="let act of dest.suggestedActivities" class="highlight-item activity-item">
                  <span class="hl-icon">✨</span>
                  <p>{{ act }}</p>
                </div>
              </div>
            </div>

            <!-- Nearby Destinations -->
            <div class="content-block" *ngIf="dest.nearbyDestinations?.length">
              <h3 class="block-subtitle">Nearby Destinations to Combine</h3>
              <div class="nearby-pills-wrap">
                <span *ngFor="let near of dest.nearbyDestinations" class="nearby-pill">
                  📍 {{ near }}
                </span>
              </div>
            </div>

            <!-- How To Reach -->
            <div class="content-block how-to-reach-card">
              <h3 class="block-subtitle">How To Reach {{ dest.name }}</h3>
              <div class="transit-options">
                <div class="transit-box" *ngIf="dest.howToReach?.air">
                  <span class="transit-icon">✈️</span>
                  <div>
                    <strong>By Air</strong>
                    <p>{{ dest.howToReach.air }}</p>
                  </div>
                </div>
                <div class="transit-box" *ngIf="dest.howToReach?.rail">
                  <span class="transit-icon">🚆</span>
                  <div>
                    <strong>By Rail</strong>
                    <p>{{ dest.howToReach.rail }}</p>
                  </div>
                </div>
                <div class="transit-box" *ngIf="dest.howToReach?.road">
                  <span class="transit-icon">🚗</span>
                  <div>
                    <strong>By Road</strong>
                    <p>{{ dest.howToReach.road }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sticky Sidebar -->
          <div class="sidebar-column">
            <div class="sidebar-card quick-facts-card">
              <h4>Quick Travel Facts</h4>
              <ul class="facts-list">
                <li>
                  <span class="fact-label">Best Season to Visit:</span>
                  <strong>{{ dest.bestTimeToVisit }}</strong>
                </li>
                <li>
                  <span class="fact-label">Visiting Hours:</span>
                  <strong>{{ dest.timings }}</strong>
                </li>
                <li>
                  <span class="fact-label">Ticket / Entry Fee:</span>
                  <strong>{{ dest.entryFee }}</strong>
                </li>
                <li>
                  <span class="fact-label">District & State:</span>
                  <strong>{{ dest.location?.district }} District, Gujarat</strong>
                </li>
              </ul>

              <div class="sidebar-action">
                <a [routerLink]="['/packages']" [queryParams]="{category: dest.category}" class="btn btn-primary btn-block">
                  View Tour Packages Covering This Site →
                </a>
                <a routerLink="/plan-trip" class="btn btn-outline btn-block" style="margin-top: 0.75rem;">
                  Plan Custom Itinerary
                </a>
              </div>
            </div>

            <!-- Tourist Support -->
            <div class="sidebar-card helpline-card">
              <h5>Official Helpline Assistance</h5>
              <p>For darshan pass bookings, camera permits, and registered audio-guide reservations:</p>
              <div class="helpline-num">📞 1800 200 5080</div>
              <small>Tourism Corporation of Gujarat Ltd.</small>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Loading Template -->
    <ng-template #loadingTpl>
      <div class="container section text-center" style="padding: 8rem 0;">
        <div class="skeleton-detail"></div>
        <p style="margin-top: 1.5rem; color: var(--color-gray-500);">Loading destination chronicles...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .detail-hero {
      position: relative;
      min-height: 55vh;
      display: flex;
      align-items: flex-end;
      padding: 6rem 0 4rem;
      background-size: cover;
      background-position: center;
      transition: background-image 0.5s ease;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(7, 11, 25, 0.4) 0%, rgba(7, 11, 25, 0.95) 100%);
    }
    .hero-content {
      position: relative;
      z-index: 2;
      color: var(--color-white);
    }
    .hero-breadcrumbs {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 1rem;
    }
    .hero-breadcrumbs a { color: var(--color-gold); }
    .dest-title {
      font-family: var(--font-cinzel);
      font-size: 3.5rem;
      color: var(--color-white);
      margin: 0.5rem 0;
      line-height: 1.15;
    }
    .dest-tagline {
      font-size: 1.3rem;
      color: rgba(255, 255, 255, 0.9);
      max-width: 800px;
      margin-bottom: 1.5rem;
    }
    .dest-meta-chips {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .meta-chip {
      background: rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(8px);
      padding: 0.4rem 1rem;
      border-radius: var(--radius-full);
      font-size: 0.85rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .detail-layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3.5rem;
      align-items: start;
    }
    .gallery-wrapper {
      margin-bottom: 2.5rem;
    }
    .gallery-thumbnails {
      display: flex;
      gap: 1rem;
      overflow-x: auto;
      padding-bottom: 0.5rem;
    }
    .thumb-btn {
      width: 120px;
      height: 80px;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 2px solid transparent;
      padding: 0;
      cursor: pointer;
      opacity: 0.6;
      transition: all var(--transition-fast);
    }
    .thumb-btn.active {
      opacity: 1;
      border-color: var(--color-gold);
      transform: scale(1.05);
    }
    .thumb-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .image-caption {
      font-size: 0.85rem;
      color: var(--color-gray-600);
      font-style: italic;
      margin-top: 0.5rem;
    }

    .content-block {
      margin-bottom: 2.5rem;
    }
    .block-title {
      font-size: 2rem;
      margin-bottom: 1rem;
    }
    .block-subtitle {
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
    .editorial-paragraph {
      font-size: 1.05rem;
      color: var(--color-gray-700);
      line-height: 1.8;
      margin-bottom: 1rem;
    }

    .highlights-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .highlight-item {
      display: flex;
      gap: 0.75rem;
      background: var(--color-white);
      padding: 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-200);
    }
    .hl-icon { color: var(--color-gold); font-size: 1.1rem; }
    .highlight-item p { font-size: 0.9rem; color: var(--color-gray-800); }

    .how-to-reach-card {
      background: var(--color-sandstone-light);
      padding: 2rem;
      border-radius: var(--radius-xl);
    }
    .transit-options {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      margin-top: 1rem;
    }
    .transit-box {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
    }
    .transit-icon { font-size: 1.75rem; }
    .transit-box strong { color: var(--color-navy); font-size: 1rem; }
    .transit-box p { font-size: 0.9rem; color: var(--color-gray-700); margin-top: 2px; }

    /* SIDEBAR */
    .sidebar-column {
      position: sticky;
      top: 96px;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .sidebar-card {
      background: var(--color-white);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--color-gray-200);
    }
    .sidebar-card h4 {
      font-size: 1.25rem;
      margin-bottom: 1.25rem;
      border-bottom: 1px solid var(--color-gray-200);
      padding-bottom: 0.75rem;
    }
    .facts-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.75rem;
    }
    .fact-label { display: block; font-size: 0.75rem; text-transform: uppercase; color: var(--color-gray-500); }
    .facts-list strong { font-size: 0.95rem; color: var(--color-navy); }
    .btn-block { width: 100%; display: block; text-align: center; }

    .helpline-card {
      background: var(--color-navy-dark);
      color: var(--color-white);
    }
    .helpline-card h5 { color: var(--color-gold); margin-bottom: 0.5rem; }
    .helpline-card p { font-size: 0.85rem; color: rgba(255, 255, 255, 0.75); margin-bottom: 0.75rem; }
    .helpline-num { font-size: 1.35rem; font-weight: 800; color: var(--color-white); margin-bottom: 0.25rem; }

    .skeleton-detail {
      height: 400px;
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      border-radius: var(--radius-xl);
      animation: skeletonPulse 1.5s infinite;
    }

    .dest-short-lead {
      font-size: 1.1rem;
      color: var(--color-navy);
      line-height: 1.6;
      margin-bottom: 0.75rem;
    }
    .activity-item {
      border-left: 3px solid #0d9488;
    }
    .nearby-pills-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    .nearby-pill {
      background: #f1f5f9;
      color: #334155;
      padding: 0.4rem 0.85rem;
      border-radius: 9999px;
      font-size: 0.85rem;
      font-weight: 600;
      border: 1px solid #e2e8f0;
    }

    @media (max-width: 900px) {
      .detail-layout { grid-template-columns: 1fr; }
      .dest-title { font-size: 2.5rem; }
      .highlights-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class DestinationDetailComponent implements OnInit {
  private destinationService = inject(DestinationService);
  private route = inject(ActivatedRoute);

  destination = signal<Destination | null>(null);
  activeImageIndex = signal<number>(0);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.loadDestination(slug);
      }
    });
  }

  loadDestination(slug: string): void {
    this.destinationService.getDestination(slug).subscribe({
      next: (res) => {
        if (res.success) {
          this.destination.set(res.destination);
          this.activeImageIndex.set(0);
        }
      }
    });
  }

  getCatSlug(catName: string): string {
    if (!catName) return 'heritage-sites';
    return catName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  activeImageUrl(): string {
    const dest = this.destination();
    if (!dest) return MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    if (!dest.images?.length) return getDestinationImage(dest.slug || dest.name);
    return dest.images[this.activeImageIndex()]?.url || dest.images[0].url || getDestinationImage(dest.slug || dest.name);
  }

  onGalleryImgErr(e: Event): void {
    const el = e.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    }
  }

  setActiveImage(index: number): void {
    this.activeImageIndex.set(index);
  }
}
