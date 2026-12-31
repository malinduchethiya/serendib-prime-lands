/* ==========================================================================
   SERENDIB PRIME LANDS — INTERACTIVE SHOWCASE ENGINE
   ========================================================================== */

(() => {
  'use strict';

  const USD_RATE = 300; // 1 USD ≈ 300 LKR
  let currentCurrency = 'LKR';
  let activeCategory = 'all';
  let activeDistrict = 'all';
  let activeBudget = 'all';
  let compareIds = [];

  /* -------------------- SRI LANKAN ESTATES DATASET -------------------- */
  const ESTATES = [
    {
      id: 'pelawatte-emerald',
      title: 'Pelawatte Emerald Enclave',
      district: 'Battaramulla',
      address: 'Parliament Road, Pelawatte, Battaramulla',
      category: 'land',
      badge: 'Selling Fast · 6 Plots Left',
      badgeTone: 'emerald',
      clipClass: 'clip-arch',
      priceLKR: 2850000,
      priceUnit: '/ Perch',
      totalLKR: 35625000,
      extent: '10 – 15 Perch Plots',
      deed: 'Bim Saviya 1st Class',
      appreciation: '+21.4% YoY',
      img: 'assets/land-pelawatte.jpg',
      fallbackImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
      desc: 'An exclusive 14-plot gated land sanctuary minutes from Parliament Grounds and Overseas School of Colombo. Features 30ft interlocked avenues, underground drainage, and a private marble clubhouse.'
    },
    {
      id: 'ward-place-pavilion',
      title: 'The Ward Place Pavilion',
      district: 'Colombo 07',
      address: 'No. 48, Ward Place, Cinnamon Gardens, Colombo 07',
      category: 'residence',
      badge: 'Signature Launch',
      badgeTone: 'sapphire',
      clipClass: 'clip-chamfer',
      priceLKR: 92000000,
      priceUnit: 'Starting',
      totalLKR: 92000000,
      extent: '3 & 4 Bed Sky Villas',
      deed: 'Condominium Title',
      appreciation: '+18.6% YoY',
      img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
      fallbackImg: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
      desc: 'White-quartz facade sky residences overlooking Viharamahadevi Park canopy, complete with private lift lobbies, sky infinity pool, and concierge valet.'
    },
    {
      id: 'unawatuna-sapphire',
      title: 'Unawatuna Sapphire Cliff Villas',
      district: 'Galle',
      address: 'Rumassala Ridge, Unawatuna, Galle',
      category: 'coastal',
      badge: 'Oceanfront Collection',
      badgeTone: 'sapphire',
      clipClass: 'clip-slash',
      priceLKR: 145000000,
      priceUnit: 'Turnkey Villa',
      totalLKR: 145000000,
      extent: '22 Perch Cliff Plots',
      deed: 'Freehold Clear Deed',
      appreciation: '+24.0% YoY',
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
      fallbackImg: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
      desc: 'Minimalist whitewashed limestone villas cantilevered above the Indian Ocean with unobstructed sunset horizons and 12-minute access to UNESCO Galle Fort.'
    },
    {
      id: 'hanthana-mist',
      title: 'Hanthana Mist Highland Plots',
      district: 'Kandy',
      address: 'Upper Hanthana Road, Peradeniya, Kandy',
      category: 'coastal',
      badge: '18-Month 0% Plan',
      badgeTone: 'emerald',
      clipClass: 'clip-dome',
      priceLKR: 1450000,
      priceUnit: '/ Perch',
      totalLKR: 21750000,
      extent: '15 – 20 Perch Terraces',
      deed: 'Bim Saviya 1st Class',
      appreciation: '+16.8% YoY',
      img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85',
      fallbackImg: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85',
      desc: 'Cool-climate terraced highland plots framed by emerald tea estates and misty mountain vistas, 10 minutes from Kandy City Centre and Peradeniya Botanical Gardens.'
    },
    {
      id: 'negombo-lagoon',
      title: 'Negombo Lagoon Waterfront',
      district: 'Negombo',
      address: 'Poruthota Lagoon Drive, Negombo',
      category: 'land',
      badge: 'Waterfront Access',
      badgeTone: 'sapphire',
      clipClass: 'clip-notch',
      priceLKR: 1950000,
      priceUnit: '/ Perch',
      totalLKR: 23400000,
      extent: '12 Perch Lagoon Plots',
      deed: 'Clear Freehold Title',
      appreciation: '+19.2% YoY',
      img: 'assets/hero-villa.jpg',
      fallbackImg: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85',
      desc: 'Private jetty-access residential plots just 18 minutes from Bandaranaike International Airport—ideal for boutique holiday villas and aviation executives.'
    },
    {
      id: 'nawala-marble',
      title: 'Nawala Marble Courtyard',
      district: 'Rajagiriya',
      address: 'Koswatta Lane, Nawala Road, Rajagiriya',
      category: 'residence',
      badge: 'Ready to Occupy',
      badgeTone: 'emerald',
      clipClass: 'clip-bevel',
      priceLKR: 68000000,
      priceUnit: 'Townhouse',
      totalLKR: 68000000,
      extent: '3,400 Sq.Ft · 8 Perches',
      deed: 'Freehold Title',
      appreciation: '+17.5% YoY',
      img: 'assets/land-pelawatte.jpg',
      fallbackImg: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
      desc: 'Architectural courtyard townhouses wrapped in white travertine, teak louvers, and indoor tropical water features in Colombo’s most sought-after residential pocket.'
    }
  ];

  /* -------------------- MASTERPLAN PLOTS DATASET -------------------- */
  const PLOTS = [
    { id: 1, x: 110, y: 34, w: 82, h: 132, perches: 12.0, rate: 2850000, status: 'sold', facing: 'South Facing · Emerald Avenue' },
    { id: 2, x: 202, y: 34, w: 82, h: 132, perches: 11.5, rate: 2850000, status: 'reserved', facing: 'South Facing · Emerald Avenue' },
    { id: 3, x: 294, y: 34, w: 92, h: 132, perches: 12.5, rate: 2850000, status: 'available', facing: 'North-East Corner Prime · Avenue Frontage' },
    { id: 4, x: 396, y: 34, w: 96, h: 132, perches: 14.0, rate: 2950000, status: 'available', facing: 'Park-Adjacent · Emerald Avenue' },
    { id: 5, x: 502, y: 34, w: 98, h: 132, perches: 15.0, rate: 3100000, status: 'reserved', facing: 'Clubhouse View · Premium Corner' },

    { id: 6, x: 110, y: 254, w: 84, h: 110, perches: 10.5, rate: 2750000, status: 'sold', facing: 'North Facing · Gate Proximity' },
    { id: 7, x: 204, y: 254, w: 84, h: 110, perches: 10.8, rate: 2750000, status: 'available', facing: 'North Facing · Quiet Cul-de-sac' },
    { id: 8, x: 298, y: 254, w: 90, h: 110, perches: 11.2, rate: 2800000, status: 'sold', facing: 'North Facing · Central Avenue' },
    { id: 9, x: 398, y: 254, w: 90, h: 110, perches: 12.0, rate: 2850000, status: 'available', facing: 'North Facing · Elevated Terrace' },
    { id: 10, x: 498, y: 254, w: 92, h: 110, perches: 12.4, rate: 2900000, status: 'reserved', facing: 'North Facing · Garden Vista' },
    { id: 11, x: 600, y: 254, w: 90, h: 110, perches: 13.0, rate: 2950000, status: 'available', facing: 'Park-Facing Prime Plot' },
    { id: 12, x: 700, y: 254, w: 90, h: 110, perches: 14.5, rate: 3150000, status: 'available', facing: 'End-Cap Private Sanctuary' },
    { id: 13, x: 204, y: 376, w: 184, h: 68, perches: 16.0, rate: 2900000, status: 'sold', facing: 'Double-Lot Villa Footprint' },
    { id: 14, x: 498, y: 376, w: 192, h: 68, perches: 18.0, rate: 3050000, status: 'reserved', facing: 'Signature Double-Frontage Estate' }
  ];

  /* -------------------- SRI LANKA DISTRICTS DATASET -------------------- */
  const DISTRICTS = [
    {
      id: 'Colombo 07',
      x: 112,
      y: 356,
      region: 'WESTERN PROVINCE · FLAGSHIP HUB',
      name: 'Colombo 07 — Cinnamon Gardens',
      growth: '+18.6% YoY Growth',
      rate: 'LKR 14.5M / Perch',
      count: '4 Signature Estates',
      access: '12 Mins to Port City',
      img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
      fallback: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
      desc: 'Sri Lanka’s most coveted diplomatic and residential address. Tree-lined boulevards, top international schools, and enduring blue-chip capital appreciation.'
    },
    {
      id: 'Battaramulla',
      x: 142,
      y: 368,
      region: 'ADMINISTRATIVE CAPITAL BELT',
      name: 'Battaramulla & Pelawatte',
      growth: '+21.4% YoY Growth',
      rate: 'LKR 2.85M / Perch',
      count: '9 Gated Land Projects',
      access: '8 Mins to Parliament',
      img: 'assets/land-pelawatte.jpg',
      fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
      desc: 'The premier suburban sanctuary for modern Sri Lankan families—combining lush greenery, top international schools, and swift Outer Circular Expressway links.'
    },
    {
      id: 'Negombo',
      x: 114,
      y: 312,
      region: 'AIRPORT & LAGOON CORRIDOR',
      name: 'Negombo Lagoon Waterfront',
      growth: '+19.2% YoY Growth',
      rate: 'LKR 1.95M / Perch',
      count: '5 Waterfront Estates',
      access: '18 Mins to BIA Airport',
      img: 'assets/hero-villa.jpg',
      fallback: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85',
      desc: 'High-demand coastal and lagoonfront plots prized by diaspora investors, boutique hoteliers, and frequent international travellers.'
    },
    {
      id: 'Kandy',
      x: 224,
      y: 326,
      region: 'CENTRAL HIGHLANDS',
      name: 'Kandy — Hanthana & Peradeniya',
      growth: '+16.8% YoY Growth',
      rate: 'LKR 1.45M / Perch',
      count: '6 Highland Terraces',
      access: '10 Mins to Kandy City',
      img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85',
      fallback: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85',
      desc: 'Cool mountain breezes, panoramic emerald tea-hill views, and serene terraced land plots overlooking the royal heritage capital.'
    },
    {
      id: 'Galle',
      x: 164,
      y: 492,
      region: 'SOUTHERN COASTAL RIVIERA',
      name: 'Galle & Unawatuna Cliffs',
      growth: '+24.0% YoY Growth',
      rate: 'LKR 4.2M / Perch',
      count: '4 Coastal Villa Estates',
      access: '12 Mins to Galle Fort',
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
      fallback: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
      desc: 'Sri Lanka’s fastest-appreciating luxury coastal market, offering dramatic turquoise oceanfront plots and high-yield holiday villa returns.'
    }
  ];

  /* -------------------- CURRENCY FORMATTER -------------------- */
  function formatMoney(lkrAmount, compact = false) {
    if (currentCurrency === 'USD') {
      const usd = lkrAmount / USD_RATE;
      if (compact && usd >= 1000000) return `USD ${(usd / 1000000).toFixed(2)}M`;
      if (compact && usd >= 1000) return `USD ${Math.round(usd / 1000).toLocaleString()}K`;
      return `USD ${Math.round(usd).toLocaleString()}`;
    }
    if (compact && lkrAmount >= 1000000) {
      return `LKR ${(lkrAmount / 1000000).toFixed(lkrAmount % 1000000 === 0 ? 1 : 2)}M`;
    }
    return `LKR ${Math.round(lkrAmount).toLocaleString()}`;
  }

  /* -------------------- SCROLL PROGRESS & NAVBAR -------------------- */
  const scrollBar = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const floatingConcierge = document.querySelector('.floating-concierge');
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    scrollBar.style.width = `${pct}%`;
    siteHeader.classList.toggle('scrolled', window.scrollY > 30);
    if (floatingConcierge) floatingConcierge.classList.toggle('visible', window.scrollY > 280);
  }, { passive: true });

  /* -------------------- SUBTLE HERO MOUSE PARALLAX -------------------- */
  const heroStage = document.getElementById('heroParallaxStage');
  if (heroStage && window.matchMedia('(pointer: fine)').matches) {
    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroStage.querySelectorAll('[data-parallax]').forEach((el) => {
        const depth = parseFloat(el.dataset.parallax) * 140;
        el.style.transform = `translate3d(${nx * depth}px, ${ny * depth}px, 0)`;
      });
    });
    heroStage.addEventListener('mouseleave', () => {
      heroStage.querySelectorAll('[data-parallax]').forEach((el) => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* -------------------- SCROLL REVEAL & ODOMETER COUNTERS -------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const start = performance.now();
      const duration = 1400;
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));

  /* -------------------- RENDER ESTATES GRID -------------------- */
  const estatesGrid = document.getElementById('estatesGrid');
  const estatesEmpty = document.getElementById('estatesEmpty');
  const activeFilterBar = document.getElementById('activeFilterBar');
  const activeFilterText = document.getElementById('activeFilterText');
  const searchCountLabel = document.getElementById('searchCountLabel');

  function getFilteredEstates() {
    return ESTATES.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (activeDistrict !== 'all' && item.district !== activeDistrict) return false;
      if (activeBudget !== 'all') {
        const maxB = parseInt(activeBudget, 10);
        if (maxB <= 3000000) {
          if (item.priceUnit !== '/ Perch' || item.priceLKR > maxB) return false;
        } else if (item.totalLKR > maxB) {
          return false;
        }
      }
      return true;
    });
  }

  function renderEstates() {
    const list = getFilteredEstates();
    searchCountLabel.textContent = `Explore ${list.length} Estate${list.length === 1 ? '' : 's'}`;

    const isFiltered = activeCategory !== 'all' || activeDistrict !== 'all' || activeBudget !== 'all';
    activeFilterBar.classList.toggle('hidden', !isFiltered);
    if (isFiltered) {
      const parts = [];
      if (activeDistrict !== 'all') parts.push(`District: ${activeDistrict}`);
      if (activeCategory !== 'all') parts.push(`Category: ${activeCategory}`);
      if (activeBudget !== 'all') parts.push(`Within selected budget`);
      activeFilterText.textContent = `Showing ${list.length} estate${list.length === 1 ? '' : 's'} (${parts.join(' · ')})`;
    }

    estatesEmpty.classList.toggle('hidden', list.length > 0);
    estatesGrid.innerHTML = list.map((item) => {
      const isCompared = compareIds.includes(item.id);
      return `
        <article class="estate-card">
          <div class="estate-media-wrap">
            <div class="estate-media ${item.clipClass}">
              <img src="${item.img}" onerror="this.onerror=null;this.src='${item.fallbackImg}';" alt="${item.title}" loading="lazy" />
            </div>
            <div class="estate-overlay-bar">
              <span class="tag-pill ${item.badgeTone}">${item.badge}</span>
              <button type="button" class="compare-check-btn ${isCompared ? 'selected' : ''}" data-compare-id="${item.id}">
                ${isCompared ? '✓ Comparing' : '+ Compare'}
              </button>
            </div>
          </div>
          <div class="estate-body">
            <span class="estate-loc">${item.address}</span>
            <h3 class="estate-title">${item.title}</h3>
            <div class="estate-meta-pills">
              <span>${item.extent}</span>
              <span>${item.deed}</span>
              <span>${item.appreciation}</span>
            </div>
            <div class="estate-footer">
              <div class="estate-price">
                <small>${item.priceUnit}</small>
                <strong>${formatMoney(item.priceLKR, true)}</strong>
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-quick-view="${item.id}">Quick View</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* Category Tabs & Hero Search Form */
  document.querySelectorAll('#categoryTabs .filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#categoryTabs .filter-tab').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.dataset.filter;
      document.getElementById('searchCategory').value = activeCategory;
      renderEstates();
    });
  });

  document.getElementById('heroSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    activeDistrict = document.getElementById('searchDistrict').value;
    activeCategory = document.getElementById('searchCategory').value;
    activeBudget = document.getElementById('searchBudget').value;
    document.querySelectorAll('#categoryTabs .filter-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === activeCategory);
    });
    renderEstates();
    document.getElementById('estates').scrollIntoView({ behavior: 'smooth' });
  });

  function resetAllFilters() {
    activeCategory = 'all';
    activeDistrict = 'all';
    activeBudget = 'all';
    document.getElementById('searchDistrict').value = 'all';
    document.getElementById('searchCategory').value = 'all';
    document.getElementById('searchBudget').value = 'all';
    document.querySelectorAll('#categoryTabs .filter-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === 'all');
    });
    renderEstates();
  }
  document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

  /* -------------------- INTERACTIVE MASTERPLAN ENGINE -------------------- */
  const plotsGroup = document.getElementById('masterplanPlotsGroup');
  let selectedPlotId = 3;
  let plotFilter = 'all';

  const PLOT_COLORS = {
    available: { fill: '#D1FAE5', stroke: '#059669', text: '#064E3B' },
    reserved: { fill: '#E0F2FE', stroke: '#0284C7', text: '#0C4A6E' },
    sold: { fill: '#F1F5F9', stroke: '#CBD5E1', text: '#64748B' }
  };

  function renderMasterplan() {
    plotsGroup.innerHTML = PLOTS.map((p) => {
      const c = PLOT_COLORS[p.status];
      const dimmed = plotFilter !== 'all' && p.status !== plotFilter ? 'dimmed' : '';
      const selected = p.id === selectedPlotId ? 'selected' : '';
      return `
        <g class="plot-node ${dimmed} ${selected}" data-plot-id="${p.id}" role="button" tabindex="0" aria-label="Plot ${p.id}, ${p.perches} perches, ${p.status}">
          <rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.6"/>
          <text x="${p.x + p.w / 2}" y="${p.y + p.h / 2 - 4}" text-anchor="middle" fill="${c.text}" font-size="13" font-weight="800">#${String(p.id).padStart(2, '0')}</text>
          <text x="${p.x + p.w / 2}" y="${p.y + p.h / 2 + 13}" text-anchor="middle" fill="${c.text}" font-size="10" font-weight="600">${p.perches} P</text>
        </g>
      `;
    }).join('');
    updatePlotInspector();
  }

  function updatePlotInspector() {
    const p = PLOTS.find((item) => item.id === selectedPlotId) || PLOTS[2];
    const total = p.perches * p.rate;
    const statusEl = document.getElementById('inspStatus');
    statusEl.textContent = p.status.toUpperCase();
    statusEl.className = `plot-status-badge ${p.status}`;
    document.getElementById('inspTitle').textContent = `Plot #${String(p.id).padStart(2, '0')} — Pelawatte Enclave`;
    document.getElementById('inspFacing').textContent = p.facing;
    document.getElementById('inspPerches').textContent = `${p.perches} Perches`;
    document.getElementById('inspRate').textContent = formatMoney(p.rate, true);
    document.getElementById('inspTotal').textContent = formatMoney(total, false);

    const reserveBtn = document.getElementById('reservePlotBtn');
    if (p.status === 'available') {
      reserveBtn.disabled = false;
      reserveBtn.textContent = `Reserve Plot #${String(p.id).padStart(2, '0')} Now`;
    } else if (p.status === 'reserved') {
      reserveBtn.disabled = false;
      reserveBtn.textContent = `Join Waitlist for Plot #${String(p.id).padStart(2, '0')}`;
    } else {
      reserveBtn.disabled = true;
      reserveBtn.textContent = `Plot #${String(p.id).padStart(2, '0')} Sold`;
    }
  }

  plotsGroup.addEventListener('click', (e) => {
    const node = e.target.closest('.plot-node');
    if (!node) return;
    selectedPlotId = parseInt(node.dataset.plotId, 10);
    renderMasterplan();
  });
  plotsGroup.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const node = e.target.closest('.plot-node');
      if (!node) return;
      e.preventDefault();
      selectedPlotId = parseInt(node.dataset.plotId, 10);
      renderMasterplan();
    }
  });

  document.querySelectorAll('[data-plot-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-plot-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      plotFilter = btn.dataset.plotFilter;
      renderMasterplan();
    });
  });

  document.getElementById('reservePlotBtn').addEventListener('click', () => {
    const p = PLOTS.find((item) => item.id === selectedPlotId);
    openInquiryDrawer(`Reserve Pelawatte Plot #${String(p.id).padStart(2, '0')} (${p.perches} Perches)`);
  });

  document.getElementById('sendToCalcBtn').addEventListener('click', () => {
    const p = PLOTS.find((item) => item.id === selectedPlotId);
    const total = Math.min(150000000, Math.max(5000000, Math.round((p.perches * p.rate) / 500000) * 500000));
    document.getElementById('calcPrice').value = total;
    updateCalculator();
    document.getElementById('payment-studio').scrollIntoView({ behavior: 'smooth' });
  });

  /* -------------------- INTERACTIVE SRI LANKA MAP -------------------- */
  const islandPinsGroup = document.getElementById('islandPinsGroup');
  let activeDistrictId = 'Colombo 07';

  function renderIslandMap() {
    islandPinsGroup.innerHTML = DISTRICTS.map((d) => {
      const isAct = d.id === activeDistrictId;
      return `
        <g class="map-pin ${isAct ? 'active' : ''}" data-dist-id="${d.id}" role="button" tabindex="0" aria-pressed="${isAct}" aria-label="${d.name}">
          <circle class="pin-pulse" cx="${d.x}" cy="${d.y}" r="14" fill="rgba(5,150,105,0.28)"/>
          <circle cx="${d.x}" cy="${d.y}" r="${isAct ? 9 : 6.5}" fill="${isAct ? '#059669' : '#0C4A6E'}" stroke="#FFFFFF" stroke-width="2.5"/>
          <text class="pin-label" x="${d.x + 14}" y="${d.y + 4}">${d.id}</text>
        </g>
      `;
    }).join('');
    updateDistrictSpotlight();
  }

  function updateDistrictSpotlight() {
    const d = DISTRICTS.find((item) => item.id === activeDistrictId) || DISTRICTS[0];
    const imgEl = document.getElementById('distImg');
    imgEl.src = d.img;
    imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = d.fallback; };
    imgEl.alt = d.name;
    document.getElementById('distGrowth').textContent = d.growth;
    document.getElementById('distRegion').textContent = d.region;
    document.getElementById('distName').textContent = d.name;
    document.getElementById('distDesc').textContent = d.desc;
    document.getElementById('distRate').textContent = d.rate;
    document.getElementById('distCount').textContent = d.count;
    document.getElementById('distAccess').textContent = d.access;
    document.getElementById('filterDistrictBtn').textContent = `View Estates in ${d.id}`;
  }

  islandPinsGroup.addEventListener('click', (e) => {
    const pin = e.target.closest('.map-pin');
    if (!pin) return;
    activeDistrictId = pin.dataset.distId;
    renderIslandMap();
  });
  islandPinsGroup.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const pin = e.target.closest('.map-pin');
      if (!pin) return;
      e.preventDefault();
      activeDistrictId = pin.dataset.distId;
      renderIslandMap();
    }
  });

  document.getElementById('filterDistrictBtn').addEventListener('click', () => {
    activeDistrict = activeDistrictId;
    activeCategory = 'all';
    document.getElementById('searchDistrict').value = activeDistrictId;
    renderEstates();
    document.getElementById('estates').scrollIntoView({ behavior: 'smooth' });
  });

  /* -------------------- DUAL-MODE LKR PAYMENT STUDIO -------------------- */
  let calcMode = 'developer';
  const calcPrice = document.getElementById('calcPrice');
  const calcDown = document.getElementById('calcDown');
  const calcYears = document.getElementById('calcYears');

  function updateCalculator() {
    const price = parseInt(calcPrice.value, 10);
    const downPct = parseInt(calcDown.value, 10);
    const downAmt = price * (downPct / 100);
    const principal = price - downAmt;

    document.getElementById('calcPriceVal').textContent = formatMoney(price);
    document.getElementById('calcDownVal').textContent = `${downPct}% (${formatMoney(downAmt)})`;

    let monthly = 0;
    let totalInterest = 0;

    if (calcMode === 'developer') {
      calcYears.disabled = true;
      document.getElementById('calcTenureLabel').textContent = 'Developer Plan Period';
      document.getElementById('calcYearsVal').textContent = '18 Months (0% Interest)';
      document.getElementById('calcModeBadge').textContent = '0% PLAN';
      monthly = principal / 18;
      totalInterest = 0;
    } else {
      calcYears.disabled = false;
      const years = parseInt(calcYears.value, 10);
      const r = 0.115 / 12; // 11.5% typical Sri Lankan bank home loan rate
      const n = years * 12;
      document.getElementById('calcTenureLabel').textContent = 'Bank Loan Tenure (11.5% p.a.)';
      document.getElementById('calcYearsVal').textContent = `${years} Years`;
      document.getElementById('calcModeBadge').textContent = 'BANK · 11.5%';
      monthly = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      totalInterest = monthly * n - principal;
    }

    const totalPayable = price + totalInterest;
    document.getElementById('calcMonthly').textContent = formatMoney(monthly);
    document.getElementById('calcFinanced').textContent = formatMoney(principal);
    document.getElementById('calcInterestTotal').textContent = totalInterest === 0 ? 'LKR 0 (0% Promo)' : formatMoney(totalInterest);
    document.getElementById('calcTotalPayable').textContent = formatMoney(totalPayable);

    // Update SVG Donut (circumference = 2 * pi * 86 ≈ 540)
    const C = 540;
    const totalFinancedPlusInt = principal + totalInterest;
    const principalRatio = totalFinancedPlusInt > 0 ? principal / totalFinancedPlusInt : 1;
    const interestRatio = 1 - principalRatio;

    document.getElementById('donutPrincipal').style.strokeDashoffset = C * (1 - principalRatio);
    document.getElementById('donutInterest').style.strokeDashoffset = C * (1 - interestRatio);
  }

  document.querySelectorAll('.plan-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.plan-toggle-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      calcMode = btn.dataset.plan;
      updateCalculator();
    });
  });

  [calcPrice, calcDown, calcYears].forEach((input) => input.addEventListener('input', updateCalculator));

  /* -------------------- CURRENCY SWITCHER -------------------- */
  document.querySelectorAll('.currency-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.currency-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentCurrency = btn.dataset.currency;
      document.querySelectorAll('[data-price-lkr]').forEach((el) => {
        el.textContent = formatMoney(parseInt(el.dataset.priceLkr, 10), true);
      });
      renderEstates();
      updatePlotInspector();
      updateCalculator();
    });
  });

  /* -------------------- BEFORE / AFTER TRANSFORMATION SLIDER -------------------- */
  const baSlider = document.getElementById('baSlider');
  const baBeforeLayer = document.getElementById('baBeforeLayer');
  const baDivider = document.getElementById('baDivider');
  let baDragging = false;

  function setBaPosition(pct) {
    const clamped = Math.max(5, Math.min(95, pct));
    baBeforeLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    baDivider.style.left = `${clamped}%`;
    baDivider.setAttribute('aria-valuenow', Math.round(clamped));
  }

  function handleBaPointer(clientX) {
    const rect = baSlider.getBoundingClientRect();
    setBaPosition(((clientX - rect.left) / rect.width) * 100);
  }

  baSlider.addEventListener('pointerdown', (e) => {
    baDragging = true;
    handleBaPointer(e.clientX);
  });
  window.addEventListener('pointermove', (e) => {
    if (baDragging) handleBaPointer(e.clientX);
  });
  window.addEventListener('pointerup', () => { baDragging = false; });

  baDivider.addEventListener('keydown', (e) => {
    const cur = parseFloat(baDivider.getAttribute('aria-valuenow') || '50');
    if (e.key === 'ArrowLeft') setBaPosition(cur - 5);
    if (e.key === 'ArrowRight') setBaPosition(cur + 5);
  });

  /* -------------------- QUICK VIEW, COMPARE & DRAWER MODALS -------------------- */
  const inquiryDrawer = document.getElementById('inquiryDrawer');
  const inquiryForm = document.getElementById('inquiryForm');
  const inquirySuccess = document.getElementById('inquirySuccess');

  function openInquiryDrawer(topic) {
    document.getElementById('drawerTitle').textContent = topic || 'Book Private Site Viewing';
    document.getElementById('inqTopic').value = topic || 'Private Site Viewing';
    inquiryForm.classList.remove('hidden');
    inquirySuccess.classList.add('hidden');
    inquiryDrawer.classList.remove('hidden');
  }

  document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => openInquiryDrawer(btn.dataset.openDrawer));
  });

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inqName').value.trim();
    const branch = document.getElementById('inqBranch').value;
    document.getElementById('inquirySuccessMsg').textContent =
      `Thank you, ${name}. Our senior land advisor at ${branch} will contact you within 15 minutes via WhatsApp & phone.`;
    inquiryForm.classList.add('hidden');
    inquirySuccess.classList.remove('hidden');
  });

  /* Estates Grid Delegation: Quick View & Compare */
  const compareDock = document.getElementById('compareDock');
  const compareCount = document.getElementById('compareCount');

  function updateCompareDock() {
    compareDock.classList.toggle('hidden', compareIds.length === 0);
    compareCount.textContent = `${compareIds.length} Estate${compareIds.length === 1 ? '' : 's'} Selected`;
  }

  estatesGrid.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('[data-quick-view]');
    if (qvBtn) {
      const item = ESTATES.find((x) => x.id === qvBtn.dataset.quickView);
      if (!item) return;
      const img = document.getElementById('qvImg');
      img.src = item.img;
      img.onerror = () => { img.onerror = null; img.src = item.fallbackImg; };
      img.alt = item.title;
      document.getElementById('qvBadge').textContent = item.badge;
      document.getElementById('qvLocation').textContent = item.address;
      document.getElementById('qvTitle').textContent = item.title;
      document.getElementById('qvDesc').textContent = item.desc;
      document.getElementById('qvSpecs').innerHTML = `
        <div class="qv-spec-item"><small>Pricing</small><strong>${formatMoney(item.priceLKR, true)} ${item.priceUnit}</strong></div>
        <div class="qv-spec-item"><small>Extent</small><strong>${item.extent}</strong></div>
        <div class="qv-spec-item"><small>Title Deed</small><strong>${item.deed}</strong></div>
        <div class="qv-spec-item"><small>Appreciation</small><strong>${item.appreciation}</strong></div>
      `;
      document.getElementById('qvBookBtn').onclick = () => {
        document.getElementById('quickViewModal').classList.add('hidden');
        openInquiryDrawer(`Private Viewing — ${item.title}`);
      };
      document.getElementById('qvTourBtn').onclick = () => {
        document.getElementById('quickViewModal').classList.add('hidden');
        openTourModal(item.title);
      };
      document.getElementById('quickViewModal').classList.remove('hidden');
      return;
    }

    const cmpBtn = e.target.closest('[data-compare-id]');
    if (cmpBtn) {
      const id = cmpBtn.dataset.compareId;
      if (compareIds.includes(id)) {
        compareIds = compareIds.filter((x) => x !== id);
      } else if (compareIds.length < 3) {
        compareIds.push(id);
      }
      renderEstates();
      updateCompareDock();
    }
  });

  document.getElementById('clearCompareBtn').addEventListener('click', () => {
    compareIds = [];
    renderEstates();
    updateCompareDock();
  });

  document.getElementById('openCompareModalBtn').addEventListener('click', () => {
    const items = ESTATES.filter((x) => compareIds.includes(x.id));
    if (!items.length) return;
    document.getElementById('compareTableWrap').innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Attribute</th>
            ${items.map((x) => `<th>${x.title}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr><td>District</td>${items.map((x) => `<td>${x.district}</td>`).join('')}</tr>
          <tr><td>Starting Price</td>${items.map((x) => `<td><strong>${formatMoney(x.priceLKR, true)}</strong> ${x.priceUnit}</td>`).join('')}</tr>
          <tr><td>Extent / Type</td>${items.map((x) => `<td>${x.extent}</td>`).join('')}</tr>
          <tr><td>Deed Status</td>${items.map((x) => `<td>${x.deed}</td>`).join('')}</tr>
          <tr><td>YoY Growth</td>${items.map((x) => `<td><strong style="color:#065f46">${x.appreciation}</strong></td>`).join('')}</tr>
        </tbody>
      </table>
    `;
    document.getElementById('compareModal').classList.remove('hidden');
  });

  /* -------------------- INTERACTIVE 360° PANORAMIC VIEWER -------------------- */
  const tourModal = document.getElementById('tourModal');
  const panoViewport = document.getElementById('panoViewport');
  const panoStrip = document.getElementById('panoStrip');
  const panoAngle = document.getElementById('panoAngle');
  let panoX = 0;
  let panoDrag = false;
  let panoStartX = 0;

  function openTourModal(title) {
    document.getElementById('tourTitle').textContent = `${title} — 360° Panoramic View`;
    tourModal.classList.remove('hidden');
  }
  document.getElementById('openHeroTour').addEventListener('click', () => openTourModal('The Ward Place Pavilion'));
  document.getElementById('openCutoutTour').addEventListener('click', () => openTourModal('Pelawatte Emerald Enclave'));

  panoViewport.addEventListener('pointerdown', (e) => {
    panoDrag = true;
    panoStartX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (!panoDrag) return;
    const dx = e.clientX - panoStartX;
    panoStartX = e.clientX;
    panoX += dx * 1.4;
    panoStrip.style.backgroundPosition = `${panoX}px center`;
    const deg = ((Math.round(-panoX / 4) % 360) + 360) % 360;
    panoAngle.textContent = `${deg}°`;
  });
  window.addEventListener('pointerup', () => { panoDrag = false; });

  /* Close Modals / Drawers via Button, Backdrop, or Escape */
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeModal).classList.add('hidden');
    });
  });

  [inquiryDrawer, document.getElementById('quickViewModal'), document.getElementById('compareModal'), tourModal].forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [inquiryDrawer, document.getElementById('quickViewModal'), document.getElementById('compareModal'), tourModal]
        .forEach((el) => el.classList.add('hidden'));
    }
  });

  /* -------------------- INITIALIZE ALL MODULES -------------------- */
  renderEstates();
  renderMasterplan();
  renderIslandMap();
  updateCalculator();
})();
