import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PackageService } from '../../core/services/package.service';
import { TourPackage } from '../../core/models/package.model';
import {
  getDestinationImage,
  getCategoryHeroImage,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER
} from '../../core/constants/destination-images';

interface SeasonalTrip {
  title: string;
  duration: string;
  tag: string;
  image: string;
  desc: string;
  suggestedTheme: string;
  suggestedDays: number;
}

interface MonthData {
  name: string;
  short: string;
  tag: string;
  isCurrent: boolean;
  weather: string;
  seasonName: string;
  advice: string;
  trips: SeasonalTrip[];
}

@Component({
  selector: 'app-plan-trip',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <section class="plan-hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content text-center">
        <span class="editorial-subtitle text-gold">Official Trip Architect</span>
        <h1 class="page-title">Design Your Ideal Gujarat Odyssey</h1>
        <p class="page-lead">
          Select your travel window, preferred categories, and group size to discover curated verified itineraries.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <!-- Interactive Planner Form -->
        <div class="planner-box">
          <div class="planner-step">
            <div class="step-header-row">
              <div>
                <span class="step-num">1</span>
                <h4>Preferred Travel Month</h4>
                <p class="step-subtext">Automatically synchronized with the current month. Click any month to see seasonal trips.</p>
              </div>
              <div class="current-indicator" *ngIf="isViewingCurrentMonth()">
                <span class="pulse-dot"></span>
                <span>Showing trips for current ongoing month ({{ currentMonthName }})</span>
              </div>
            </div>

            <!-- 12-Month Selector -->
            <div class="months-grid">
              <button 
                *ngFor="let m of months; let i = index" 
                type="button" 
                class="month-btn" 
                [class.active]="selectedMonth === m.name"
                [class.is-current]="m.isCurrent"
                (click)="onMonthSelect(m.name)"
              >
                <span class="now-badge" *ngIf="m.isCurrent">Current</span>
                <strong>{{ m.name }}</strong>
                <small>{{ m.tag }}</small>
              </button>
            </div>

            <!-- Dynamic Seasonal Suggestions according to Active Month -->
            <div class="seasonal-showcase" *ngIf="currentMonthData">
              <div class="seasonal-banner">
                <div class="banner-info">
                  <div class="season-badge-row">
                    <span class="badge badge-gold">{{ currentMonthData.seasonName }}</span>
                    <span class="weather-pill">🌡️ {{ currentMonthData.weather }}</span>
                    <span class="now-pill" *ngIf="currentMonthData.isCurrent">⚡ Active Season Now</span>
                  </div>
                  <h3>Curated Travel Recommendations for {{ currentMonthData.name }}</h3>
                  <p class="season-advice">{{ currentMonthData.advice }}</p>
                </div>
              </div>

              <!-- Suggested Trips Grid for Selected Month -->
              <div class="seasonal-trips-grid">
                <div *ngFor="let trip of currentMonthData.trips" class="seasonal-trip-card">
                  <div class="trip-img-wrap">
                    <img [src]="trip.image" [alt]="trip.title" (error)="onTripImgErr($event)" loading="lazy" />
                    <span class="trip-tag">{{ trip.tag }}</span>
                    <span class="trip-dur">{{ trip.duration }}</span>
                  </div>
                  <div class="trip-body">
                    <h4>{{ trip.title }}</h4>
                    <p>{{ trip.desc }}</p>
                    <div class="trip-action-bar">
                      <button type="button" (click)="applySuggestedTrip(trip)" class="btn btn-outline btn-sm">
                        Plan This Trip →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="planner-step">
            <span class="step-num">2</span>
            <h4>Desired Duration</h4>
            <div class="duration-options">
              <label class="dur-radio" [class.selected]="selectedDays === 3">
                <input type="radio" name="days" [value]="3" [(ngModel)]="selectedDays" (change)="findMatchingPackages()" />
                <strong>1 - 3 Days</strong>
                <span>Weekend & Quick Escapes</span>
              </label>
              <label class="dur-radio" [class.selected]="selectedDays === 5">
                <input type="radio" name="days" [value]="5" [(ngModel)]="selectedDays" (change)="findMatchingPackages()" />
                <strong>4 - 6 Days</strong>
                <span>Classic Circuit Trails</span>
              </label>
              <label class="dur-radio" [class.selected]="selectedDays === 7">
                <input type="radio" name="days" [value]="7" [(ngModel)]="selectedDays" (change)="findMatchingPackages()" />
                <strong>7+ Days</strong>
                <span>Grand Gujarat Expedition</span>
              </label>
            </div>
          </div>

          <div class="planner-step">
            <span class="step-num">3</span>
            <h4>Primary Travel Category</h4>
            <div class="theme-chips">
              <button 
                *ngFor="let t of themes" 
                type="button" 
                class="theme-chip" 
                [class.active]="selectedTheme === t"
                (click)="onThemeClick(t)"
              >
                {{ t }}
              </button>
            </div>
          </div>

          <div class="planner-action text-center">
            <button (click)="findMatchingPackages()" class="btn btn-primary btn-lg">
              Discover Matching Itineraries ({{ matchingPackages().length }})
            </button>
          </div>
        </div>

        <!-- Matching Packages Showcase -->
        <div id="matching-results-anchor" class="matching-results" *ngIf="matchingPackages().length > 0">
          <div class="section-header text-center">
            <span class="editorial-subtitle">Tailored for {{ selectedMonth }}</span>
            <h2 class="editorial-title">Matching Official Itineraries</h2>
            <p class="results-sub">Showing {{ matchingPackages().length }} tours matching {{ selectedMonth }} • {{ selectedTheme }} theme</p>
          </div>

          <div class="packages-grid">
            <div *ngFor="let pkg of matchingPackages()" class="luxury-card match-card">
              <div class="card-img-wrap">
                <img [src]="getPlanPkgImg(pkg)" [alt]="pkg.name" (error)="onTripImgErr($event)" loading="lazy" />
                <span class="duration-badge">{{ pkg.durationText }}</span>
              </div>
              <div class="card-body">
                <span class="badge badge-gold">{{ pkg.category }}</span>
                <h3 class="pkg-title">{{ pkg.name }}</h3>
                <p class="pkg-desc">{{ pkg.description | slice:0:110 }}...</p>
                <div class="pkg-price-footer">
                  <div class="price-box">
                    <span class="price-label">Starting From</span>
                    <span class="price-val">₹{{ pkg.price.toLocaleString('en-IN') }}</span>
                  </div>
                  <a [routerLink]="['/packages', pkg.slug]" class="btn btn-primary btn-sm">Explore Tour</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .plan-hero {
      position: relative;
      padding: 5rem 0 4rem;
      background: url('/assets/destinations/kutch-desert-wildlife-sanctuary.jpg') center/cover no-repeat;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(7, 11, 25, 0.75) 0%, rgba(7, 11, 25, 0.9) 100%);
    }
    .hero-content { position: relative; z-index: 2; }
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

    .planner-box {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2.5rem;
      box-shadow: var(--shadow-luxury);
      border: 1px solid var(--color-gray-200);
      margin-top: -2.5rem;
      position: relative;
      z-index: 10;
    }
    .planner-step {
      margin-bottom: 2rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid var(--color-gray-100);
    }
    .step-header-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .step-subtext {
      color: var(--color-gray-500);
      font-size: 0.85rem;
      margin-top: 0.25rem;
      margin-left: 2rem;
    }
    .step-num {
      display: inline-block;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--color-navy);
      color: var(--color-gold);
      font-size: 0.75rem;
      font-weight: 800;
      text-align: center;
      line-height: 24px;
      margin-right: 0.5rem;
    }
    .planner-step h4 {
      display: inline;
      font-size: 1.25rem;
      color: var(--color-navy);
    }

    .current-indicator {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-full);
      font-size: 0.8rem;
      font-weight: 600;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      background: #10B981;
      border-radius: 50%;
      box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.4);
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }

    .months-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(135px, 1fr));
      gap: 0.75rem;
      margin-top: 1rem;
    }
    .month-btn {
      position: relative;
      padding: 0.85rem 0.5rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-200);
      background: var(--color-gray-50);
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .month-btn:hover {
      border-color: var(--color-gold);
      background: #FDFBF7;
    }
    .month-btn.is-current {
      border-color: #10B981;
    }
    .month-btn.active {
      border-color: var(--color-navy);
      background: var(--color-navy);
      color: var(--color-white);
      box-shadow: var(--shadow-sm);
    }
    .month-btn strong { font-size: 0.95rem; }
    .month-btn small { font-size: 0.72rem; color: var(--color-gray-500); margin-top: 3px; }
    .month-btn.active small { color: var(--color-gold); }
    .now-badge {
      position: absolute;
      top: -8px;
      right: 6px;
      background: #10B981;
      color: white;
      font-size: 0.65rem;
      font-weight: 800;
      padding: 0.1rem 0.4rem;
      border-radius: var(--radius-full);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    /* Seasonal Showcase Box */
    .seasonal-showcase {
      margin-top: 1.5rem;
      background: #F8FAFC;
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-gray-200);
      padding: 1.75rem;
    }
    .seasonal-banner {
      margin-bottom: 1.5rem;
    }
    .season-badge-row {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      margin-bottom: 0.6rem;
    }
    .weather-pill {
      background: var(--color-white);
      border: 1px solid var(--color-gray-300);
      padding: 0.2rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--color-navy);
    }
    .now-pill {
      background: #FEF3C7;
      color: #92400E;
      border: 1px solid #FDE68A;
      padding: 0.2rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
    }
    .seasonal-banner h3 {
      font-size: 1.35rem;
      color: var(--color-navy);
      margin-bottom: 0.4rem;
    }
    .season-advice {
      font-size: 0.92rem;
      color: var(--color-gray-700);
      line-height: 1.6;
    }

    .seasonal-trips-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.25rem;
    }
    .seasonal-trip-card {
      background: var(--color-white);
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--color-gray-200);
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-sm);
      transition: all var(--transition-fast);
    }
    .seasonal-trip-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
      border-color: var(--color-gold);
    }
    .trip-img-wrap {
      position: relative;
      height: 160px;
    }
    .trip-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .trip-tag {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(7, 11, 25, 0.85);
      color: var(--color-gold);
      padding: 0.2rem 0.6rem;
      border-radius: var(--radius-full);
      font-size: 0.7rem;
      font-weight: 700;
    }
    .trip-dur {
      position: absolute;
      bottom: 10px;
      right: 10px;
      background: var(--color-navy);
      color: var(--color-white);
      padding: 0.2rem 0.6rem;
      border-radius: var(--radius-full);
      font-size: 0.7rem;
      font-weight: 700;
    }
    .trip-body {
      padding: 1.15rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .trip-body h4 {
      font-size: 1.1rem;
      color: var(--color-navy);
      margin-bottom: 0.4rem;
    }
    .trip-body p {
      font-size: 0.83rem;
      color: var(--color-gray-600);
      line-height: 1.5;
      margin-bottom: 1rem;
      flex: 1;
    }
    .trip-action-bar {
      border-top: 1px solid var(--color-gray-100);
      padding-top: 0.75rem;
    }

    .duration-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    .dur-radio {
      border: 2px solid var(--color-gray-200);
      border-radius: var(--radius-md);
      padding: 1rem;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      background: var(--color-gray-50);
      transition: all var(--transition-fast);
    }
    .dur-radio input { display: none; }
    .dur-radio.selected {
      border-color: var(--color-navy);
      background: var(--color-white);
      box-shadow: var(--shadow-sm);
    }
    .dur-radio strong { font-size: 1rem; color: var(--color-navy); }
    .dur-radio span { font-size: 0.8rem; color: var(--color-gray-600); margin-top: 4px; }

    .theme-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-top: 1rem;
    }
    .theme-chip {
      padding: 0.5rem 1.25rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--color-gray-300);
      background: var(--color-gray-50);
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--color-gray-700);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .theme-chip.active {
      background: var(--color-navy);
      color: var(--color-gold);
      border-color: var(--color-navy);
    }

    .matching-results {
      margin-top: 4rem;
    }
    .results-sub {
      color: var(--color-gray-600);
      font-size: 0.95rem;
      margin-top: 0.35rem;
    }
    .packages-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }
    .match-card { display: flex; flex-direction: column; }
    .card-img-wrap { position: relative; height: 200px; }
    .card-img-wrap img { width: 100%; height: 100%; object-fit: cover; }
    .duration-badge {
      position: absolute; bottom: 12px; left: 12px;
      background: var(--color-navy); color: var(--color-white);
      padding: 0.25rem 0.75rem; border-radius: var(--radius-full); font-size: 0.75rem; font-weight: 700;
    }
    .card-body { padding: 1.25rem; display: flex; flex-direction: column; flex: 1; }
    .pkg-title { font-size: 1.25rem; margin: 0.5rem 0; }
    .pkg-desc { font-size: 0.85rem; color: var(--color-gray-600); line-height: 1.5; margin-bottom: 1rem; }
    .pkg-price-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-gray-200); padding-top: 1rem; margin-top: auto; }
    .price-val { font-size: 1.3rem; font-weight: 800; color: var(--color-navy); display: block; }

    @media (max-width: 768px) {
      .page-title { font-size: 2.25rem; }
      .planner-box { padding: 1.5rem; }
      .step-subtext { margin-left: 0; }
    }
  `]
})
export class PlanTripComponent implements OnInit {
  private packageService = inject(PackageService);

  allPackages = signal<TourPackage[]>([]);
  matchingPackages = signal<TourPackage[]>([]);

  selectedMonth: string = 'November';
  currentMonthName: string = 'November';
  selectedDays: number = 5;
  selectedTheme: string = 'All';

  months: MonthData[] = [
    {
      name: 'January',
      short: 'Jan',
      tag: 'Kite Festival',
      isCurrent: false,
      weather: '12°C - 26°C • Crisp & Sunny',
      seasonName: 'Peak Winter Celebration',
      advice: 'The coolest, most comfortable month of the year with blue skies, cool starry nights, and kite flying.',
      trips: [
        {
          title: 'Ahmedabad Uttarayan & Old Pol Heritage',
          duration: '3 Days',
          tag: 'International Kite Fest',
          image: getDestinationImage('historic-city-of-ahmedabad'),
          desc: 'Rooftop kite battles in UNESCO walled city, festive Undhiyu feasts, and Sabarmati evening riverside illuminations.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        },
        {
          title: 'White Rann Desert Stargazing & Tent City',
          duration: '4 Days',
          tag: 'Full Moon Glamping',
          image: getDestinationImage('kutch-desert-wildlife-sanctuary'),
          desc: 'Endless white salt plains glistening under winter moonlight with live Kutchi Sufi music and camel safaris.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 5
        },
        {
          title: 'Modhera Sun Temple Dance Festival Trail',
          duration: '3 Days',
          tag: 'Classical Arts',
          image: getDestinationImage('modhera-sun-temple'),
          desc: 'Witness world-renowned classical Indian dance against the 1,000-year-old carved sandstone stepwell backdrop.',
          suggestedTheme: 'UNESCO World Heritage',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'February',
      short: 'Feb',
      tag: 'Rann Utsav Peak',
      isCurrent: false,
      weather: '14°C - 29°C • Pleasant',
      seasonName: 'Crisp Desert & Wilderness',
      advice: 'Ideal weather for outdoor wildlife safaris, full-moon camping in Dhordo, and Junagadh historical hikes.',
      trips: [
        {
          title: 'Gir Forest Asiatic Lion Safari Circuit',
          duration: '4 Days',
          tag: 'Royal Predators',
          image: getDestinationImage('gir-national-park'),
          desc: 'Open-top 4x4 Jeep safaris through dense teak forests tracking the majestic wild Asiatic Lions in their sole habitat.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 5
        },
        {
          title: 'Rann Utsav Luxury Tent City Experience',
          duration: '3 Days',
          tag: 'Kutch Artisans',
          image: getDestinationImage('kutch-desert-wildlife-sanctuary'),
          desc: 'Artisan village tours in Nirona, Rogan art workshops, mirror embroidery, and twilight salt flats walking.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        },
        {
          title: 'Junagadh Uparkot & Sacred Girnar Hill',
          duration: '3 Days',
          tag: 'Ancient Forts',
          image: getDestinationImage('uparkot-fort'),
          desc: 'Explore 2,300-year-old Mauryan stone inscriptions, Buddhist caves, and ride the breathtaking Girnar Ropeway.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'March',
      short: 'Mar',
      tag: 'Wildlife & Spring',
      isCurrent: false,
      weather: '19°C - 34°C • Warm & Golden',
      seasonName: 'Spring Wildlife & Temple Trails',
      advice: 'Wildlife sightings peak as animals gather around watering holes. Mornings and evenings are exceptionally golden.',
      trips: [
        {
          title: 'Velavadar Blackbuck & Wildlife Expedition',
          duration: '3 Days',
          tag: 'Savannah Grasslands',
          image: getDestinationImage('velavadar-blackbuck-national-park'),
          desc: 'Leaping Indian Blackbucks, striped hyenas, and rare harrier birds across golden savannah plains.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 3
        },
        {
          title: 'Dwarka & Somnath Holy Coastal Pilgrimage',
          duration: '5 Days',
          tag: 'Sacred Jyotirlinga',
          image: getDestinationImage('dwarkadhish-temple'),
          desc: 'Spiritual seaside darshan at Lord Krishna’s Dwarkadhish Temple and evening ocean aarti at Somnath.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 5
        },
        {
          title: 'Rani ki Vav & Patan Heritage Silk Weaving',
          duration: '3 Days',
          tag: 'UNESCO Heritage',
          image: getDestinationImage('rani-ki-vav'),
          desc: 'Marvel at 500+ master sculptures in the Queen’s Stepwell and watch master Salvi weavers create double-ikat Patola.',
          suggestedTheme: 'UNESCO World Heritage',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'April',
      short: 'Apr',
      tag: 'Coastal Breeze',
      isCurrent: false,
      weather: '23°C - 38°C • Warm Coastal Breeze',
      seasonName: 'Coastal Retreats & Sea Escapes',
      advice: 'Escape afternoon inland heat with soothing sea breezes along Diu, Mandvi, and Dwarka shorelines.',
      trips: [
        {
          title: 'Mandvi Beach & Royal Vijay Vilas Palace',
          duration: '3 Days',
          tag: 'Arabian Sea Shore',
          image: getDestinationImage('mandvi-beach'),
          desc: 'Pristine private sands, historic red sandstone Rajput palaces, and traditional wooden shipbuilding yards.',
          suggestedTheme: 'Beaches',
          suggestedDays: 3
        },
        {
          title: 'Statue of Unity & Narmada Valley Views',
          duration: '3 Days',
          tag: 'World’s Tallest',
          image: getDestinationImage('statue-of-unity'),
          desc: 'Viewing gallery at 153 meters, evening laser projection show, jungle safari park, and evening river cruise.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        },
        {
          title: 'Somnath Beach Walk & Sound & Light Spectacle',
          duration: '2 Days',
          tag: 'Sacred Oceanfront',
          image: getDestinationImage('somnath-beach'),
          desc: 'Mesmerizing oceanfront sunsets, historic sound & light narration, and serene coastal walks.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'May',
      short: 'May',
      tag: 'Hill Station Mist',
      isCurrent: false,
      weather: '25°C - 39°C • Summer Retreat',
      seasonName: 'Saputara Hill Station Retreat',
      advice: 'Escape to Gujarat’s verdant hill station Saputara in the Sahyadri mountains for cool lake breezes and bamboo forests.',
      trips: [
        {
          title: 'Saputara Mountain & Boating Holiday',
          duration: '3 Days',
          tag: 'Cool Highlands',
          image: getDestinationImage('saputara-hill-station'),
          desc: 'Sunrise Point, cable car ropeway across the valley, rowboating on lake, and dense Dang tribal reserve forests.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 3
        },
        {
          title: 'Polo Forest Riverside Heritage Trail',
          duration: '3 Days',
          tag: 'Ancient Ruins',
          image: getDestinationImage('polo-forest'),
          desc: 'Centuries-old ruined Jain temples hidden inside the lush Aravali foothills beside clear streams.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        },
        {
          title: 'Gandhinagar Akshardham & Cultural Pavilions',
          duration: '2 Days',
          tag: 'Grand Architecture',
          image: getDestinationImage('akshardham-gandhinagar'),
          desc: 'Pink sandstone architecture, air-conditioned multimedia animatronics halls, and water laser fountain show.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'June',
      short: 'Jun',
      tag: 'First Showers',
      isCurrent: false,
      weather: '26°C - 36°C • Pre-Monsoon Breezes',
      seasonName: 'South Gujarat Pre-Monsoon',
      advice: 'The first monsoon showers transform South Gujarat into a verdant paradise with roaring rivers and fragrant earth.',
      trips: [
        {
          title: 'Dang Monsoon Forest & Tribal Culture',
          duration: '3 Days',
          tag: 'Emerald Hills',
          image: getDestinationImage('purna-wildlife-sanctuary'),
          desc: 'Visit blooming valleys, Gira waterfalls gaining strength, and authentic Warli tribal art workshops.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 3
        },
        {
          title: 'Champaner-Pavagadh UNESCO Hill Trek',
          duration: '2 Days',
          tag: 'Medieval Citadel',
          image: getDestinationImage('champaner-pavagadh'),
          desc: 'Climb through medieval gates, mosques, and Kalika Mata temple surrounded by mist-veiled rocky ridges.',
          suggestedTheme: 'UNESCO World Heritage',
          suggestedDays: 3
        },
        {
          title: 'Ahmedabad Sabarmati Sunset & Museum Circuit',
          duration: '3 Days',
          tag: 'Urban Heritage',
          image: getDestinationImage('calico-museum-of-textiles'),
          desc: 'Calico Museum of Textiles, Sabarmati Gandhi Ashram, and serene evening breezes on the Atal Bridge.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'July',
      short: 'Jul',
      tag: 'Lush Monsoon',
      isCurrent: false,
      weather: '24°C - 32°C • Rains & Mist',
      seasonName: 'Cascading Waterfalls & Green Valleys',
      advice: 'Gujarat at its most scenic! Perfect for monsoon road trips, misty photography, and waterfall trekking.',
      trips: [
        {
          title: 'Gira Waterfalls & Saputara Monsoon Odyssey',
          duration: '4 Days',
          tag: 'Roaring Waterfalls',
          image: getDestinationImage('gira-waterfalls-waghai'),
          desc: 'Spectacular 30-meter drop Gira waterfall fed by the Ambika river, surrounded by fog-draped tea gardens.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 5
        },
        {
          title: 'Polo Forest Green Sanctuary Trail',
          duration: '3 Days',
          tag: 'Monsoon Magic',
          image: getDestinationImage('polo-forest'),
          desc: 'Ancient stone archways draped in fresh moss, blooming mountain streams, and serene nature campsites.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        },
        {
          title: 'Statue of Unity & Zarwani Waterfall Eco-Camps',
          duration: '3 Days',
          tag: 'Narmada Valley',
          image: getDestinationImage('zarwani-waterfalls'),
          desc: 'Cascading Zarwani forest falls, Sardar Sarovar Dam overflowing in majestic style, and night laser show.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'August',
      short: 'Aug',
      tag: 'Janmashtami Bliss',
      isCurrent: false,
      weather: '24°C - 31°C • Balmy Monsoon',
      seasonName: 'Sacred Celebrations & Marine Walks',
      advice: 'Grand Janmashtami celebrations in Dwarka with devotional music, alongside serene marine sanctuary reef walking.',
      trips: [
        {
          title: 'Dwarkadhish Janmashtami Grand Celebration',
          duration: '4 Days',
          tag: 'Lord Krishna City',
          image: getDestinationImage('dwarkadhish-temple'),
          desc: 'Experience midnight Janmashtami festivities, gold crown aarti, Bet Dwarka ferry journey, and Nageshwar Jyotirlinga.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 5
        },
        {
          title: 'Marine National Park Coral Walk (Narara Reef)',
          duration: '3 Days',
          tag: 'Ocean Wilderness',
          image: getDestinationImage('marine-national-park-jamnagar'),
          desc: 'Walk during low tide across live coral reefs without diving to spot octopus, sea anemones, and pufferfish.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 3
        },
        {
          title: 'Girnar Hill Mist Trek & Amba Mata Mandir',
          duration: '3 Days',
          tag: 'Spiritual Summit',
          image: getDestinationImage('uparkot-fort'),
          desc: 'Ascend above rainclouds using modern ropeways or sacred granite steps with panoramic views of Saurashtra.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'September',
      short: 'Sep',
      tag: 'Navratri Garba',
      isCurrent: false,
      weather: '24°C - 33°C • Pleasant Autumn',
      seasonName: 'The World’s Longest Dance Festival',
      advice: 'The most electrifying month of the year. Nine nights of vibrant Garba, traditional chaniya cholis, and illuminated cities.',
      trips: [
        {
          title: 'Vadodara Royal Garba & Heritage Palaces',
          duration: '4 Days',
          tag: 'Cultural Capital',
          image: getDestinationImage('maharaja-fateh-singh-museum'),
          desc: 'Experience royal Lukshmi Villas Palace, dance the famous United Way Garba, and relish Surati Farsan.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 5
        },
        {
          title: 'Ahmedabad UNESCO Pol Night Garba Trails',
          duration: '3 Days',
          tag: 'UNESCO Walled City',
          image: getDestinationImage('historic-city-of-ahmedabad'),
          desc: 'Nighttime heritage walks, midnight street dining at Manek Chowk, and traditional Sheri Garba in historic chowks.',
          suggestedTheme: 'UNESCO World Heritage',
          suggestedDays: 3
        },
        {
          title: 'Ambaji Shaktipeeth Autumn Pilgrimage',
          duration: '3 Days',
          tag: 'Devotional Yatra',
          image: getDestinationImage('ambaji-temple'),
          desc: 'Join millions of pilgrims at the sacred Gabbar Hill and the revered gold-plated spire of Ambaji Temple.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'October',
      short: 'Oct',
      tag: 'Migratory Birds',
      isCurrent: false,
      weather: '21°C - 34°C • Golden Autumn',
      seasonName: 'Golden Skies & Bird Sanctuaries',
      advice: 'Flocks of migratory birds arrive at Nal Sarovar and Khijadiya. Monuments look magnificent under clear autumn skies.',
      trips: [
        {
          title: 'Nal Sarovar Bird Sanctuary Boating Safari',
          duration: '3 Days',
          tag: 'Pelicans & Flamingos',
          image: getDestinationImage('nal-sarovar-bird-sanctuary'),
          desc: 'Country boat rides at dawn across vast wetlands spotting rosy pelicans, storks, and flamingos from Siberia.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 3
        },
        {
          title: 'Modhera Sun Temple & Rani ki Vav Circuit',
          duration: '3 Days',
          tag: 'Solanki Masterpieces',
          image: getDestinationImage('modhera-sun-temple'),
          desc: 'Unmatched 11th-century carved stone artistry, geometric Surya Kund step-tanks, and historic Patan town.',
          suggestedTheme: 'UNESCO World Heritage',
          suggestedDays: 3
        },
        {
          title: 'Lothal Ancient Harappan Port Excavations',
          duration: '2 Days',
          tag: '4,500 BCE History',
          image: getDestinationImage('lothal-harappan-port'),
          desc: 'Walk along the world’s oldest known tidal dockyard, bead factories, and Bronze Age drainage networks.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 3
        }
      ]
    },
    {
      name: 'November',
      short: 'Nov',
      tag: 'Rann Utsav Opens',
      isCurrent: false,
      weather: '18°C - 31°C • Cool Breezes',
      seasonName: 'Rann Utsav Inauguration & Safaris',
      advice: 'The official peak travel season begins! Dhordo Tent City welcomes travelers to the glistening White Desert, and Gir safaris are at their best.',
      trips: [
        {
          title: 'White Rann of Kutch Tent City & Artisans',
          duration: '4 Days',
          tag: 'Rann Utsav Season',
          image: getDestinationImage('kutch-desert-wildlife-sanctuary'),
          desc: 'Witness opening week ceremonies, luxury desert glamping, Kala Dungar sunset vistas, and authentic Kutchi handicraft fairs.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 5
        },
        {
          title: 'Sasan Gir Jungle Trail & Devalia Safari',
          duration: '3 Days',
          tag: 'Asiatic Lion Safari',
          image: getDestinationImage('gir-national-park'),
          desc: 'Morning jeep safari through Gir National Park tracking Asiatic lions, leopards, spotted deer, and marsh crocodiles.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 3
        },
        {
          title: 'Somnath Jyotirlinga & Diu Portuguese Coast',
          duration: '4 Days',
          tag: 'Seaside Heritage',
          image: getDestinationImage('somnath-temple'),
          desc: 'Evening light show on Somnath temple walls, Naida Caves exploration, and cycling along quiet Diu fort bastions.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 5
        }
      ]
    },
    {
      name: 'December',
      short: 'Dec',
      tag: 'Peak Winter',
      isCurrent: false,
      weather: '11°C - 27°C • Refreshing Chill',
      seasonName: 'The Grand Winter Wonderland',
      advice: 'The finest travel weather of the year. Shimmering white salt desert under full moon, lions sunbathing in Gir, and pleasant sunshine.',
      trips: [
        {
          title: 'The Grand Gujarat Royal Winter Circuit',
          duration: '7 Days',
          tag: 'All-Gujarat Odyssey',
          image: getDestinationImage('statue-of-unity'),
          desc: 'Ahmedabad heritage, Rani ki Vav, White Rann of Kutch glamping, Gir lion safari, and oceanfront Somnath in one royal tour.',
          suggestedTheme: 'Heritage Sites',
          suggestedDays: 7
        },
        {
          title: 'Gir Lion Wilderness & Somnath Coastal Trail',
          duration: '4 Days',
          tag: 'Wildlife & Spirituality',
          image: getDestinationImage('gir-national-park'),
          desc: 'Morning wilderness tracking inside Gir followed by sunset beach walks and soulful temple aartis at Somnath.',
          suggestedTheme: 'Sanctuaries',
          suggestedDays: 5
        },
        {
          title: 'Dwarka & Bet Dwarka Holy Island Cruise',
          duration: '4 Days',
          tag: 'Krishna Realm',
          image: getDestinationImage('dwarkadhish-temple'),
          desc: 'Sail on Arabian sea ferries to Bet Dwarka island, visit Rukmini Devi temple, and relish crisp Kathiyawadi winter meals.',
          suggestedTheme: 'Religious Sites',
          suggestedDays: 5
        }
      ]
    }
  ];

  themes = [
    'All',
    'Heritage Sites',
    'Religious Sites',
    'Sanctuaries',
    'Beaches',
    'UNESCO World Heritage'
  ];

  get currentMonthData(): MonthData | undefined {
    return this.months.find(m => m.name === this.selectedMonth) || this.months[0];
  }

  isViewingCurrentMonth(): boolean {
    return this.selectedMonth === this.currentMonthName;
  }

  ngOnInit(): void {
    // Dynamically calculate and select the current real-world month
    const realMonthIndex = new Date().getMonth(); // 0 = Jan, 10 = Nov, etc.
    if (realMonthIndex >= 0 && realMonthIndex < this.months.length) {
      this.months[realMonthIndex].isCurrent = true;
      this.currentMonthName = this.months[realMonthIndex].name;
      this.selectedMonth = this.months[realMonthIndex].name;
    }

    this.packageService.getPackages({ limit: 20 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.allPackages.set(res.packages);
          this.findMatchingPackages();
        }
      }
    });
  }

  onMonthSelect(monthName: string): void {
    this.selectedMonth = monthName;
    this.findMatchingPackages();
  }

  applySuggestedTrip(trip: SeasonalTrip): void {
    this.selectedTheme = trip.suggestedTheme;
    this.selectedDays = trip.suggestedDays;
    this.findMatchingPackages();

    // Smooth scroll down to results
    const el = document.getElementById('matching-results-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onThemeClick(t: string): void {
    this.selectedTheme = t;
    this.findMatchingPackages();
  }

  findMatchingPackages(): void {
    let filtered = this.allPackages();

    if (this.selectedTheme !== 'All') {
      filtered = filtered.filter(p => p.category === this.selectedTheme);
    }

    if (this.selectedDays === 3) {
      filtered = filtered.filter(p => p.durationDays <= 3);
    } else if (this.selectedDays === 5) {
      filtered = filtered.filter(p => p.durationDays >= 4 && p.durationDays <= 6);
    } else if (this.selectedDays === 7) {
      filtered = filtered.filter(p => p.durationDays >= 7);
    }

    this.matchingPackages.set(filtered.length > 0 ? filtered : this.allPackages().slice(0, 3));
  }

  getPlanPkgImg(pkg: TourPackage): string {
    return pkg.images?.[0] || getCategoryHeroImage(pkg.category);
  }

  onTripImgErr(e: Event): void {
    const el = e.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = MISSING_DESTINATION_IMAGE_PLACEHOLDER;
    }
  }
}
