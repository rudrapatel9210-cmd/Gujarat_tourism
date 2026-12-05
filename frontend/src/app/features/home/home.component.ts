import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DestinationService } from '../../core/services/destination.service';
import { PackageService } from '../../core/services/package.service';
import { Destination, Category } from '../../core/models/destination.model';
import { TourPackage } from '../../core/models/package.model';
import { 
  SafariWaypoint, 
  CircuitCategory, 
  CIRCUIT_CATEGORIES, 
  ALL_SAFARI_WAYPOINTS, 
  buildRouteSvgPath 
} from './safari-waypoints.data';
import {
  getDestinationImage,
  getCategoryHeroImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../core/constants/destination-images';

interface HeroSlide {
  title: string;
  subtitle: string;
  tagline: string;
  badge: string;
  imageUrl: string;
  link: string;
  actionText: string;
}

interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  category: 'heritage' | 'wildlife' | 'culture' | 'coastal';
  imageUrl: string;
  description: string;
  link?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- 1. DYNAMIC PHOTO-FORWARD HERO SLIDER WITH SMOOTH ANIMATION -->
    <section class="hero-slider-section">
      <!-- Rann of Kutch Celestial Star & Salt Crystal Canvas -->
      <canvas #celestialCanvas class="hero-celestial-canvas"></canvas>

      <!-- Sacred Lippan Art & Modhera Sun Rotating Mandala -->
      <svg class="lippan-mandala-bg" viewBox="0 0 800 800" width="800" height="800" style="right: -120px; top: -100px;">
        <circle cx="400" cy="400" r="380" fill="none" stroke="#D4AF37" stroke-width="2" stroke-dasharray="8 8" />
        <circle cx="400" cy="400" r="320" fill="none" stroke="#E8590C" stroke-width="1.5" />
        <circle cx="400" cy="400" r="260" fill="none" stroke="#D4AF37" stroke-width="2" stroke-dasharray="14 6" />
        <g stroke="#FAF9F6" stroke-width="1" opacity="0.35">
          <line x1="400" y1="20" x2="400" y2="780" />
          <line x1="20" y1="400" x2="780" y2="400" />
          <line x1="131" y1="131" x2="669" y2="669" />
          <line x1="669" y1="131" x2="131" y2="669" />
        </g>
        <polygon points="400,90 420,120 400,150 380,120" fill="#FFFFFF" class="mirror-tile-glint" />
        <polygon points="400,650 420,680 400,710 380,680" fill="#FFFFFF" class="mirror-tile-glint" />
        <polygon points="120,380 150,400 120,420 90,400" fill="#FFFFFF" class="mirror-tile-glint" />
        <polygon points="680,380 710,400 680,420 650,400" fill="#FFFFFF" class="mirror-tile-glint" />
      </svg>

      <div 
        *ngFor="let slide of heroSlides; let i = index" 
        class="hero-slide"
        [class.active]="currentSlideIndex() === i"
      >
        <div class="hero-photo-wrap">
          <img [src]="slide.imageUrl" [alt]="slide.title" class="hero-bg-img animate-ken-burns" />
        </div>
        <div class="hero-gradient-overlay"></div>

        <div class="container hero-slide-content" *ngIf="currentSlideIndex() === i">
          <div class="hero-text-wrap animate-fade-in">
            <div class="hero-badge-row">
              <span class="hero-badge animate-float">
                <span class="pulse-dot"></span>
                {{ slide.badge }}
              </span>
              <span class="hero-location-tag">📍 {{ slide.tagline }}</span>
            </div>

            <h1 class="hero-main-title">{{ slide.title }}</h1>
            <p class="hero-description">{{ slide.subtitle }}</p>

            <div class="hero-actions-row">
              <a [routerLink]="slide.link" class="btn btn-primary btn-lg btn-magnetic">
                <span>{{ slide.actionText }}</span>
                <span class="btn-arrow">→</span>
              </a>
              <a routerLink="/packages" class="btn btn-outline-white btn-lg btn-magnetic">
                <span>View All Tour Packages</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Hero Navigation Arrows -->
      <button class="slide-nav-btn prev-btn" (click)="prevSlide()" aria-label="Previous destination">
        ‹
      </button>
      <button class="slide-nav-btn next-btn" (click)="nextSlide()" aria-label="Next destination">
        ›
      </button>

      <!-- Interactive Slide Thumbnail & Tab Switcher -->
      <div class="slider-tabs-bar">
        <div class="container tabs-container">
          <button 
            *ngFor="let slide of heroSlides; let i = index"
            class="slide-tab-btn"
            [class.active]="currentSlideIndex() === i"
            (click)="setSlide(i)"
          >
            <div class="tab-progress-track">
              <div class="tab-progress-bar" [class.running]="currentSlideIndex() === i"></div>
            </div>
            <div class="tab-info">
              <span class="tab-index">0{{ i + 1 }}</span>
              <span class="tab-title">{{ slide.tagline }}</span>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- 2. QUICK SEARCH & STATS FLOATING SECTION -->
    <section class="search-ticker-section">
      <div class="container">
        <!-- Floating Clean Search Widget -->
        <div class="search-card">
          <form (ngSubmit)="onSearchSubmit()" class="search-form">
            <div class="search-field">
              <div class="field-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8590C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div class="field-input-wrap">
                <label>Where to explore?</label>
                <input 
                  type="text" 
                  [(ngModel)]="searchKeyword" 
                  name="searchKeyword"
                  placeholder="Kutch, Gir, Statue of Unity, Somnath..."
                />
              </div>
            </div>

            <div class="search-field">
              <div class="field-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8590C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div class="field-input-wrap">
                <label>Category</label>
                <select [(ngModel)]="searchCategory" name="searchCategory">
                  <option value="All">All Nine Categories</option>
                  <option *ngFor="let c of categories()" [value]="c.name">{{ c.name }}</option>
                </select>
              </div>
            </div>

            <div class="search-field">
              <div class="field-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8590C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div class="field-input-wrap">
                <label>Duration</label>
                <select [(ngModel)]="searchDuration" name="searchDuration">
                  <option value="">Any Duration</option>
                  <option value="3">1 - 3 Days (Weekend Short Trip)</option>
                  <option value="5">4 - 6 Days (Classic Tour)</option>
                  <option value="7">7+ Days (Grand Gujarat Odyssey)</option>
                </select>
              </div>
            </div>

            <button type="submit" class="btn btn-primary search-submit-btn">
              <span>Find Tours</span>
              <span>→</span>
            </button>
          </form>
        </div>

        <!-- Animated Stats Counter Row -->
        <div class="stats-counter-grid">
          <div class="stat-box">
            <span class="stat-number">182<small>m</small></span>
            <span class="stat-caption">World's Tallest Statue of Unity</span>
          </div>
          <div class="stat-box">
            <span class="stat-number">674<small>+</small></span>
            <span class="stat-caption">Pure Asiatic Lions in Gir</span>
          </div>
          <div class="stat-box">
            <span class="stat-number">4</span>
            <span class="stat-caption">UNESCO World Heritage Sites</span>
          </div>
          <div class="stat-box">
            <span class="stat-number">1,600<small>km</small></span>
            <span class="stat-caption">Pristine Arabian Sea Coastline</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2B. EXPLORE GUJARAT TOURISM - NINE SACRED PILLARS -->
    <section class="section explore-categories-section">
      <div class="container">
        <div class="section-header text-center">
          <span class="editorial-subtitle text-gold">Nine Curated Realms of Wonder</span>
          <h2 class="section-title">Explore Gujarat Tourism</h2>
          <p class="section-lead">
            Discover 72 handpicked destinations across Gujarat’s nine monumental categories. Click any category below to explore all eight destinations with interactive maps, rich history, and travel guides.
          </p>
          <div class="gold-divider"></div>
        </div>

        <div class="categories-showcase-grid">
          <article 
            *ngFor="let cat of categories(); let i = index" 
            class="category-card" 
            [routerLink]="['/destinations/category', cat.slug]"
            [attr.data-index]="i"
          >
            <div class="cat-card-media">
              <img [src]="getCategoryImage(cat)" [alt]="cat.name" loading="lazy" (error)="onCatImgErr($event)" />
              <div class="cat-card-overlay"></div>
              <div class="cat-card-top-badges">
                <span class="cat-card-icon">{{ cat.icon }}</span>
                <span class="cat-dest-badge">{{ cat.destinationCount || 8 }} Destinations</span>
              </div>
            </div>
            <div class="cat-card-content">
              <h3 class="cat-card-title">{{ cat.name }}</h3>
              <p class="cat-card-tagline">{{ cat.tagline }}</p>
              <p class="cat-card-desc">{{ cat.description | slice:0:120 }}...</p>
              <div class="cat-card-action">
                <span class="action-text">Explore All 8 Destinations</span>
                <span class="action-arrow">→</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. INTERACTIVE GUJARAT ROYAL EXPEDITION HIGHWAY SAFARI -->
    <section class="section safari-circuit-section">
      <div class="container">
        <div class="section-header text-center">
          <span class="editorial-subtitle" style="color: #FDBA74;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FDBA74" stroke-width="2.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            Interactive Road Odyssey
          </span>
          <h2 class="editorial-title" style="color: #FFFFFF;">The Grand Gujarat Royal Highway Circuit</h2>
          <p class="editorial-desc" style="color: rgba(255, 255, 255, 0.85); max-width: 820px; margin: 0 auto;">
            Traverse all 72 authentic destinations across 9 distinct realms in our animated 4x4 Tour Cruiser. Filter by category, search any landmark, or cruise the complete 3,280 km Grand Circuit!
          </p>
        </div>

        <!-- 9 Category Filter Tabs for the Circuit -->
        <div class="safari-category-filters-bar">
          <button 
            *ngFor="let cat of circuitCategories"
            type="button"
            class="circuit-category-chip"
            [class.active]="selectedCircuitCategory() === cat.slug"
            (click)="selectCircuitCategory(cat.slug)"
          >
            <span class="cat-icon">{{ cat.icon }}</span>
            <span class="cat-name">{{ cat.name }}</span>
            <span class="cat-count">({{ cat.count }})</span>
          </button>
        </div>

        <div class="safari-layout-grid">
          <!-- Animated Interactive Map Viewport -->
          <div class="safari-map-card">
            <!-- Road Header Badge & Search Controls -->
            <div class="safari-map-header">
              <div class="safari-route-badge">
                <span class="radar-dot"></span>
                <span>{{ activeCircuitTitle() }} ({{ activeCircuitWaypoints().length }} Stops)</span>
              </div>
              <div class="safari-header-actions">
                <input 
                  type="text" 
                  [ngModel]="searchCircuitQuery()"
                  (ngModelChange)="onCircuitSearchChange($event)"
                  placeholder="🔍 Search destination / district..." 
                  class="safari-search-input" 
                />
                <button 
                  type="button" 
                  class="btn-circuit-play" 
                  [class.active]="isAutoTourPlaying()"
                  (click)="toggleAutoTour()"
                >
                  <span *ngIf="!isAutoTourPlaying()">▶ Cruise Circuit</span>
                  <span *ngIf="isAutoTourPlaying()">⏸ Pause Cruise</span>
                </button>
              </div>
            </div>

            <!-- SVG Gujarat Circuit Map -->
            <div class="safari-svg-viewport">
              <svg viewBox="0 0 1000 380" class="safari-route-svg">
                <defs>
                  <!-- Headlight Beam Gradient -->
                  <linearGradient id="headlightBeam" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stop-color="#FDE047" stop-opacity="0.85" />
                    <stop offset="60%" stop-color="#F59E0B" stop-opacity="0.35" />
                    <stop offset="100%" stop-color="#FDE047" stop-opacity="0" />
                  </linearGradient>

                  <!-- Land Subtle Gradient -->
                  <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#1E293B" stop-opacity="0.6" />
                    <stop offset="100%" stop-color="#0F172A" stop-opacity="0.8" />
                  </linearGradient>
                </defs>

                <!-- Gujarat Stylized Coastline & State Border -->
                <path 
                  class="gujarat-land-contour" 
                  d="M 60,60 Q 200,30 380,45 Q 520,70 650,90 L 780,120 Q 880,160 840,240 Q 820,310 740,340 Q 640,320 590,260 Q 560,200 490,200 Q 430,220 370,260 Q 300,320 220,300 Q 140,280 160,200 Q 180,160 120,130 Z" 
                  fill="url(#landGrad)" 
                  stroke="rgba(212, 175, 55, 0.25)" 
                  stroke-width="1.5"
                  stroke-dasharray="6 4"
                />

                <!-- Ambient Region Labels -->
                <text x="140" y="45" class="svg-region-label">RANN OF KUTCH</text>
                <text x="360" y="240" class="svg-region-label">SAURASHTRA / KATHIAWAR</text>
                <text x="740" y="210" class="svg-region-label">SOUTH GUJARAT</text>
                <text x="440" y="355" class="svg-water-label">ARABIAN SEA</text>

                <!-- Highway Outer Glow Underlay -->
                <path 
                  class="highway-glow-underlay"
                  [attr.d]="currentRouteSvgPath()"
                  fill="none" 
                  stroke="rgba(232, 89, 12, 0.35)" 
                  stroke-width="12"
                  stroke-linecap="round"
                />

                <!-- Base Solid Roadbed -->
                <path 
                  class="highway-roadbed"
                  [attr.d]="currentRouteSvgPath()"
                  fill="none" 
                  stroke="#334155" 
                  stroke-width="6"
                  stroke-linecap="round"
                />

                <!-- Active Animated Dashed Highway Ribbon -->
                <path 
                  class="highway-animated-ribbon"
                  [attr.d]="currentRouteSvgPath()"
                  fill="none" 
                  stroke="#E8590C" 
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-dasharray="8 6"
                />

                <!-- All Circuit Waypoint Pin Nodes -->
                <g 
                  *ngFor="let wp of activeCircuitWaypoints(); let idx = index" 
                  class="svg-waypoint-group"
                  [class.active-stop]="currentWaypointIndex() === idx"
                  (click)="selectWaypoint(idx)"
                >
                  <!-- Pulse Wave when active -->
                  <circle 
                    *ngIf="currentWaypointIndex() === idx" 
                    [attr.cx]="wp.svgX" 
                    [attr.cy]="wp.svgY" 
                    r="20" 
                    fill="none" 
                    stroke="#E8590C" 
                    stroke-width="2.5" 
                    class="waypoint-pulse-ring" 
                  />
                  <!-- Outer Badge Circle -->
                  <circle 
                    [attr.cx]="wp.svgX" 
                    [attr.cy]="wp.svgY" 
                    [attr.r]="currentWaypointIndex() === idx ? 13 : (activeCircuitWaypoints().length > 25 ? 6 : 8.5)" 
                    [attr.fill]="currentWaypointIndex() === idx ? '#E8590C' : '#1E293B'" 
                    [attr.stroke]="currentWaypointIndex() === idx ? '#FFFFFF' : '#D4AF37'" 
                    [attr.stroke-width]="currentWaypointIndex() === idx ? 2.5 : 1.5" 
                    class="waypoint-node-circle"
                  />
                  <!-- Waypoint Index Number -->
                  <text 
                    *ngIf="activeCircuitWaypoints().length <= 16 || currentWaypointIndex() === idx"
                    [attr.x]="wp.svgX" 
                    [attr.y]="wp.svgY + 4" 
                    text-anchor="middle" 
                    fill="#FFFFFF" 
                    [attr.font-size]="currentWaypointIndex() === idx ? 11 : 8" 
                    font-weight="800"
                  >
                    {{ idx + 1 }}
                  </text>
                  <!-- Pin Title Label -->
                  <text 
                    *ngIf="activeCircuitWaypoints().length <= 16 || currentWaypointIndex() === idx"
                    [attr.x]="wp.svgX" 
                    [attr.y]="wp.svgY + (wp.svgY > 200 ? 22 : -14)" 
                    text-anchor="middle" 
                    [attr.fill]="currentWaypointIndex() === idx ? '#FDBA74' : '#E2E8F0'" 
                    [attr.font-size]="currentWaypointIndex() === idx ? 12 : 9.5" 
                    font-weight="700"
                    class="waypoint-text-label"
                  >
                    {{ wp.name }}
                  </text>
                  <title>{{ idx + 1 }}. {{ wp.name }} ({{ wp.district }}) — {{ wp.category }}</title>
                </g>

                <!-- THE DYNAMIC 4x4 GUJARAT TOURISM SAFARI CRUISER -->
                <g 
                  class="safari-jeep-vehicle"
                  [attr.transform]="'translate(' + safariJeepCoords().x + ',' + safariJeepCoords().y + ') rotate(' + safariJeepCoords().angle + ')'"
                >
                  <!-- Headlight Twin Beams (shining forward) -->
                  <polygon points="20,-8 90,-24 90,8 20,8" fill="url(#headlightBeam)" class="headlight-beam-glow" />

                  <!-- Trailing Dust Particles (when driving) -->
                  <g *ngIf="isSafariDriving()" class="trailing-dust-cluster">
                    <circle cx="-25" cy="-2" r="5" fill="#E2E8F0" opacity="0.4" class="dust-puff-1" />
                    <circle cx="-32" cy="4" r="7" fill="#E2E8F0" opacity="0.3" class="dust-puff-2" />
                    <circle cx="-42" cy="-4" r="9" fill="#E2E8F0" opacity="0.2" class="dust-puff-3" />
                  </g>

                  <!-- 4x4 Off-Road Tires -->
                  <rect x="-16" y="-14" width="10" height="5" rx="2" fill="#0F172A" stroke="#475569" stroke-width="1" />
                  <rect x="8" y="-14" width="10" height="5" rx="2" fill="#0F172A" stroke="#475569" stroke-width="1" />
                  <rect x="-16" y="9" width="10" height="5" rx="2" fill="#0F172A" stroke="#475569" stroke-width="1" />
                  <rect x="8" y="9" width="10" height="5" rx="2" fill="#0F172A" stroke="#475569" stroke-width="1" />

                  <!-- Main Vehicle Body Chassis -->
                  <rect x="-18" y="-10" width="38" height="20" rx="4" fill="#E8590C" stroke="#FFFFFF" stroke-width="1.5" />

                  <!-- Cabin Roof & Windows -->
                  <rect x="-10" y="-8" width="18" height="16" rx="2" fill="#0B132B" stroke="#94A3B8" stroke-width="1" />
                  <line x1="-1" y1="-8" x2="-1" y2="8" stroke="#E8590C" stroke-width="1.5" />

                  <!-- Roof Expedition Rack & Spare Wheel -->
                  <circle cx="-12" cy="0" r="4" fill="#1E293B" stroke="#D4AF37" stroke-width="1" />
                  <line x1="-8" y1="-6" x2="6" y2="-6" stroke="#D4AF37" stroke-width="1.2" />
                  <line x1="-8" y1="6" x2="6" y2="6" stroke="#D4AF37" stroke-width="1.2" />

                  <!-- Front Bumper & Headlights -->
                  <rect x="20" y="-8" width="2" height="4" fill="#FDE047" />
                  <rect x="20" y="4" width="2" height="4" fill="#FDE047" />
                  <rect x="19" y="-10" width="3" height="20" rx="1" fill="#334155" />
                </g>
              </svg>
            </div>

            <!-- Waypoint Pills Quick Navigation (Horizontally Scrollable) -->
            <div class="safari-stops-pills-row">
              <button 
                *ngFor="let wp of activeCircuitWaypoints(); let idx = index" 
                class="stop-pill-btn"
                [class.active]="currentWaypointIndex() === idx"
                (click)="selectWaypoint(idx)"
              >
                <span class="stop-num">#{{ (idx + 1) < 10 ? '0' + (idx + 1) : (idx + 1) }}</span>
                <span class="stop-name">{{ wp.name }}</span>
                <span class="stop-cat">{{ wp.district }} • {{ wp.category }}</span>
              </button>
            </div>
          </div>

          <!-- Dynamic Trip Dashboard & Active Stop Showcase -->
          <div class="safari-dashboard-card animate-fade-in" *ngIf="activeWaypoint() as currentWp">
            <!-- Digital Odometer / Live Telemetry -->
            <div class="safari-odometer-box">
              <div class="odometer-top-row">
                <span class="odometer-label">EXPEDITION ODOMETER</span>
                <span class="odometer-status" [class.driving]="isSafariDriving()">
                  {{ isSafariDriving() ? 'Cruising to Destination...' : 'Stationary at Landmark' }}
                </span>
              </div>
              <div class="odometer-digits">
                <span class="digit-box">{{ getOdometerDigit(3) }}</span>
                <span class="digit-box">{{ getOdometerDigit(2) }}</span>
                <span class="digit-box">{{ getOdometerDigit(1) }}</span>
                <span class="digit-box">{{ getOdometerDigit(0) }}</span>
                <span class="digit-unit">KM</span>
              </div>
            </div>

            <!-- Active Waypoint Media Card -->
            <div class="waypoint-showcase-body">
              <div class="waypoint-photo-frame">
                <img [src]="currentWp.photoUrl" [alt]="currentWp.name" (error)="onCatImgErr($event)" />
                <span class="waypoint-time-tag">⏱️ {{ currentWp.timeHours }}</span>
                <span class="waypoint-dist-tag">📍 {{ currentWp.distKm }} km odometer</span>
              </div>

              <div class="waypoint-info-block">
                <div class="waypoint-badge-row">
                  <span class="waypoint-region-chip">{{ currentWp.region }}</span>
                  <span class="waypoint-cat-chip">{{ currentWp.category }}</span>
                </div>
                <h3 class="waypoint-headline">{{ currentWp.name }}</h3>
                <p class="waypoint-subhead">{{ currentWp.tagline }}</p>
                <p class="waypoint-note">
                  <strong>Cultural Insight:</strong> {{ currentWp.culturalNote }}
                </p>

                <div class="waypoint-actions-row">
                  <a [routerLink]="currentWp.link" class="btn btn-primary btn-sm">
                    Explore Destination Details →
                  </a>
                  <button type="button" class="btn btn-outline-white btn-sm" (click)="advanceToNextWaypoint()">
                    Drive Next Wonder ({{ ((currentWaypointIndex() + 1) % activeCircuitWaypoints().length) + 1 }}/{{ activeCircuitWaypoints().length }}) →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. OFFICIAL TOURISM TRUST & SAFETY -->
    <section class="section section-bg-alt trust-section">
      <div class="container">
        <div class="section-header text-center">
          <span class="editorial-subtitle">Official Tourism Corporation</span>
          <h2 class="editorial-title">Why Travel With Us?</h2>
        </div>

        <div class="trust-features-grid">
          <div class="trust-card">
            <div class="trust-icon-wrap">🛡️</div>
            <h4>Direct Government Booking</h4>
            <p>100% verified rates and authentic permits for Gir Lion safaris and Rann Utsav without hidden agent markups.</p>
          </div>
          <div class="trust-card">
            <div class="trust-icon-wrap">📜</div>
            <h4>Certified Local Guides</h4>
            <p>Knowledgeable storytellers certified by Gujarat Tourism to unlock ancient Solanki architecture and folklore.</p>
          </div>
          <div class="trust-card">
            <div class="trust-icon-wrap">🤝</div>
            <h4>Clear 20% Cancellation Terms</h4>
            <p>Transparent policy: standard 20% administrative deduction for cancellations, with the remaining 80% refunded directly.</p>
          </div>
          <div class="trust-card">
            <div class="trust-icon-wrap">📞</div>
            <h4>24x7 Official Helpline</h4>
            <p>Direct assistance across all districts via our toll-free tourist hotline 1800 200 5080.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* CELESTIAL CANVAS & LIPPAN MANDALA */
    .hero-celestial-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 2;
    }

    .lippan-mandala-bg {
      position: absolute;
      pointer-events: none;
      z-index: 2;
      opacity: 0.16;
      animation: rotateMandala 90s linear infinite;
      transform-origin: 400px 400px;
    }
    @keyframes rotateMandala {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .mirror-tile-glint {
      animation: mirrorGlintPulse 3s ease-in-out infinite alternate;
    }
    @keyframes mirrorGlintPulse {
      0% { opacity: 0.25; transform: scale(0.9); }
      100% { opacity: 1; filter: drop-shadow(0 0 6px #FFFFFF); transform: scale(1.1); }
    }

    /* AMBIENT UTTARAYAN KITES SKY LAYER */
    .hero-kites-sky-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 4;
      overflow: hidden;
    }

    .patang-flying-item {
      position: absolute;
      cursor: pointer;
      pointer-events: auto;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35));
      will-change: transform;
    }
    .patang-slow {
      animation: kiteFloatSlow 7s ease-in-out infinite alternate;
    }
    .patang-fast {
      animation: kiteFloatFast 5.2s ease-in-out infinite alternate;
    }
    @keyframes kiteFloatSlow {
      0% { transform: translate(0, 0) rotate(5deg); }
      50% { transform: translate(-18px, -22px) rotate(-7deg); }
      100% { transform: translate(14px, -38px) rotate(9deg); }
    }
    @keyframes kiteFloatFast {
      0% { transform: translate(0, 0) rotate(-6deg); }
      50% { transform: translate(20px, -28px) rotate(10deg); }
      100% { transform: translate(-14px, -45px) rotate(-8deg); }
    }
    .patang-flying-item:hover {
      transform: scale(1.16) rotate(10deg) translateY(-8px) !important;
      filter: drop-shadow(0 12px 24px rgba(232, 89, 12, 0.6));
    }
    .patang-tail-path {
      animation: tailWiggle 1.8s ease-in-out infinite alternate;
      transform-origin: top center;
    }
    @keyframes tailWiggle {
      0% { transform: rotate(-10deg); }
      100% { transform: rotate(14deg); }
    }

    /* USER LAUNCHED PATANG KITES & CELEBRATIONS */
    .launched-kite {
      position: absolute;
      pointer-events: none;
      animation: launchSkyUp 3.2s cubic-bezier(0.15, 0.85, 0.35, 1.2) forwards;
      filter: drop-shadow(0 10px 20px rgba(232, 89, 12, 0.5));
      z-index: 20;
    }
    @keyframes launchSkyUp {
      0% { transform: scale(0.3) rotate(0deg); opacity: 0; }
      15% { opacity: 1; transform: scale(1) rotate(14deg); }
      85% { opacity: 0.9; }
      100% { transform: translate(140px, -380px) scale(0.6) rotate(35deg); opacity: 0; }
    }

    .kai-po-che-popup {
      position: absolute;
      pointer-events: none;
      background: #E8590C;
      color: #FFFFFF;
      font-weight: 800;
      font-size: 0.85rem;
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-full);
      box-shadow: 0 4px 14px rgba(232, 89, 12, 0.6);
      animation: popupCheer 2.8s ease-out forwards;
      z-index: 25;
      white-space: nowrap;
      border: 1.5px solid #FFFFFF;
    }
    @keyframes popupCheer {
      0% { transform: scale(0.5) translateY(0); opacity: 0; }
      15% { transform: scale(1.15) translateY(-20px); opacity: 1; }
      40% { transform: scale(1) translateY(-35px); opacity: 1; }
      100% { transform: scale(0.9) translateY(-80px); opacity: 0; }
    }

    .hero-festive-ctrl {
      margin-top: 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .festive-sky-btn {
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.65rem 1.25rem;
      background: rgba(255, 255, 255, 0.15);
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      border-radius: var(--radius-full);
      color: #FFFFFF;
      font-size: 0.9rem;
      backdrop-filter: blur(8px);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .festive-sky-btn:hover {
      background: var(--color-primary);
      border-color: var(--color-primary);
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(232, 89, 12, 0.5);
    }
    .festive-kite-icon {
      font-size: 1.25rem;
      animation: kiteWiggle 1.2s infinite alternate;
    }
    @keyframes kiteWiggle {
      0% { transform: rotate(-8deg); }
      100% { transform: rotate(12deg); }
    }
    .festive-counter-badge {
      background: #D4AF37;
      color: #0B132B;
      font-weight: 800;
      font-size: 0.725rem;
      padding: 0.2rem 0.55rem;
      border-radius: var(--radius-full);
      text-transform: uppercase;
    }
    .festive-hint {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.75);
      font-style: italic;
    }

    /* CARD 3D TILT & SHINE EFFECTS */
    .card-3d-tilt {
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
    }
    .card-3d-tilt:hover {
      transform: translateY(-8px) rotateX(2deg) rotateY(-1deg);
    }
    .card-shine-effect {
      position: relative;
      overflow: hidden;
    }
    .card-shine-effect::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(60deg, transparent 40%, rgba(255, 255, 255, 0.18) 50%, transparent 60%);
      transform: rotate(25deg) translateY(-100%);
      transition: transform 0.75s ease;
      pointer-events: none;
    }
    .card-shine-effect:hover::after {
      transform: rotate(25deg) translateY(100%);
    }

    /* 1. HERO SLIDER */
    .hero-slider-section {
      position: relative;
      min-height: 86vh;
      overflow: hidden;
      display: flex;
      align-items: center;
      background: #0F172A;
    }

    .hero-slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.8s ease-in-out, visibility 0.8s;
      display: flex;
      align-items: center;
    }

    .hero-slide.active {
      opacity: 1;
      visibility: visible;
      z-index: 1;
    }

    .hero-photo-wrap {
      position: absolute;
      inset: 0;
      overflow: hidden;
      background: #1E293B;
    }

    .hero-bg-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
      transform-origin: center;
    }

    /* Soft natural vignette so photo shines brightly while text remains 100% readable */
    .hero-gradient-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg, 
        rgba(15, 23, 42, 0.82) 0%, 
        rgba(15, 23, 42, 0.45) 55%, 
        rgba(15, 23, 42, 0.15) 100%
      );
    }

    .hero-slide-content {
      position: relative;
      z-index: 2;
      padding: 3rem 1.5rem 6rem;
    }

    .hero-text-wrap {
      max-width: 720px;
    }

    .hero-badge-row {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.35rem 1rem;
      border-radius: var(--radius-full);
      background: rgba(232, 89, 12, 0.9);
      color: #FFFFFF;
      font-size: 0.825rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      box-shadow: 0 4px 12px rgba(232, 89, 12, 0.4);
    }

    .pulse-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #FFFFFF;
      box-shadow: 0 0 8px #FFFFFF;
    }

    .hero-location-tag {
      color: rgba(255, 255, 255, 0.9);
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 0.05em;
    }

    .hero-main-title {
      font-family: var(--font-serif);
      font-size: 3.5rem;
      font-weight: 700;
      color: #FFFFFF;
      line-height: 1.15;
      margin-bottom: 1.25rem;
      text-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    }

    .hero-description {
      font-size: 1.15rem;
      color: rgba(255, 255, 255, 0.9);
      line-height: 1.65;
      margin-bottom: 2rem;
      max-width: 600px;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
    }

    .hero-actions-row {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn-arrow {
      transition: transform var(--transition-fast);
    }
    .btn:hover .btn-arrow {
      transform: translateX(4px);
    }

    /* Slider Side Arrows */
    .slide-nav-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      z-index: 10;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.4);
      color: #FFFFFF;
      font-size: 1.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      backdrop-filter: blur(8px);
      transition: all var(--transition-fast);
    }
    .slide-nav-btn:hover {
      background: var(--color-primary);
      border-color: var(--color-primary);
      transform: translateY(-50%) scale(1.08);
    }
    .prev-btn { left: 1.5rem; }
    .next-btn { right: 1.5rem; }

    /* Interactive Slide Tabs Bar */
    .slider-tabs-bar {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 10;
      background: linear-gradient(180deg, transparent 0%, rgba(15, 23, 42, 0.9) 100%);
      padding: 1.25rem 0 1rem;
    }
    .tabs-container {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }
    .slide-tab-btn {
      background: transparent;
      border: none;
      text-align: left;
      cursor: pointer;
      padding: 0.5rem 0;
      color: rgba(255, 255, 255, 0.7);
      transition: color var(--transition-fast);
    }
    .slide-tab-btn.active {
      color: #FFFFFF;
    }
    .tab-progress-track {
      width: 100%;
      height: 3px;
      background: rgba(255, 255, 255, 0.25);
      border-radius: var(--radius-full);
      overflow: hidden;
      margin-bottom: 0.5rem;
    }
    .tab-progress-bar {
      height: 100%;
      width: 0%;
      background: var(--color-primary);
      border-radius: var(--radius-full);
    }
    .slide-tab-btn.active .tab-progress-bar.running {
      animation: progressFill 5.5s linear forwards;
    }
    @keyframes progressFill {
      0% { width: 0%; }
      100% { width: 100%; }
    }
    .tab-info {
      display: flex;
      align-items: baseline;
      gap: 0.5rem;
    }
    .tab-index {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--color-primary);
    }
    .tab-title {
      font-size: 0.85rem;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* 2. SEARCH & STATS FLOATING CARD */
    .search-ticker-section {
      position: relative;
      margin-top: -2.5rem;
      z-index: 20;
      padding-bottom: 2rem;
    }

    .search-card {
      background: #FFFFFF;
      padding: 1rem 1.25rem;
      border-radius: var(--radius-xl);
      box-shadow: 0 16px 36px -4px rgba(15, 23, 42, 0.12);
      border: 1px solid var(--color-border);
      margin-bottom: 2.5rem;
    }

    .search-form {
      display: grid;
      grid-template-columns: 1.5fr 1.2fr 1.2fr auto;
      gap: 1rem;
      align-items: center;
    }

    .search-field {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      border-right: 1px solid var(--color-border);
    }

    .field-icon-wrap {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: var(--color-primary-light);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .field-input-wrap {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .field-input-wrap label {
      font-size: 0.725rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-muted);
      margin-bottom: 0.15rem;
    }

    .field-input-wrap input,
    .field-input-wrap select {
      border: none;
      outline: none;
      font-size: 0.925rem;
      font-weight: 600;
      color: var(--color-dark);
      background: transparent;
      padding: 0.2rem 0;
    }

    .search-submit-btn {
      padding: 0.85rem 2rem;
      font-size: 1rem;
      border-radius: var(--radius-full);
      white-space: nowrap;
    }

    /* Stats Counter Row */
    .stats-counter-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
      background: #FFFFFF;
      padding: 1.75rem;
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-sm);
    }
    .stat-box {
      text-align: center;
      border-right: 1px solid var(--color-border);
    }
    .stat-box:last-child {
      border-right: none;
    }
    .stat-number {
      display: block;
      font-family: var(--font-sans);
      font-size: 2.25rem;
      font-weight: 800;
      color: var(--color-dark);
      line-height: 1;
      margin-bottom: 0.35rem;
    }
    .stat-number small {
      color: var(--color-primary);
      font-size: 1.4rem;
    }
    .stat-caption {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--color-slate-light);
    }

    /* 3. PHOTO-RICH DESTINATIONS */
    .destinations-photo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.75rem;
      margin-bottom: 2.5rem;
    }

    .dest-photo-card {
      background: #FFFFFF;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-sm);
      transition: all var(--transition-slow);
      display: flex;
      flex-direction: column;
    }
    .dest-photo-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 32px -4px rgba(15, 23, 42, 0.12);
      border-color: var(--color-primary-border);
    }

    .dest-image-wrap {
      position: relative;
      height: 220px;
      overflow: hidden;
    }
    .dest-image-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .dest-photo-card:hover .dest-image-wrap img {
      transform: scale(1.08);
    }

    .dest-badge-top {
      position: absolute;
      top: 0.85rem;
      left: 0.85rem;
      right: 0.85rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 2;
    }
    .category-pill {
      background: rgba(15, 23, 42, 0.85);
      color: #FFFFFF;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.725rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      backdrop-filter: blur(4px);
    }
    .rating-pill {
      background: #FFFFFF;
      color: #B45309;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.25rem 0.6rem;
      border-radius: var(--radius-full);
      box-shadow: var(--shadow-sm);
    }

    .dest-hover-overlay {
      position: absolute;
      bottom: 0.85rem;
      left: 0.85rem;
      z-index: 2;
    }
    .dest-region-tag {
      background: rgba(255, 255, 255, 0.95);
      color: var(--color-dark);
      padding: 0.2rem 0.6rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 600;
    }

    .dest-card-content {
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .dest-title {
      font-family: var(--font-sans);
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--color-dark);
      margin-bottom: 0.4rem;
    }
    .dest-tagline {
      font-size: 0.875rem;
      color: var(--color-slate-light);
      line-height: 1.5;
      margin-bottom: 1.25rem;
      flex: 1;
    }
    .dest-card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 0.85rem;
      border-top: 1px solid var(--color-border);
      font-size: 0.85rem;
    }
    .dest-timings {
      color: var(--color-muted);
      font-size: 0.775rem;
    }
    .dest-link {
      font-weight: 700;
      color: var(--color-primary);
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }
    .dest-link:hover {
      color: var(--color-primary-hover);
    }

    /* 2B. EXPLORE GUJARAT TOURISM CATEGORIES */
    .explore-categories-section {
      background: #fdfefe;
      padding: 5rem 0 4.5rem;
    }
    .categories-showcase-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: 2rem;
      margin-top: 2.5rem;
    }
    .category-card {
      background: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.04);
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: inherit;
      cursor: pointer;
      transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .category-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 36px rgba(11, 26, 48, 0.12);
      border-color: #fde68a;
    }
    .cat-card-media {
      position: relative;
      height: 220px;
      overflow: hidden;
      background: #0f172a;
    }
    .cat-card-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    .category-card:hover .cat-card-media img {
      transform: scale(1.08);
    }
    .cat-card-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.25) 0%, transparent 40%, rgba(10, 25, 47, 0.75) 100%);
      pointer-events: none;
    }
    .cat-card-top-badges {
      position: absolute;
      top: 1rem;
      left: 1rem;
      right: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 2;
    }
    .cat-card-icon {
      font-size: 1.6rem;
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 50%;
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
    .cat-dest-badge {
      background: #d4af37;
      color: #0b1a30;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.35rem 0.75rem;
      border-radius: 9999px;
      letter-spacing: 0.03em;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }
    .cat-card-content {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .cat-card-title {
      font-family: 'Cinzel', serif;
      font-size: 1.35rem;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 0.35rem;
    }
    .cat-card-tagline {
      font-size: 0.85rem;
      color: #d97706;
      font-weight: 600;
      margin-bottom: 0.75rem;
    }
    .cat-card-desc {
      font-size: 0.9rem;
      line-height: 1.6;
      color: #64748b;
      margin-bottom: 1.25rem;
      flex: 1;
    }
    .cat-card-action {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 1rem;
      border-top: 1px solid #f1f5f9;
      color: #0f172a;
      font-size: 0.875rem;
      font-weight: 700;
      transition: color 0.2s ease;
    }
    .category-card:hover .cat-card-action {
      color: #b89326;
    }
    .action-arrow {
      font-size: 1.1rem;
      transition: transform 0.2s ease;
    }
    .category-card:hover .action-arrow {
      transform: translateX(4px);
    }

    /* 3.5 GUJARAT ROYAL EXPEDITION HIGHWAY SAFARI */
    .safari-circuit-section {
      background: #0B132B;
      color: #FFFFFF;
      position: relative;
      overflow: hidden;
      padding: 5rem 0;
    }
    .safari-circuit-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 80% 20%, rgba(232, 89, 12, 0.12) 0%, transparent 60%);
      pointer-events: none;
    }

    /* Safari Circuit Category Chips Bar */
    .safari-category-filters-bar {
      display: flex;
      gap: 0.5rem;
      overflow-x: auto;
      padding: 0.25rem 0.25rem 0.85rem;
      margin-top: 1.5rem;
      scrollbar-width: thin;
      scrollbar-color: rgba(232, 89, 12, 0.4) rgba(15, 23, 42, 0.5);
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
    .safari-category-filters-bar::-webkit-scrollbar {
      height: 5px;
    }
    .safari-category-filters-bar::-webkit-scrollbar-thumb {
      background: rgba(232, 89, 12, 0.5);
      border-radius: 4px;
    }
    .circuit-category-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: rgba(255, 255, 255, 0.85);
      padding: 0.45rem 0.95rem;
      border-radius: var(--radius-full);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all var(--transition-fast);
      flex-shrink: 0;
    }
    .circuit-category-chip:hover {
      background: rgba(255, 255, 255, 0.16);
      color: #FFFFFF;
      border-color: rgba(255, 255, 255, 0.35);
      transform: translateY(-1px);
    }
    .circuit-category-chip.active {
      background: linear-gradient(135deg, #E8590C, #C2410C);
      border-color: #FDBA74;
      color: #FFFFFF;
      box-shadow: 0 4px 14px rgba(232, 89, 12, 0.45);
    }
    .circuit-category-chip .cat-count {
      opacity: 0.75;
      font-size: 0.725rem;
    }

    .safari-layout-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
      gap: 1.75rem;
      align-items: stretch;
      margin-top: 2rem;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    .safari-map-card {
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-xl);
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 40px -8px rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(12px);
      min-width: 0;
      max-width: 100%;
      overflow: hidden;
      box-sizing: border-box;
    }

    .safari-map-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .safari-route-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(232, 89, 12, 0.15);
      border: 1px solid rgba(232, 89, 12, 0.4);
      color: #FDBA74;
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.03em;
    }

    .radar-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #E8590C;
      box-shadow: 0 0 8px #E8590C;
      animation: radarPulse 1.5s infinite;
    }
    @keyframes radarPulse {
      0% { transform: scale(0.9); opacity: 0.8; }
      50% { transform: scale(1.4); opacity: 1; }
      100% { transform: scale(0.9); opacity: 0.8; }
    }

    .btn-circuit-play {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #FFFFFF;
      padding: 0.4rem 1rem;
      border-radius: var(--radius-full);
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
      transition: all var(--transition-fast);
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }
    .btn-circuit-play:hover, .btn-circuit-play.active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      box-shadow: 0 4px 14px rgba(232, 89, 12, 0.4);
    }

    .safari-header-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex: 1;
      justify-content: flex-end;
      min-width: 250px;
    }
    .safari-search-input {
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: var(--radius-full);
      padding: 0.4rem 0.95rem;
      color: #FFFFFF;
      font-size: 0.8rem;
      flex: 1;
      max-width: 280px;
      min-width: 140px;
      transition: all var(--transition-fast);
    }
    .safari-search-input:focus {
      outline: none;
      border-color: #E8590C;
      box-shadow: 0 0 10px rgba(232, 89, 12, 0.4);
    }
    .safari-search-input::placeholder {
      color: rgba(255, 255, 255, 0.45);
    }

    .safari-svg-viewport {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      height: 420px;
      background: radial-gradient(ellipse at 50% 50%, #172554 0%, #0B132B 80%);
      border-radius: var(--radius-lg);
      border: 1px solid rgba(255, 255, 255, 0.08);
      overflow: hidden;
      position: relative;
      box-sizing: border-box;
    }
    .safari-route-svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .svg-region-label {
      font-family: var(--font-sans);
      font-size: 10px;
      letter-spacing: 0.12em;
      fill: rgba(255, 255, 255, 0.25);
      font-weight: 800;
    }
    .svg-water-label {
      font-family: var(--font-sans);
      font-size: 11px;
      letter-spacing: 0.2em;
      fill: rgba(56, 189, 248, 0.35);
      font-weight: 800;
      font-style: italic;
    }

    .highway-animated-ribbon {
      animation: roadDash 1s linear infinite;
    }
    @keyframes roadDash {
      to { stroke-dashoffset: -36; }
    }

    .svg-waypoint-group {
      cursor: pointer;
      transition: transform 0.25s ease;
    }
    .svg-waypoint-group:hover .waypoint-node-circle {
      stroke: #FFFFFF;
      fill: var(--color-primary);
      filter: drop-shadow(0 0 10px rgba(232, 89, 12, 0.8));
    }
    .waypoint-text-label {
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.85);
      pointer-events: none;
    }

    .waypoint-pulse-ring {
      animation: waypointPulse 1.8s cubic-bezier(0.1, 0.8, 0.3, 1) infinite;
    }
    @keyframes waypointPulse {
      0% { r: 14px; opacity: 1; stroke-width: 2.5px; }
      100% { r: 34px; opacity: 0; stroke-width: 0.5px; }
    }

    .safari-jeep-vehicle {
      transition: transform 1.2s cubic-bezier(0.25, 1, 0.5, 1);
      filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.6));
    }
    .headlight-beam-glow {
      animation: beamShimmer 2s ease-in-out infinite alternate;
    }
    @keyframes beamShimmer {
      0% { opacity: 0.65; }
      100% { opacity: 0.95; }
    }

    .dust-puff-1 { animation: dustPuff 0.7s infinite; }
    .dust-puff-2 { animation: dustPuff 0.7s infinite 0.2s; }
    .dust-puff-3 { animation: dustPuff 0.7s infinite 0.4s; }
    @keyframes dustPuff {
      0% { transform: scale(0.4); opacity: 0.6; }
      100% { transform: scale(1.6) translateX(-15px); opacity: 0; }
    }

    .safari-stops-pills-row {
      display: flex;
      gap: 0.5rem;
      overflow-x: auto;
      padding: 0.65rem 0.2rem;
      margin-top: 1rem;
      scrollbar-width: thin;
      scrollbar-color: rgba(232, 89, 12, 0.4) rgba(15, 23, 42, 0.5);
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
    .safari-stops-pills-row::-webkit-scrollbar {
      height: 6px;
    }
    .safari-stops-pills-row::-webkit-scrollbar-track {
      background: rgba(15, 23, 42, 0.5);
      border-radius: 4px;
    }
    .safari-stops-pills-row::-webkit-scrollbar-thumb {
      background: rgba(232, 89, 12, 0.5);
      border-radius: 4px;
    }
    .safari-stops-pills-row::-webkit-scrollbar-thumb:hover {
      background: var(--color-primary);
    }

    .stop-pill-btn {
      flex: 0 0 auto;
      min-width: 140px;
      max-width: 185px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-md);
      padding: 0.5rem 0.65rem;
      color: rgba(255, 255, 255, 0.85);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.2rem;
      transition: all var(--transition-fast);
      text-align: left;
      box-sizing: border-box;
    }
    .stop-pill-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      color: #FFFFFF;
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }
    .stop-pill-btn.active {
      background: linear-gradient(135deg, #E8590C, #C2410C);
      border-color: #FDBA74;
      color: #FFFFFF;
      box-shadow: 0 4px 14px rgba(232, 89, 12, 0.45);
      transform: translateY(-2px);
    }
    .stop-num {
      font-size: 0.7rem;
      font-weight: 800;
      color: #FDBA74;
    }
    .stop-pill-btn.active .stop-num {
      color: #FFFFFF;
    }
    .stop-name {
      font-size: 0.775rem;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    }
    .stop-cat {
      font-size: 0.675rem;
      opacity: 0.75;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    }

    .waypoint-badge-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .waypoint-cat-chip {
      display: inline-block;
      background: rgba(232, 89, 12, 0.2);
      border: 1px solid rgba(232, 89, 12, 0.4);
      color: #FDBA74;
      font-size: 0.725rem;
      font-weight: 700;
      padding: 0.2rem 0.55rem;
      border-radius: var(--radius-full);
    }

    /* Safari Dashboard Card */
    .safari-dashboard-card {
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-xl);
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      box-shadow: 0 20px 40px -8px rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(12px);
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
    }

    .safari-odometer-box {
      background: #020617;
      border: 1px solid rgba(212, 175, 55, 0.4);
      border-radius: var(--radius-lg);
      padding: 1rem 1.25rem;
      box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.8);
    }
    .odometer-top-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.4rem;
    }
    .odometer-label {
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #94A3B8;
    }
    .odometer-status {
      font-size: 0.725rem;
      font-weight: 700;
      color: #10B981;
    }
    .odometer-status.driving {
      color: #F59E0B;
      animation: pulseText 1s infinite alternate;
    }
    @keyframes pulseText {
      0% { opacity: 0.6; }
      100% { opacity: 1; }
    }

    .odometer-digits {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
    .digit-box {
      background: #0F172A;
      border: 1px solid #334155;
      color: #FDE047;
      font-family: monospace, monospace;
      font-size: 1.85rem;
      font-weight: 800;
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.6);
    }
    .digit-unit {
      color: #D4AF37;
      font-weight: 800;
      font-size: 1rem;
      margin-left: 0.35rem;
      letter-spacing: 0.05em;
    }

    .waypoint-showcase-body {
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 1.25rem;
    }
    .waypoint-photo-frame {
      position: relative;
      height: 190px;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    .waypoint-photo-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
    .waypoint-photo-frame:hover img {
      transform: scale(1.06);
    }
    .waypoint-time-tag {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      background: rgba(15, 23, 42, 0.85);
      color: #FFFFFF;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      backdrop-filter: blur(4px);
    }
    .waypoint-dist-tag {
      position: absolute;
      bottom: 0.75rem;
      right: 0.75rem;
      background: rgba(232, 89, 12, 0.9);
      color: #FFFFFF;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
    }

    .waypoint-info-block {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      flex: 1;
    }
    .waypoint-region-chip {
      color: #D4AF37;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .waypoint-headline {
      font-family: var(--font-sans);
      font-size: 1.45rem;
      font-weight: 800;
      color: #FFFFFF;
      margin: 0;
    }
    .waypoint-subhead {
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.85);
      line-height: 1.5;
      margin: 0;
    }
    .waypoint-note {
      font-size: 0.85rem;
      color: #CBD5E1;
      background: rgba(255, 255, 255, 0.06);
      border-left: 3px solid #E8590C;
      padding: 0.6rem 0.85rem;
      border-radius: 0 var(--radius-md) var(--radius-md) 0;
      margin: 0.25rem 0;
      line-height: 1.5;
    }
    .waypoint-actions-row {
      display: flex;
      gap: 0.75rem;
      margin-top: auto;
      flex-wrap: wrap;
    }

    /* 4. INTERACTIVE PHOTO GALLERY */
    .photo-gallery-section {
      background-color: #F8FAFC;
    }

    .gallery-filters {
      display: flex;
      justify-content: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      margin: 1.75rem 0 2.5rem;
    }

    .filter-pill {
      background: #FFFFFF;
      border: 1px solid var(--color-border);
      padding: 0.45rem 1.25rem;
      border-radius: var(--radius-full);
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-slate);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .filter-pill:hover {
      border-color: var(--color-primary);
      color: var(--color-primary);
    }
    .filter-pill.active {
      background: var(--color-primary);
      color: #FFFFFF;
      border-color: var(--color-primary);
      box-shadow: 0 4px 12px rgba(232, 89, 12, 0.3);
    }

    .gallery-photo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .gallery-item {
      border-radius: var(--radius-lg);
      overflow: hidden;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      transition: transform var(--transition-slow);
    }
    .gallery-item:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-luxury);
    }

    .gallery-img-container {
      position: relative;
      height: 240px;
      overflow: hidden;
    }
    .gallery-img-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .gallery-item:hover .gallery-img-container img {
      transform: scale(1.09);
    }

    .gallery-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 40%, rgba(15, 23, 42, 0.85) 100%);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 1rem;
      opacity: 0.9;
      transition: opacity var(--transition-fast);
    }

    .gallery-zoom-icon {
      align-self: flex-end;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: rgba(232, 89, 12, 0.85);
      display: flex;
      align-items: center;
      justify-content: center;
      transform: scale(0.8);
      opacity: 0;
      transition: all var(--transition-fast);
    }
    .gallery-item:hover .gallery-zoom-icon {
      transform: scale(1);
      opacity: 1;
    }

    .gallery-item-info {
      color: #FFFFFF;
    }
    .gallery-loc {
      font-size: 0.75rem;
      color: #FDBA74;
      font-weight: 600;
    }
    .gallery-title {
      font-family: var(--font-sans);
      font-size: 1.05rem;
      font-weight: 700;
      margin: 0.15rem 0 0;
    }

    /* 5. LIGHTBOX MODAL */
    .lightbox-modal {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(15, 23, 42, 0.9);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      animation: fadeIn 0.25s ease;
    }

    .lightbox-content {
      background: #FFFFFF;
      border-radius: var(--radius-xl);
      max-width: 800px;
      width: 100%;
      overflow: hidden;
      position: relative;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }

    .lightbox-close-btn {
      position: absolute;
      top: 1rem;
      right: 1rem;
      z-index: 10;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(15, 23, 42, 0.7);
      color: #FFFFFF;
      border: none;
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background var(--transition-fast);
    }
    .lightbox-close-btn:hover {
      background: var(--color-primary);
    }

    .lightbox-image-wrap {
      height: 420px;
      background: #000;
    }
    .lightbox-image-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .lightbox-caption {
      padding: 1.5rem;
    }
    .caption-header {
      margin-bottom: 0.6rem;
    }
    .caption-loc {
      font-size: 0.8rem;
      color: var(--color-primary);
      font-weight: 700;
      text-transform: uppercase;
    }
    .caption-header h3 {
      font-size: 1.5rem;
      color: var(--color-dark);
      margin-top: 0.2rem;
    }
    .lightbox-caption p {
      color: var(--color-slate-light);
      font-size: 0.95rem;
      line-height: 1.6;
      margin-bottom: 1.25rem;
    }

    /* 6. MODERN PACKAGES */
    .packages-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
      margin-bottom: 2.5rem;
    }

    .package-modern-card {
      background: #FFFFFF;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-sm);
      transition: all var(--transition-slow);
      display: flex;
      flex-direction: column;
    }
    .package-modern-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 18px 36px -4px rgba(15, 23, 42, 0.12);
      border-color: var(--color-primary-border);
    }

    .pkg-img-wrap {
      position: relative;
      height: 220px;
      overflow: hidden;
    }
    .pkg-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .package-modern-card:hover .pkg-img-wrap img {
      transform: scale(1.08);
    }

    .pkg-duration-pill {
      position: absolute;
      top: 0.85rem;
      left: 0.85rem;
      background: rgba(15, 23, 42, 0.85);
      color: #FFFFFF;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
    }

    .pkg-avail-pill {
      position: absolute;
      top: 0.85rem;
      right: 0.85rem;
      background: #059669;
      color: #FFFFFF;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.725rem;
      font-weight: 700;
    }

    .pkg-card-body {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .pkg-meta-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }
    .pkg-group-info {
      font-size: 0.8rem;
      color: var(--color-muted);
      font-weight: 600;
    }

    .pkg-title {
      font-family: var(--font-sans);
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--color-dark);
      margin-bottom: 0.5rem;
      line-height: 1.3;
    }

    .pkg-summary {
      font-size: 0.875rem;
      color: var(--color-slate-light);
      line-height: 1.55;
      margin-bottom: 1.25rem;
    }

    .pkg-features {
      list-style: none;
      margin-bottom: 1.5rem;
      flex: 1;
    }
    .pkg-features li {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.85rem;
      color: var(--color-slate);
      margin-bottom: 0.4rem;
    }
    .check-icon {
      color: #059669;
      font-weight: 800;
    }

    .pkg-footer-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding-top: 1rem;
      border-top: 1px solid var(--color-border);
    }

    .price-from {
      display: block;
      font-size: 0.725rem;
      color: var(--color-muted);
      text-transform: uppercase;
      font-weight: 600;
    }
    .price-amount {
      display: flex;
      align-items: baseline;
    }
    .currency {
      font-size: 1rem;
      font-weight: 700;
      color: var(--color-primary);
    }
    .number {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--color-primary);
      letter-spacing: -0.02em;
    }
    .unit {
      font-size: 0.75rem;
      color: var(--color-muted);
      margin-left: 0.25rem;
    }

    .pkg-btn-col {
      display: flex;
      gap: 0.5rem;
    }

    /* 7. EXPERIENCE THEME TILES */
    .theme-tiles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
      gap: 1.5rem;
    }

    .theme-tile {
      position: relative;
      height: 320px;
      border-radius: var(--radius-lg);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 1.75rem;
      color: #FFFFFF;
      box-shadow: var(--shadow-sm);
      transition: all var(--transition-slow);
    }
    .theme-tile:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-luxury);
    }

    .theme-tile-bg {
      position: absolute;
      inset: 0;
      background-size: cover;
      background-position: center;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .theme-tile:hover .theme-tile-bg {
      transform: scale(1.08);
    }

    .theme-tile-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.1) 0%, rgba(15, 23, 42, 0.88) 85%);
    }

    .theme-tile-body {
      position: relative;
      z-index: 2;
    }
    .theme-chip {
      display: inline-block;
      background: var(--color-primary);
      color: #FFFFFF;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      padding: 0.2rem 0.55rem;
      border-radius: var(--radius-full);
      margin-bottom: 0.5rem;
    }
    .theme-tile-body h3 {
      font-family: var(--font-sans);
      font-size: 1.35rem;
      color: #FFFFFF;
      margin-bottom: 0.35rem;
    }
    .theme-tile-body p {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.8);
      line-height: 1.45;
      margin-bottom: 0.75rem;
    }
    .theme-link-arrow {
      font-size: 0.85rem;
      font-weight: 700;
      color: #FDBA74;
    }

    /* 7.5 INTERACTIVE GUJARAT CULTURAL WONDERS MOTION LAB */
    .motion-lab-section {
      background: #0F172A;
      color: #FFFFFF;
      padding: 5rem 0;
      position: relative;
      overflow: hidden;
    }
    .motion-lab-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 20% 30%, rgba(212, 175, 55, 0.1) 0%, transparent 60%);
      pointer-events: none;
    }

    .lab-tabs-nav {
      display: flex;
      justify-content: center;
      gap: 0.75rem;
      flex-wrap: wrap;
      margin-bottom: 2.5rem;
    }
    .lab-tab-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.65rem 1.25rem;
      border-radius: var(--radius-full);
      background: rgba(255, 255, 255, 0.08);
      border: 1.5px solid rgba(255, 255, 255, 0.15);
      color: #FFFFFF;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .lab-tab-btn:hover {
      background: rgba(255, 255, 255, 0.18);
      border-color: rgba(255, 255, 255, 0.35);
      transform: translateY(-2px);
    }
    .lab-tab-btn.active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: #FFFFFF;
      box-shadow: 0 4px 16px rgba(232, 89, 12, 0.4);
    }
    .lab-tab-icon {
      font-size: 1.15rem;
    }

    .lab-content-stage {
      max-width: 1050px;
      margin: 0 auto;
    }

    /* LAB TAB 1: KITE ARENA */
    .kite-arena-box {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 2.5rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-xl);
      padding: 2rem;
      backdrop-filter: blur(12px);
      align-items: center;
    }
    .kite-flight-sky {
      height: 380px;
      position: relative;
      background: linear-gradient(180deg, #0284C7 0%, #38BDF8 60%, #BAE6FD 100%);
      border-radius: var(--radius-lg);
      overflow: hidden;
      cursor: crosshair;
      box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.25);
    }
    .sky-cloud {
      position: absolute;
      background: rgba(255, 255, 255, 0.8);
      border-radius: 50px;
      filter: blur(3px);
      pointer-events: none;
    }
    .kite-simulator-patang {
      position: absolute;
      transition: left 0.3s ease-out, top 0.3s ease-out, transform 0.3s ease-out;
      pointer-events: none;
      filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.3));
    }
    .kite-string-line {
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 1.5px;
      background: rgba(255, 255, 255, 0.7);
      transform-origin: bottom center;
      pointer-events: none;
    }
    .kite-ctrl-actions {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 1.25rem;
    }
    .ctrl-btn-group {
      display: flex;
      gap: 0.6rem;
      flex-wrap: wrap;
    }

    /* LAB TAB 2: LIPPAN ART WALL */
    .lippan-stage-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 2.5rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-xl);
      padding: 2rem;
      align-items: center;
    }
    .lippan-clay-wall {
      position: relative;
      height: 380px;
      background: radial-gradient(circle at center, #78350F 0%, #451A03 100%);
      border: 8px solid #92400E;
      border-radius: var(--radius-lg);
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 12px;
      padding: 20px;
      box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.6);
      overflow: hidden;
    }
    .clay-relief-pattern {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(#B45309 1.5px, transparent 1.5px);
      background-size: 16px 16px;
      opacity: 0.25;
      pointer-events: none;
    }
    .lippan-mirror-cell {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      z-index: 2;
    }
    .mirror-piece {
      width: 38px;
      height: 38px;
      background: linear-gradient(135deg, #E2E8F0 0%, #FFFFFF 50%, #94A3B8 100%);
      border: 1.5px solid #F1F5F9;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .mirror-piece.diamond {
      transform: rotate(45deg);
    }
    .mirror-piece.round {
      border-radius: 50%;
    }
    .mirror-piece.active-glint, .mirror-piece:hover {
      filter: brightness(2) drop-shadow(0 0 16px #FFFFFF) drop-shadow(0 0 24px #F59E0B);
      transform: scale(1.3) rotate(45deg);
    }
    .mirror-piece.round.active-glint, .mirror-piece.round:hover {
      transform: scale(1.3);
    }
    .lippan-info-col {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    /* LAB TAB 3: MODHERA SUN TEMPLE EQUINOX */
    .modhera-stage-wrap {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-xl);
      padding: 2.5rem 2rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .modhera-visual-canvas {
      position: relative;
      height: 280px;
      background: linear-gradient(180deg, #0F172A 0%, #1E293B 70%, #292524 100%);
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .equinox-sun-orb {
      position: absolute;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: radial-gradient(circle, #FDE047 30%, #F59E0B 70%, #E8590C 100%);
      box-shadow: 0 0 35px #F59E0B, 0 0 70px #E8590C;
      transform: translate(-50%, -50%);
      transition: left 0.15s ease-out, top 0.15s ease-out;
    }
    .equinox-light-ray {
      position: absolute;
      top: 0;
      left: 50%;
      bottom: 0;
      transform: translateX(-50%);
      background: linear-gradient(180deg, rgba(253, 224, 71, 0.9) 0%, rgba(245, 158, 11, 0.6) 60%, rgba(232, 89, 12, 0.95) 100%);
      filter: blur(2px) drop-shadow(0 0 20px #F59E0B);
      transition: all 0.3s ease;
      pointer-events: none;
    }
    .temple-pillars-svg {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 160px;
      pointer-events: none;
      z-index: 5;
    }
    .equinox-aligned-burst {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 85%, rgba(245, 158, 11, 0.45) 0%, transparent 65%);
      animation: sunbeamPulse 0.8s ease-in-out infinite alternate;
      pointer-events: none;
    }
    @keyframes sunbeamPulse {
      0% { opacity: 0.5; }
      100% { opacity: 1; }
    }
    .equinox-slider-row {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .solar-range-input {
      width: 100%;
      max-width: 500px;
      accent-color: #E8590C;
      height: 8px;
      cursor: pointer;
    }

    /* LAB TAB 4: GIR ASIATIC LION ACOUSTIC ROAR */
    .lion-stage-grid {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 2.5rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-xl);
      padding: 2rem;
      align-items: center;
    }
    .lion-emblem-wrap {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 320px;
    }
    .lion-svg-graphic {
      position: relative;
      z-index: 5;
      transition: transform 0.4s ease;
      filter: drop-shadow(0 8px 24px rgba(212, 175, 55, 0.35));
    }
    .lion-svg-graphic.roaring {
      animation: roarShake 0.4s ease-in-out infinite alternate;
      filter: drop-shadow(0 12px 36px rgba(232, 89, 12, 0.7));
    }
    @keyframes roarShake {
      0% { transform: scale(1.08) rotate(-2deg); }
      100% { transform: scale(1.12) rotate(2deg); }
    }
    .lion-acoustic-wave {
      position: absolute;
      width: 220px;
      height: 220px;
      border-radius: 50%;
      border: 3px solid #D4AF37;
      animation: acousticWavePulse 2s cubic-bezier(0.1, 0.8, 0.3, 1) infinite;
      pointer-events: none;
    }
    .lion-acoustic-wave:nth-child(2) {
      animation-delay: 0.5s;
      border-color: #E8590C;
    }
    .lion-acoustic-wave:nth-child(3) {
      animation-delay: 1s;
      border-color: #F59E0B;
    }
    @keyframes acousticWavePulse {
      0% { transform: scale(1); opacity: 0.9; }
      100% { transform: scale(2.8); opacity: 0; }
    }
    .lion-info-col {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    @media (max-width: 992px) {
      .safari-layout-grid { grid-template-columns: minmax(0, 1fr); }
      .safari-map-card, .safari-dashboard-card { width: 100%; max-width: 100%; }
      .kite-arena-box, .lippan-stage-grid, .lion-stage-grid { grid-template-columns: 1fr; }
    }

    /* 8. CUISINE SHOWCASE */
    .cuisine-container {
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      gap: 3.5rem;
      align-items: center;
    }

    .cuisine-card-frame {
      position: relative;
      border-radius: var(--radius-xl);
      overflow: hidden;
      box-shadow: var(--shadow-luxury);
    }
    .cuisine-card-frame img {
      width: 100%;
      height: 440px;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
    .cuisine-card-frame:hover img {
      transform: scale(1.04);
    }

    .cuisine-photo-badge {
      position: absolute;
      bottom: 1.5rem;
      left: 1.5rem;
      right: 1.5rem;
      background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(8px);
      padding: 1rem 1.25rem;
      border-radius: var(--radius-md);
      color: #FFFFFF;
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    .cuisine-photo-badge span {
      display: block;
      font-size: 0.75rem;
      color: #FDBA74;
      text-transform: uppercase;
      font-weight: 700;
    }
    .cuisine-photo-badge strong {
      font-size: 1.15rem;
    }

    .dishes-pill-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin: 1.5rem 0 2rem;
    }
    .dish-pill {
      background: var(--color-bg-surface);
      border: 1px solid var(--color-border);
      padding: 0.45rem 0.95rem;
      border-radius: var(--radius-full);
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-slate);
      transition: all var(--transition-fast);
    }
    .dish-pill:hover {
      background: var(--color-primary-light);
      border-color: var(--color-primary);
      color: var(--color-primary-hover);
    }

    /* 9. TRUST POINTS */
    .trust-features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.75rem;
    }
    .trust-card {
      background: #FFFFFF;
      padding: 2rem 1.5rem;
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-border);
      text-align: center;
      transition: all var(--transition-normal);
    }
    .trust-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
      border-color: var(--color-primary-border);
    }
    .trust-icon-wrap {
      font-size: 2.25rem;
      margin-bottom: 1rem;
    }
    .trust-card h4 {
      font-family: var(--font-sans);
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--color-dark);
      margin-bottom: 0.5rem;
    }
    .trust-card p {
      font-size: 0.875rem;
      color: var(--color-slate-light);
      line-height: 1.55;
    }

    /* SKELETON LOADERS */
    .skeleton-card {
      height: 340px;
      border-radius: var(--radius-lg);
      background: linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%);
      background-size: 200% 100%;
      animation: skeletonPulse 1.5s infinite;
    }
    @keyframes skeletonPulse {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    /* RESPONSIVE DESIGN */
    @media (max-width: 1024px) {
      .hero-main-title { font-size: 2.75rem; }
      .search-form { grid-template-columns: 1fr 1fr; }
      .search-field { border-right: none; }
      .stats-counter-grid { grid-template-columns: 1fr 1fr; }
      .stat-box:nth-child(2) { border-right: none; }
      .cuisine-container { grid-template-columns: 1fr; }
      .slide-nav-btn { display: none; }
    }

    @media (max-width: 640px) {
      .hero-main-title { font-size: 2.15rem; }
      .search-form { grid-template-columns: 1fr; }
      .stats-counter-grid { grid-template-columns: 1fr; }
      .stat-box { border-right: none; border-bottom: 1px solid var(--color-border); padding-bottom: 1rem; }
      .stat-box:last-child { border-bottom: none; }
      .slider-tabs-bar { display: none; }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {
  private router = inject(Router);
  private destinationService = inject(DestinationService);

  @ViewChild('celestialCanvas') celestialCanvasRef?: ElementRef<HTMLCanvasElement>;
  private canvasAnimFrameId?: number;

  Math = Math;

  searchKeyword: string = '';
  searchCategory: string = 'All';
  searchDuration: string = '';

  categories = signal<Category[]>([]);

  onCatImgErr(event: Event): void {
    const el = event.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    }
  }

  getCategoryImage(cat: Category): string {
    return cat.heroImage || getCategoryHeroImage(cat.slug || cat.name);
  }

  // GUJARAT ROYAL EXPEDITION HIGHWAY SAFARI STATE
  circuitCategories: CircuitCategory[] = CIRCUIT_CATEGORIES;
  allSafariWaypoints: SafariWaypoint[] = ALL_SAFARI_WAYPOINTS;
  selectedCircuitCategory = signal<string>('all');
  searchCircuitQuery = signal<string>('');

  activeCircuitWaypoints = computed(() => {
    const cat = this.selectedCircuitCategory();
    const query = this.searchCircuitQuery().toLowerCase().trim();

    let list = this.allSafariWaypoints;
    if (cat !== 'all') {
      list = list.filter(w => w.categorySlug === cat);
    }
    if (query) {
      list = list.filter(w => 
        w.name.toLowerCase().includes(query) ||
        w.district.toLowerCase().includes(query) ||
        w.category.toLowerCase().includes(query)
      );
    }
    return list.length > 0 ? list : this.allSafariWaypoints;
  });

  activeCircuitTitle = computed(() => {
    const catSlug = this.selectedCircuitCategory();
    if (catSlug === 'all') return 'The Grand Gujarat Royal Highway Circuit';
    const found = this.circuitCategories.find(c => c.slug === catSlug);
    return found ? `${found.name} Circuit` : 'Gujarat Highway Circuit';
  });

  currentWaypointIndex = signal<number>(0);
  activeWaypoint = computed(() => {
    const list = this.activeCircuitWaypoints();
    const idx = this.currentWaypointIndex();
    return list[idx] || list[0] || this.allSafariWaypoints[0];
  });

  currentRouteSvgPath = computed(() => {
    return buildRouteSvgPath(this.activeCircuitWaypoints());
  });

  safariJeepCoords = signal<{ x: number; y: number; angle: number }>({
    x: ALL_SAFARI_WAYPOINTS[0].svgX,
    y: ALL_SAFARI_WAYPOINTS[0].svgY,
    angle: ALL_SAFARI_WAYPOINTS[0].angle
  });
  isSafariDriving = signal<boolean>(false);
  safariOdometer = signal<number>(0);
  isAutoTourPlaying = signal<boolean>(false);
  private autoTourTimer: any;
  private odometerInterval: any;

  // HERO SLIDER STATE
  currentSlideIndex = signal<number>(0);
  private slideInterval: any;

  heroSlides: HeroSlide[] = [
    {
      title: 'Endless Horizons of White Salt & Moonlight',
      subtitle: 'Witness the ethereal Great Rann under full moon nights, live Kutchi folk melodies, luxury desert glamping, and colorful camel caravans.',
      tagline: 'Great Rann of Kutch',
      badge: 'Rann Utsav Season Active',
      imageUrl: getDestinationImage('kutch-desert-wildlife-sanctuary'),
      link: '/destinations/kutch-desert-wildlife-sanctuary',
      actionText: 'Explore Kutch Wonders'
    },
    {
      title: 'Colossus Rising Above the Sacred Narmada',
      subtitle: 'Stand in awe before the world\'s tallest 182-meter monument, high-speed observation decks at 153 meters, and valley sound-and-light laser shows.',
      tagline: 'Statue of Unity, Kevadia',
      badge: 'World\'s Tallest Monument',
      imageUrl: getDestinationImage('statue-of-unity'),
      link: '/destinations/statue-of-unity',
      actionText: 'Discover Statue of Unity'
    },
    {
      title: 'Sole Kingdom of the Pure Asiatic Lion',
      subtitle: 'Embark on open 4x4 Gypsy jungle safaris through dry teak forests to witness majestic Asiatic lion prides in their only remaining global sanctuary.',
      tagline: 'Gir National Park',
      badge: 'Exclusive Lion Sanctuary',
      imageUrl: getDestinationImage('gir-national-park'),
      link: '/destinations/gir-national-park',
      actionText: 'Book Gir Safari Tour'
    },
    {
      title: 'Eternal Ocean Shrine of Lord Shiva',
      subtitle: 'Experience the divine Adi Jyotirlinga perched on the edge of the Arabian Sea, where millennia of history merge with crashing coastal waves.',
      tagline: 'Somnath Jyotirlinga Shrine',
      badge: 'First of the 12 Jyotirlingas',
      imageUrl: getDestinationImage('somnath-temple'),
      link: '/destinations/somnath-temple',
      actionText: 'Explore Sacred Pilgrimage'
    }
  ];

  ngOnInit(): void {
    // Auto-advance hero slides every 5.5s
    this.startSlideTimer();

    // Fetch the 9 official Gujarat tourism categories dynamically
    this.destinationService.getOfficialCategories().subscribe({
      next: (res) => {
        if (res.success && res.categories) {
          this.categories.set(res.categories);
        }
      }
    });
  }

  ngAfterViewInit(): void {
    this.initCelestialCanvas();
  }

  ngOnDestroy(): void {
    this.stopSlideTimer();
    if (this.canvasAnimFrameId) {
      cancelAnimationFrame(this.canvasAnimFrameId);
    }
    if (this.autoTourTimer) {
      clearInterval(this.autoTourTimer);
    }
    if (this.odometerInterval) {
      clearInterval(this.odometerInterval);
    }
  }

  private startSlideTimer(): void {
    this.stopSlideTimer();
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5500);
  }

  private stopSlideTimer(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
      this.slideInterval = null;
    }
  }

  nextSlide(): void {
    this.currentSlideIndex.update(i => (i + 1) % this.heroSlides.length);
    this.startSlideTimer();
  }

  prevSlide(): void {
    this.currentSlideIndex.update(i => (i - 1 + this.heroSlides.length) % this.heroSlides.length);
    this.startSlideTimer();
  }

  setSlide(index: number): void {
    this.currentSlideIndex.set(index);
    this.startSlideTimer();
  }

  onSearchSubmit(): void {
    const queryParams: any = {};
    if (this.searchKeyword) queryParams.search = this.searchKeyword;
    if (this.searchCategory && this.searchCategory !== 'All') queryParams.category = this.searchCategory;
    if (this.searchDuration) queryParams.duration = this.searchDuration;

    this.router.navigate(['/packages'], { queryParams });
  }

  private initCelestialCanvas(): void {
    const canvas = this.celestialCanvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 650;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    interface StarParticle {
      x: number;
      y: number;
      size: number;
      alpha: number;
      speed: number;
      color: string;
    }

    const particles: StarParticle[] = [];
    const colors = ['#FFFFFF', '#FAF9F6', '#D4AF37', '#BAE6FD'];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.8,
        alpha: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.35 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y -= p.speed;
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = p.color;
        ctx.fill();
      }
      this.canvasAnimFrameId = requestAnimationFrame(render);
    };
    this.canvasAnimFrameId = requestAnimationFrame(render);
  }

  selectCircuitCategory(categorySlug: string): void {
    this.selectedCircuitCategory.set(categorySlug);
    this.currentWaypointIndex.set(0);
    const firstWp = this.activeCircuitWaypoints()[0];
    if (firstWp) {
      this.safariJeepCoords.set({
        x: firstWp.svgX,
        y: firstWp.svgY,
        angle: firstWp.angle
      });
      this.safariOdometer.set(firstWp.distKm);
    }
  }

  onCircuitSearchChange(val: string): void {
    this.searchCircuitQuery.set(val || '');
    this.currentWaypointIndex.set(0);
    const firstWp = this.activeCircuitWaypoints()[0];
    if (firstWp) {
      this.safariJeepCoords.set({
        x: firstWp.svgX,
        y: firstWp.svgY,
        angle: firstWp.angle
      });
      this.safariOdometer.set(firstWp.distKm);
    }
  }

  selectWaypoint(idx: number): void {
    const waypoints = this.activeCircuitWaypoints();
    if (idx < 0 || idx >= waypoints.length) return;
    if (this.currentWaypointIndex() === idx) return;

    const targetWp = waypoints[idx];
    this.currentWaypointIndex.set(idx);
    this.isSafariDriving.set(true);

    // Smoothly animate odometer
    const startDist = this.safariOdometer();
    const endDist = targetWp.distKm;
    const steps = 25;
    let stepCount = 0;
    if (this.odometerInterval) clearInterval(this.odometerInterval);
    this.odometerInterval = setInterval(() => {
      stepCount++;
      const current = Math.round(startDist + ((endDist - startDist) * (stepCount / steps)));
      this.safariOdometer.set(current);
      if (stepCount >= steps) {
        clearInterval(this.odometerInterval);
        this.safariOdometer.set(endDist);
      }
    }, 40);

    // Move Jeep with smooth coordinate and orientation update
    this.safariJeepCoords.set({
      x: targetWp.svgX,
      y: targetWp.svgY,
      angle: targetWp.angle
    });

    setTimeout(() => {
      this.isSafariDriving.set(false);
    }, 1200);
  }

  advanceToNextWaypoint(): void {
    const waypoints = this.activeCircuitWaypoints();
    if (!waypoints.length) return;
    const nextIdx = (this.currentWaypointIndex() + 1) % waypoints.length;
    this.selectWaypoint(nextIdx);
  }

  toggleAutoTour(): void {
    if (this.isAutoTourPlaying()) {
      this.isAutoTourPlaying.set(false);
      if (this.autoTourTimer) {
        clearInterval(this.autoTourTimer);
        this.autoTourTimer = null;
      }
    } else {
      this.isAutoTourPlaying.set(true);
      this.advanceToNextWaypoint();
      this.autoTourTimer = setInterval(() => {
        this.advanceToNextWaypoint();
      }, 3600);
    }
  }

  getOdometerDigit(place: number): string {
    const str = this.safariOdometer().toString().padStart(4, '0');
    return str[3 - place] || '0';
  }
}
