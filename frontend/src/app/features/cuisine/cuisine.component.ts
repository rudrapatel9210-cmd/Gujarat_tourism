import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Dish {
  id: string;
  name: string;
  gujaratiName: string;
  flavor: 'Kathiyawadi' | 'Traditional Gujarati' | 'Surati' | 'Kutchi' | 'Farsan & Snacks';
  region: string;
  spiceLevel: number; // 0 to 3
  spiceText: string;
  image: string;
  description: string;
  accompaniment: string;
  isVegetarian: boolean;
  featured?: boolean;
}

@Component({
  selector: 'app-cuisine',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- HERO HEADER -->
    <section class="cuisine-hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content text-center">
        <span class="editorial-subtitle text-gold">Gastronomy & Flavors</span>
        <h1 class="page-title">The Royal Flavors of Gujarat</h1>
        <p class="page-lead">
          Explore the rich culinary terroirs of Gujarat — from fiery Kathiyawadi garlic curries to delicate Surati Undhiyu, comforting Gujarati Dal, and artisanal farsan.
        </p>
      </div>
    </section>

    <!-- INTRO TO GUJARATI THALI -->
    <section class="section">
      <div class="container">
        <div class="thali-feature-grid">
          <div class="thali-text">
            <span class="editorial-subtitle">The Grand Tradition</span>
            <h2 class="editorial-title">The Quintessential Gujarati Thali</h2>
            <p>
              The Gujarati Thali is an extraordinary culinary tapestry crafted to balance all six Ayurvedic tastes (Rasas): sweet, salty, sour, pungent, bitter, and astringent. Served traditionally in shining katoris, a meal celebrates seasonal abundance with spiced shaak, sweet-and-sour Gujarati dal, kadhi, fresh rotlis brushed with pure desi ghee, and cooling chaas.
            </p>
            <div class="agrah-quote">
              <strong>The Art of "Agrah" (આગ્રહ):</strong>
              <p>In Gujarati culture, hospitality is sacred. Hosts warmly serve meals with "Agrah" — an affectionate insistence that you enjoy extra servings of sweets, rotlis, and ghee.</p>
            </div>
          </div>

          <div class="thali-image">
            <img 
              src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80" 
              alt="Grand Gujarati Thali" 
              class="thali-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE FLAVOR EXPLORER & SORTING SECTION -->
    <section class="section flavor-explorer-section">
      <div class="container">
        <div class="section-header text-center">
          <span class="editorial-subtitle">Interactive Culinary Map</span>
          <h2 class="editorial-title">Explore by Flavor Profiles & Terroirs</h2>
          <p class="editorial-desc">
            Filter by authentic regional flavor profile and sort by spice intensity to discover Gujarat’s signature culinary creations.
          </p>
        </div>

        <!-- Filter & Sort Control Bar -->
        <div class="flavor-controls-bar">
          <!-- Flavor Category Pills -->
          <div class="flavor-pills-row">
            <button 
              *ngFor="let f of flavorCategories"
              type="button" 
              class="flavor-pill-btn" 
              [class.active]="selectedFlavor() === f.key"
              (click)="onSelectFlavor(f.key)"
            >
              <span class="pill-icon">{{ f.icon }}</span>
              <span class="pill-title">{{ f.label }}</span>
              <span class="pill-count">({{ countDishes(f.key) }})</span>
            </button>
          </div>

          <!-- Sort Bar -->
          <div class="sort-actions-row">
            <div class="results-counter">
              <span>Showing <strong>{{ filteredDishes().length }}</strong> authentic delicacies</span>
            </div>
            <div class="sort-select-wrap">
              <label for="cuisineSort">Sort by:</label>
              <select id="cuisineSort" [ngModel]="sortBy()" (ngModelChange)="sortBy.set($event)" class="sort-dropdown">
                <option value="featured">Featured / Recommended</option>
                <option value="spice_asc">Spice Level: Mild to Fiery</option>
                <option value="spice_desc">Spice Level: Fiery to Mild</option>
                <option value="name_asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Flavor Summary Card -->
        <div class="flavor-profile-banner" *ngIf="activeFlavorMeta">
          <div class="profile-header">
            <div class="profile-title-area">
              <span class="profile-badge">{{ activeFlavorMeta.icon }} {{ activeFlavorMeta.label }}</span>
              <h3>{{ activeFlavorMeta.subheading }}</h3>
            </div>
            <p class="profile-note">{{ activeFlavorMeta.summary }}</p>
          </div>
        </div>

        <!-- Dishes Grid -->
        <div class="dishes-grid">
          <div *ngFor="let dish of filteredDishes()" class="dish-card">
            <div class="dish-img-wrap">
              <img [src]="dish.image" [alt]="dish.name" loading="lazy" />
              <span class="dish-flavor-badge">{{ dish.flavor }}</span>
              <span class="dish-spice-badge" [class.fiery]="dish.spiceLevel >= 3" [class.medium]="dish.spiceLevel === 2" [class.mild]="dish.spiceLevel <= 1">
                {{ dish.spiceText }}
              </span>
            </div>
            <div class="dish-body">
              <div class="dish-heading">
                <h3 class="dish-name">{{ dish.name }}</h3>
                <span class="gujarati-script">{{ dish.gujaratiName }}</span>
              </div>
              <span class="dish-origin">📍 {{ dish.region }}</span>
              <p class="dish-desc">{{ dish.description }}</p>
              
              <div class="accompaniment-box">
                <span class="acc-label">Best Enjoyed With:</span>
                <span class="acc-text">{{ dish.accompaniment }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CALL TO ACTION -->
    <section class="section cuisine-cta text-center">
      <div class="container">
        <h2 class="editorial-title text-white">Experience Authentic Gujarat Feasts</h2>
        <p class="text-white-sub">
          Join our guided heritage food walks through Ahmedabad’s nocturnal Manek Chowk, Surat’s street markets, and Kathiawar farm dhabas.
        </p>
        <div class="cta-actions">
          <a routerLink="/packages" class="btn btn-primary btn-lg">Explore Food & Cultural Tours</a>
          <a routerLink="/plan-trip" class="btn btn-outline-white btn-lg">Plan Your Culinary Odyssey</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .cuisine-hero {
      position: relative;
      padding: 5rem 0 4rem;
      background: url('https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1920&q=85') center/cover no-repeat;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(7, 11, 25, 0.75) 0%, rgba(7, 11, 25, 0.92) 100%);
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
      max-width: 680px;
      margin: 0 auto;
    }

    .thali-feature-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 3.5rem;
      align-items: center;
    }
    .thali-text p {
      font-size: 1.05rem;
      color: var(--color-gray-700);
      line-height: 1.8;
      margin-top: 1rem;
    }
    .agrah-quote {
      margin-top: 1.5rem;
      padding: 1.25rem;
      border-left: 3px solid var(--color-saffron);
      background: var(--color-sandstone-light);
      border-radius: 0 var(--radius-md) var(--radius-md) 0;
      font-size: 0.95rem;
      color: var(--color-navy);
    }
    .thali-img {
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-luxury);
      width: 100%;
      height: 450px;
      object-fit: cover;
    }

    /* Flavor Explorer Section */
    .flavor-explorer-section {
      background: #F8FAFC;
    }
    .flavor-controls-bar {
      background: var(--color-white);
      padding: 1.5rem;
      border-radius: var(--radius-xl);
      border: 1px solid var(--color-gray-200);
      box-shadow: var(--shadow-sm);
      margin-bottom: 2rem;
    }
    .flavor-pills-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
      margin-bottom: 1.25rem;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid var(--color-gray-100);
    }
    .flavor-pill-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.6rem 1.15rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--color-gray-200);
      background: var(--color-gray-50);
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--color-navy);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .flavor-pill-btn:hover {
      border-color: var(--color-saffron);
      background: #FFF7ED;
    }
    .flavor-pill-btn.active {
      background: var(--color-navy);
      color: var(--color-gold);
      border-color: var(--color-navy);
      box-shadow: var(--shadow-sm);
    }
    .pill-icon { font-size: 1.05rem; }
    .pill-count { font-size: 0.75rem; opacity: 0.75; }

    .sort-actions-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .results-counter {
      font-size: 0.95rem;
      color: var(--color-gray-700);
    }
    .results-counter strong {
      color: var(--color-navy);
      font-weight: 800;
    }
    .sort-select-wrap {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
      color: var(--color-gray-600);
    }
    .sort-dropdown {
      padding: 0.45rem 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-300);
      background: var(--color-white);
      color: var(--color-navy);
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      outline: none;
    }

    /* Flavor Profile Banner */
    .flavor-profile-banner {
      background: #FFFBEB;
      border-left: 4px solid var(--color-gold);
      border-radius: var(--radius-md);
      padding: 1.25rem 1.5rem;
      margin-bottom: 2rem;
    }
    .profile-badge {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #92400E;
      margin-bottom: 0.25rem;
    }
    .profile-title-area h3 {
      font-size: 1.2rem;
      color: var(--color-navy);
      margin: 0;
    }
    .profile-note {
      font-size: 0.9rem;
      color: #78350F;
      margin-top: 0.35rem;
      line-height: 1.5;
    }

    /* Dishes Grid */
    .dishes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
    }
    .dish-card {
      background: var(--color-white);
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-gray-200);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-sm);
      transition: all var(--transition-fast);
    }
    .dish-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-luxury);
      border-color: var(--color-gold);
    }
    .dish-img-wrap {
      position: relative;
      height: 200px;
      overflow: hidden;
    }
    .dish-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .dish-card:hover .dish-img-wrap img {
      transform: scale(1.06);
    }
    .dish-flavor-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      background: rgba(7, 11, 25, 0.85);
      color: var(--color-gold);
      padding: 0.25rem 0.7rem;
      border-radius: var(--radius-full);
      font-size: 0.72rem;
      font-weight: 700;
    }
    .dish-spice-badge {
      position: absolute;
      bottom: 12px;
      right: 12px;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.72rem;
      font-weight: 700;
    }
    .dish-spice-badge.mild {
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
    }
    .dish-spice-badge.medium {
      background: #FFFBEB;
      color: #B45309;
      border: 1px solid #FDE68A;
    }
    .dish-spice-badge.fiery {
      background: #FEF2F2;
      color: #B91C1C;
      border: 1px solid #FECACA;
    }

    .dish-body {
      padding: 1.4rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .dish-heading {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.5rem;
      margin-bottom: 0.25rem;
    }
    .dish-name {
      font-size: 1.2rem;
      color: var(--color-navy);
      margin: 0;
    }
    .gujarati-script {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--color-saffron);
    }
    .dish-origin {
      font-size: 0.76rem;
      color: var(--color-gray-500);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 0.75rem;
      display: block;
    }
    .dish-desc {
      font-size: 0.88rem;
      color: var(--color-gray-600);
      line-height: 1.55;
      margin-bottom: 1rem;
      flex: 1;
    }
    .accompaniment-box {
      background: var(--color-gray-50);
      border-radius: var(--radius-sm);
      padding: 0.6rem 0.85rem;
      border-left: 2px solid var(--color-gold);
      font-size: 0.8rem;
    }
    .acc-label {
      color: var(--color-navy);
      font-weight: 700;
      margin-right: 0.35rem;
    }
    .acc-text {
      color: var(--color-gray-700);
    }

    .cuisine-cta {
      background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-dark) 100%);
      padding: 4.5rem 0;
    }
    .text-white { color: var(--color-white); }
    .text-white-sub {
      color: rgba(255, 255, 255, 0.85);
      max-width: 620px;
      margin: 0 auto 2rem;
      font-size: 1.05rem;
    }
    .cta-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    @media (max-width: 900px) {
      .thali-feature-grid { grid-template-columns: 1fr; }
      .page-title { font-size: 2.25rem; }
    }
  `]
})
export class CuisineComponent {
  selectedFlavor = signal<string>('All');
  sortBy = signal<string>('featured');

  flavorCategories = [
    {
      key: 'All',
      label: 'All Flavors',
      icon: '✨',
      subheading: 'Complete Palette of Gujarat',
      summary: 'Explore all regional culinary masterpieces spanning rustic Saurashtra, royal Surat, desert Kutch, and central Gujarat.'
    },
    {
      key: 'Kathiyawadi',
      label: 'Kathiyawadi',
      icon: '🌶️',
      subheading: 'Rustic, Fiery & Garlic-Infused Cuisine (કાઠિયાવાડી સ્વાદ)',
      summary: 'Hailing from Saurashtra, Kathiyawadi cuisine embraces smoky charcoal roasting, robust crushed garlic, pounded red chillies, and hearty bajra rotla.'
    },
    {
      key: 'Traditional Gujarati',
      label: 'Traditional Gujarati',
      icon: '🍲',
      subheading: 'Balanced Rasas: Sweet, Sour & Aromatic (પરંપરાગત ગુજરાતી ભોજન)',
      summary: 'A refined Ayurvedic harmony of jaggery, kokum, sweet cinnamon, and clarified ghee celebrating comforting dals, khichdi, and seasonal vegetables.'
    },
    {
      key: 'Surati',
      label: 'Surati',
      icon: '🫕',
      subheading: 'Rich, Festive & Slow-Cooked Delicacies (સુરતી જમણ)',
      summary: 'Celebrated by the proverb "Surat nu Jaman ane Kashi nu Maran" — renowned for layered earthenware pot stews, melting ghari, and locho.'
    },
    {
      key: 'Kutchi',
      label: 'Kutchi',
      icon: '🍯',
      subheading: 'Earthy Desert Flavors & Wholesome Grains (કચ્છી ભોજન)',
      summary: 'Nourishing desert culinary staples created from pearl millets, aromatic roasted cumin, dried dates, camel dairy, and authentic sweet Dabeli.'
    },
    {
      key: 'Farsan & Snacks',
      label: 'Farsan & Snacks',
      icon: '🥨',
      subheading: 'Airy, Steamed & Crisp Artistry (વિશ્વપ્રસિદ્ધ ફરસાણ)',
      summary: 'World-famous snack craftsmanship featuring turmeric-tinted nylon khaman, delicate rolled khandvi, spiced colocasia patra, and Sunday jalebi-fafda.'
    }
  ];

  dishes: Dish[] = [
    // Kathiyawadi
    {
      id: 'ringna-no-olo',
      name: 'Ringna no Olo',
      gujaratiName: 'રીંગણાનો ઓળો',
      flavor: 'Kathiyawadi',
      region: 'Saurashtra & Junagadh',
      spiceLevel: 3,
      spiceText: '🌶️🌶️🌶️ Fiery Smoky',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
      description: 'Charcoal-roasted large green aubergines mashed and sautéed in cold-pressed groundnut oil with generous garlic cloves and pounded red chillies.',
      accompaniment: 'Piping hot Bajra no Rotlo, fresh homemade white butter (makhan), & organic jaggery.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'sev-tameta',
      name: 'Sev Tameta nu Shaak',
      gujaratiName: 'સેવ ટમેટાનું શાક',
      flavor: 'Kathiyawadi',
      region: 'Rajkot & Bhavnagar',
      spiceLevel: 2,
      spiceText: '🌶️🌶️ Tangy & Spicy',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      description: 'Juicy country tomatoes simmered in a tangy sweet-sour gravy tempered with mustard and ginger, crowned with crisp deep-fried chickpea sev.',
      accompaniment: 'Fresh Bajra Rotla or Phulka Rotli with chilled spiced Chaas.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'bajra-rotlo',
      name: 'Bajra no Rotlo with Ghee',
      gujaratiName: 'બાજરાનો રોટલો',
      flavor: 'Kathiyawadi',
      region: 'Kathiawar Plains',
      spiceLevel: 0,
      spiceText: '🌱 Mild & Earthy',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
      description: 'Hand-patted thick pearl millet flatbread slow-roasted over open clay griddles until golden, generously brushed with farm desi ghee.',
      accompaniment: 'Raw garlic chutney (Lasan ni Chutney), block jaggery, and churned chaas.',
      isVegetarian: true
    },
    {
      id: 'lasaniya-batata',
      name: 'Lasaniya Batata',
      gujaratiName: 'લસણીયા બટાકા',
      flavor: 'Kathiyawadi',
      region: 'Bhavnagar & Amreli',
      spiceLevel: 3,
      spiceText: '🌶️🌶️🌶️ Fiery Garlic',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      description: 'Baby potatoes slow-cooked in a blazing crimson paste of roasted garlic, dry red chillies, coriander seeds, and cumin.',
      accompaniment: 'Hot pooris or thick bajra rotla.',
      isVegetarian: true
    },

    // Traditional Gujarati
    {
      id: 'gujarati-dal',
      name: 'Khatti Meethi Gujarati Dal',
      gujaratiName: 'ગુજરાતી દાળ',
      flavor: 'Traditional Gujarati',
      region: 'Ahmedabad & Central Gujarat',
      spiceLevel: 1,
      spiceText: '🍯 Mild Sweet & Sour',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      description: 'Slow-simmered toor dal soup enriched with jaggery, kokum, raw peanuts, cinnamon sticks, and curry leaves tempered in pure cow ghee.',
      accompaniment: 'Steamed aromatic rice (Bhaat), papad, and fresh mango pickle.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'dal-dhokli',
      name: 'Dal Dhokli',
      gujaratiName: 'દાળ ઢોકળી',
      flavor: 'Traditional Gujarati',
      region: 'Vadodara & Central Gujarat',
      spiceLevel: 2,
      spiceText: '🌶️ Sweet-Sour Warmth',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      description: 'Handmade seasoned whole wheat pasta diamonds cooked directly inside a bubbling sweet, tangy, and spiced pigeon pea lentil broth.',
      accompaniment: 'Drizzle of desi ghee, roasted cumin seeds, and lemon wedge.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'gujarati-kadhi-khichdi',
      name: 'Kadhi Khichdi Duo',
      gujaratiName: 'કઢી અને ખીચડી',
      flavor: 'Traditional Gujarati',
      region: 'Gujarat Statewide',
      spiceLevel: 1,
      spiceText: '🌱 Comforting & Mild',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      description: 'Creamy sweet-and-sour buttermilk soup tempered with cloves and dried chilies, served over wholesome moong dal and rice khichdi.',
      accompaniment: 'Garlic chutney, crisp fried papad, and methi sambharo.',
      isVegetarian: true
    },
    {
      id: 'aamras-puri',
      name: 'Kesar Keri no Ras (Aamras)',
      gujaratiName: 'કેરીનો રસ અને પૂરી',
      flavor: 'Traditional Gujarati',
      region: 'Talala Gir & Valsad',
      spiceLevel: 0,
      spiceText: '🥭 Regal Sweet',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      description: 'Silken pulp extracted from world-famous Gir Kesar mangoes, delicately infused with crushed green cardamom and saffron strands.',
      accompaniment: 'Golden puffed wheat puris and spicy potato dry curry.',
      isVegetarian: true,
      featured: true
    },

    // Surati
    {
      id: 'surati-undhiyu',
      name: 'Authentic Surati Undhiyu',
      gujaratiName: 'સુરતી ઊંધિયું',
      flavor: 'Surati',
      region: 'Surat & Navsari',
      spiceLevel: 2,
      spiceText: '🌶️🌶️ Aromatic Herbs',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      description: 'Winter specialty slow-cooked underground in upside-down earthenware pots with Surti tender beans, purple yam, baby eggplants, and spiced fenugreek muthias.',
      accompaniment: 'Hot puris, crisp jalebis, and green garlic dip.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'surati-locho',
      name: 'Surati Butter Locho',
      gujaratiName: 'સુરતી લોચો',
      flavor: 'Surati',
      region: 'Surat Maritime Hub',
      spiceLevel: 2,
      spiceText: '🌶️🌶️ Buttery & Tangy',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      description: 'An accidental culinary miracle: tender unformed steamed lentil batter drenched in melted Amul butter, special locho masala, and zero-size sev.',
      accompaniment: 'Spicy coriander chutney, chopped red onions, and lemon squeeze.',
      isVegetarian: true
    },
    {
      id: 'surati-ghari',
      name: 'Surati Mawa Ghari',
      gujaratiName: 'સુરતી ઘારી',
      flavor: 'Surati',
      region: 'Surat Heritage City',
      spiceLevel: 0,
      spiceText: '✨ Royal Dessert',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      description: 'A decadent sweet created from condensed milk solids (mawa), roasted almonds, and pistachios sealed in thin pastry and coated in white ghee.',
      accompaniment: 'Hot spiced masala tea.',
      isVegetarian: true
    },

    // Kutchi
    {
      id: 'kutchi-dabeli',
      name: 'Original Mandvi Kutchi Dabeli',
      gujaratiName: 'કચ્છી દાબેલી',
      flavor: 'Kutchi',
      region: 'Mandvi & Bhuj',
      spiceLevel: 2,
      spiceText: '🌶️🌶️ Sweet, Sour & Crunch',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
      description: 'Spiced potato mash laced with secret dabeli masala, stuffed inside toasted pav with tangy dates-tamarind chutney, fresh ruby pomegranate, and roasted peanuts.',
      accompaniment: 'Salted fried green chillies and garlic chutney.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'kutchi-khichdi',
      name: 'Kutchi Moong Khichdi & Buttermilk',
      gujaratiName: 'કચ્છી ખીચડી',
      flavor: 'Kutchi',
      region: 'White Desert & Kutch Plains',
      spiceLevel: 1,
      spiceText: '🌱 Wholesome Desert Comfort',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      description: 'Split green gram and local fragrant rice slow-simmered on low flame, served piping hot with freshly churned buttermilk and white butter.',
      accompaniment: 'Fresh onion slices, garlic pickle, and roasted urad papad.',
      isVegetarian: true
    },
    {
      id: 'gulab-pak',
      name: 'Kutchi Gulab Pak',
      gujaratiName: 'ગુલાબ પાક',
      flavor: 'Kutchi',
      region: 'Bhuj Heritage Markets',
      spiceLevel: 0,
      spiceText: '🌹 Rose Sweet',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      description: 'A fragrant dessert crafted by simmering organic red rose petals with whole milk khoya, cardamom, and saffron.',
      accompaniment: 'Cardamom milk.',
      isVegetarian: true
    },

    // Farsan & Snacks
    {
      id: 'nylon-khaman',
      name: 'Nylon Khaman Dhokla',
      gujaratiName: 'નાયલોન ખમણ',
      flavor: 'Farsan & Snacks',
      region: 'Ahmedabad & Bhavnagar',
      spiceLevel: 1,
      spiceText: '🌱 Fluffy & Juicy',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
      description: 'Feather-light steamed cakes prepared from fermented gram flour, drizzled with sweet-tangy mustard seeds and sesame tempering.',
      accompaniment: 'Raw grated papaya relish (sambharo) and fried green chillies.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'khandvi',
      name: 'Patan Silk Khandvi',
      gujaratiName: 'ખાંડવી',
      flavor: 'Farsan & Snacks',
      region: 'Patan & Central Gujarat',
      spiceLevel: 1,
      spiceText: '🥥 Silky & Gentle',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      description: 'Paper-thin sheets of seasoned gram flour and sour yogurt batter rolled into delicate golden spirals, garnished with freshly grated coconut.',
      accompaniment: 'Mustard-curry leaf tadka and spicy mint chutney.',
      isVegetarian: true
    },
    {
      id: 'fafda-jalebi',
      name: 'Sunday Fafda & Saffron Jalebi',
      gujaratiName: 'ફાફડા અને જલેબી',
      flavor: 'Farsan & Snacks',
      region: 'Ahmedabad & Rajkot',
      spiceLevel: 1,
      spiceText: '✨ Crisp & Syrupy Harmony',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      description: 'Crisp carom-seed spiced chickpea flour crisps paired with hot, spiral fermented jalebis soaked in fragrant saffron sugar syrup.',
      accompaniment: 'Warm besan kadhi chutney and raw papaya salad.',
      isVegetarian: true,
      featured: true
    },
    {
      id: 'patra',
      name: 'Spiced Patra (Alu Vadi)',
      gujaratiName: 'પાત્રા',
      flavor: 'Farsan & Snacks',
      region: 'South Gujarat & Vadodara',
      spiceLevel: 2,
      spiceText: '🌶️ Tangy & Crispy',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      description: 'Fresh colocasia leaves smeared with sweet-and-sour spiced jaggery and tamarind besan paste, rolled into logs, steamed, and pan-fried crisp.',
      accompaniment: 'Toasted white sesame seeds and lemon squeeze.',
      isVegetarian: true
    }
  ];

  filteredDishes = computed(() => {
    let list = [...this.dishes];
    const flavor = this.selectedFlavor();

    if (flavor !== 'All') {
      list = list.filter(d => d.flavor === flavor);
    }

    const sort = this.sortBy();
    if (sort === 'spice_asc') {
      list.sort((a, b) => a.spiceLevel - b.spiceLevel);
    } else if (sort === 'spice_desc') {
      list.sort((a, b) => b.spiceLevel - a.spiceLevel);
    } else if (sort === 'name_asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // featured
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  });

  get activeFlavorMeta() {
    return this.flavorCategories.find(f => f.key === this.selectedFlavor());
  }

  onSelectFlavor(key: string): void {
    this.selectedFlavor.set(key);
  }

  countDishes(flavorKey: string): number {
    if (flavorKey === 'All') return this.dishes.length;
    return this.dishes.filter(d => d.flavor === flavorKey).length;
  }
}
