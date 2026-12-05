import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- HERO HEADER -->
    <section class="about-hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content text-center">
        <span class="editorial-subtitle text-gold">The Jewel of Western India</span>
        <h1 class="about-title">A Living Tapestry of Five Millennia</h1>
        <p class="about-lead">
          From the ancient maritime docks of Lothal and Harappan waterworks of Dholavira to the architectural genius of Solanki stepwells and the vibrant spirit of modern India.
        </p>
      </div>
    </section>

    <!-- EDITORIAL INTRO SECTION -->
    <section class="section">
      <div class="container">
        <div class="editorial-grid">
          <div class="editorial-text">
            <span class="editorial-subtitle">Land of Legends</span>
            <h2 class="editorial-title">Where History, Faith & Enterprise Converge</h2>
            <p>
              Gujarat, positioned gracefully along India's western coastline with 1,600 kilometers of maritime frontier, has served as the subcontinent's golden gate to global commerce and cross-cultural dialogue for more than 4,500 years. It is the sacred birthplace of Mahatma Gandhi — the father of the nation who championed non-violence from Sabarmati Ashram — and Sardar Vallabhbhai Patel, the visionary Iron Man who united modern India.
            </p>
            <p>
              Its landscapes transition dramatically from the pristine white salt desert of the Great Rann to the lush deciduous forests of Gir — the sole surviving sanctuary of the wild Asiatic Lion on Earth — and onwards to the mist-covered bamboo valleys of Saputara in the Sahyadri mountains.
            </p>
            <div class="quote-box">
              <span class="quote-icon">“</span>
              <p>Khushboo Gujarat Ki — The fragrance of Gujarat is not just in its air, but in the warmth of its people, the grandeur of its stone, and the sweetness of its traditions.</p>
            </div>
          </div>
          <div class="editorial-image">
            <img 
              src="/assets/destinations/modhera-sun-temple.jpg" 
              alt="Gujarat Heritage Architecture" 
              class="about-img"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- FOUR PILLARS OF GUJARAT HERITAGE -->
    <section class="section heritage-pillars-section">
      <div class="container">
        <div class="section-header text-center">
          <span class="editorial-subtitle">Timeless Heritage</span>
          <h2 class="editorial-title">Pillars of Gujarati Civilization</h2>
        </div>

        <div class="pillars-grid">
          <div class="pillar-card">
            <div class="pillar-img-wrap">
              <img src="/assets/destinations/dholavira-harappan-city.jpg" alt="Harappan Antiquity - Lothal & Dholavira" loading="lazy" />
              <span class="pillar-num">01</span>
            </div>
            <div class="pillar-body">
              <h3>Harappan Antiquity</h3>
              <p>
                Home to the UNESCO World Heritage city of Dholavira and the ancient port of Lothal, featuring the world's earliest known tidal dockyard and urban storm-water engineering dating back to 2500 BCE.
              </p>
            </div>
          </div>

          <div class="pillar-card">
            <div class="pillar-img-wrap">
              <img src="/assets/destinations/rani-ki-vav.jpg" alt="Solanki Architecture - Modhera & Rani ki Vav" loading="lazy" />
              <span class="pillar-num">02</span>
            </div>
            <div class="pillar-body">
              <h3>Solanki Architecture</h3>
              <p>
                The Maru-Gurjara style reached its pinnacle in the 11th century with the subterranean inverted temple of Rani ki Vav in Patan and the astronomical perfection of the Modhera Sun Temple.
              </p>
            </div>
          </div>

          <div class="pillar-card">
            <div class="pillar-img-wrap">
              <img src="/assets/destinations/kutch-museum-bhuj.jpg" alt="Living Craft Traditions - Patola & Rogan" loading="lazy" />
              <span class="pillar-num">03</span>
            </div>
            <div class="pillar-body">
              <h3>Living Craft Traditions</h3>
              <p>
                Centuries of textile mastery preserved in Patan Patola double-ikat silk, Rogan castor-oil painting in Nirona, Ajrakh natural block prints, and intricate mirror-work embroidery.
              </p>
            </div>
          </div>

          <div class="pillar-card">
            <div class="pillar-img-wrap">
              <img src="/assets/destinations/somnath-temple.jpg" alt="Spiritual Sanctuary - Dwarka & Somnath" loading="lazy" />
              <span class="pillar-num">04</span>
            </div>
            <div class="pillar-body">
              <h3>Spiritual Sanctuary</h3>
              <p>
                The revered sacred sites of Lord Krishna's golden Dwarka, Somnath — the first Jyotirlinga of Lord Shiva, and Palitana's Shatrunjaya Hill with 860 white marble Jain temples.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAMOUS FESTIVALS SECTION -->
    <section class="section festivals-section">
      <div class="container">
        <div class="section-header text-center">
          <span class="editorial-subtitle">Cultural Celebration</span>
          <h2 class="editorial-title">World Renowned Festivals</h2>
          <p class="editorial-desc">
            Experience the intoxicating energy, rhythm, and color that bring millions of travelers from across the globe together.
          </p>
        </div>

        <div class="festivals-grid">
          <div class="festival-card">
            <div class="festival-img-wrap">
              <img src="/assets/destinations/maharaja-fateh-singh-museum.jpg" alt="Navratri Garba" loading="lazy" />
              <span class="festival-season">Autumn • 9 Nights</span>
            </div>
            <div class="festival-body">
              <h3>Navratri & Garba</h3>
              <p>Recognized on UNESCO's Intangible Cultural Heritage list, Navratri in Gujarat is the world's longest dance festival. Millions gather in traditional Chaniya Cholis and Kediyus to dance Garba and Dandiya until dawn.</p>
            </div>
          </div>

          <div class="festival-card">
            <div class="festival-img-wrap">
              <img src="/assets/destinations/kutch-desert-wildlife-sanctuary.jpg" alt="Rann Utsav" loading="lazy" />
              <span class="festival-season">Nov to Feb • Full Moon</span>
            </div>
            <div class="festival-body">
              <h3>Rann Utsav (White Desert)</h3>
              <p>A three-month winter celebration at Dhordo featuring luxury tent encampments, Kutchi folk musicians singing under moonlight, camel caravans, and master artisans showcasing heritage crafts.</p>
            </div>
          </div>

          <div class="festival-card">
            <div class="festival-img-wrap">
              <img src="/assets/destinations/historic-city-of-ahmedabad.jpg" alt="International Kite Festival" loading="lazy" />
              <span class="festival-season">January 14 • Uttarayan</span>
            </div>
            <div class="festival-body">
              <h3>International Kite Festival (Uttarayan)</h3>
              <p>On Makar Sankranti, millions take to rooftops across Ahmedabad and Surat. Sky gazers witness breathtaking aerial ballets with master kite flyers arriving from over 40 countries, relishing Undhiyu and Chikki.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CALL TO ACTION -->
    <section class="section about-cta text-center">
      <div class="container">
        <h2 class="editorial-title" style="color: var(--color-white); margin-bottom: 1rem;">Begin Your Journey in Gujarat</h2>
        <p style="color: rgba(255, 255, 255, 0.8); max-width: 600px; margin: 0 auto 2rem;">
          Choose from curated 3 to 7-day itineraries or customize your own path with verified government guidance.
        </p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <a routerLink="/packages" class="btn btn-primary btn-lg">Browse Tour Packages</a>
          <a routerLink="/destinations" class="btn btn-outline-white btn-lg">Explore All Destinations</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-hero {
      position: relative;
      padding: 6rem 0 5rem;
      background: url('/assets/destinations/champaner-pavagadh.jpg') center/cover no-repeat;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(7, 11, 25, 0.8) 0%, rgba(7, 11, 25, 0.92) 100%);
    }
    .hero-content {
      position: relative;
      z-index: 2;
    }
    .about-title {
      font-family: var(--font-cinzel);
      font-size: 3rem;
      color: var(--color-white);
      margin: 0.5rem 0 1rem;
    }
    .about-lead {
      font-size: 1.15rem;
      color: rgba(255, 255, 255, 0.85);
      max-width: 760px;
      margin: 0 auto;
      line-height: 1.6;
    }

    .editorial-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 3.5rem;
      align-items: center;
    }
    .editorial-text p {
      font-size: 1.05rem;
      color: var(--color-gray-700);
      line-height: 1.8;
      margin-bottom: 1.25rem;
    }
    .quote-box {
      margin-top: 1.5rem;
      padding: 1.5rem;
      border-left: 3px solid var(--color-gold);
      background: var(--color-sandstone-light);
      border-radius: 0 var(--radius-md) var(--radius-md) 0;
      font-style: italic;
      color: var(--color-navy);
      position: relative;
    }
    .quote-icon {
      font-size: 2rem;
      color: var(--color-gold);
      display: block;
      line-height: 1;
    }
    .about-img {
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-luxury);
      width: 100%;
      height: 480px;
      object-fit: cover;
    }

    /* PILLARS */
    .heritage-pillars-section {
      background: var(--color-navy-dark);
      color: var(--color-white);
    }
    .heritage-pillars-section .editorial-title {
      color: var(--color-white);
    }
    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 2rem;
    }
    .pillar-card {
      background: var(--color-navy-surface);
      border: 1px solid rgba(212, 175, 55, 0.2);
      border-radius: var(--radius-lg);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-md);
      transition: all var(--transition-normal);
    }
    .pillar-card:hover {
      transform: translateY(-6px);
      border-color: var(--color-gold);
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4);
    }
    .pillar-img-wrap {
      position: relative;
      height: 190px;
      overflow: hidden;
    }
    .pillar-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .pillar-card:hover .pillar-img-wrap img {
      transform: scale(1.06);
    }
    .pillar-num {
      position: absolute;
      top: 12px;
      right: 12px;
      background: rgba(7, 11, 25, 0.85);
      backdrop-filter: blur(4px);
      font-family: var(--font-cinzel);
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--color-gold);
      padding: 0.2rem 0.65rem;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(212, 175, 55, 0.4);
    }
    .pillar-body {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .pillar-card h3 {
      color: var(--color-white);
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
    }
    .pillar-card p {
      font-size: 0.88rem;
      color: rgba(255, 255, 255, 0.75);
      line-height: 1.6;
    }

    /* FESTIVALS */
    .festivals-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
    }
    .festival-card {
      background: var(--color-white);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--color-gray-200);
    }
    .festival-img-wrap {
      position: relative;
      height: 220px;
    }
    .festival-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .festival-season {
      position: absolute;
      bottom: 12px;
      left: 12px;
      background: rgba(7, 11, 25, 0.85);
      color: var(--color-gold);
      padding: 0.25rem 0.75rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.05em;
    }
    .festival-body {
      padding: 1.5rem;
    }
    .festival-body h3 {
      font-size: 1.3rem;
      margin-bottom: 0.5rem;
    }
    .festival-body p {
      font-size: 0.9rem;
      color: var(--color-gray-600);
      line-height: 1.6;
    }

    .about-cta {
      background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-dark) 100%);
      padding: 5rem 0;
    }

    @media (max-width: 900px) {
      .editorial-grid { grid-template-columns: 1fr; }
      .about-title { font-size: 2.25rem; }
    }
  `]
})
export class AboutComponent {}
