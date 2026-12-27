const CARS = [
  {
    id: 0,
    name: "VW Golf 8 R-Line",
    category: "Sedan",
    badge: "Featured",
    basePrice: 24900,
    year: "2022",
    km: "38,000 km",
    gearbox: "DSG Auto",
    engine: "1.5 eTSI (150 HP)",
    images: ["Car-1.jpeg", "Car-2.jpeg"],
    shortDesc: "IQ.Light LED Matrix headlights, Digital Cockpit Pro, and R-Line sport seats.",
    colors: [
      { name: "Factory Blue", hex: "#1E3A8A", price: 0, filter: "none" },
      { name: "Satin Black", hex: "#18181B", price: 900, filter: "brightness(0.65) contrast(1.25)" },
      { name: "Tornado Red", hex: "#DC2626", price: 1100, filter: "hue-rotate(140deg) saturate(1.5)" }
    ],
    tunings: [
      { name: "Stock (150 HP)", price: 0 },
      { name: "Stage 1 Tune (185 HP)", price: 450 },
      { name: "R Sport Exhaust", price: 850 }
    ],
    extras: [
      { name: "18\" Factory Wheels", price: 0 },
      { name: "19\" Pretoria Wheels", price: 1200 },
      { name: "24-Month Warranty", price: 600 }
    ]
  },
  {
    id: 1,
    name: "Volvo S60 T5 R-Design",
    category: "Sedan",
    badge: "Under $30,000",
    basePrice: 19500,
    year: "2018",
    km: "74,000 km",
    gearbox: "Geartronic Auto",
    engine: "2.0 Turbo (250 HP)",
    images: ["Car-2.jpeg", "Car-1.jpeg"],
    shortDesc: "Glass sunroof, R-Design leather interior, and adaptive cruise control.",
    colors: [
      { name: "Rebel Blue", hex: "#2563EB", price: 0, filter: "none" },
      { name: "Onyx Black", hex: "#09090B", price: 950, filter: "brightness(0.65) contrast(1.25)" },
      { name: "Emerald Green", hex: "#059669", price: 1150, filter: "hue-rotate(280deg) saturate(1.3)" }
    ],
    tunings: [
      { name: "Stock T5 (250 HP)", price: 0 },
      { name: "Polestar (275 HP)", price: 650 },
      { name: "Carbon Body Kit", price: 950 }
    ],
    extras: [
      { name: "Standard Package", price: 0 },
      { name: "Winter Wheel Set", price: 800 }
    ]
  },
  {
    id: 2,
    name: "BMW X3 M50 xDrive",
    category: "SUV",
    badge: "New 2025",
    basePrice: 64800,
    year: "2025",
    km: "9,500 km",
    gearbox: "Steptronic Sport",
    engine: "3.0 Hybrid AWD (398 HP)",
    images: ["Car-3.jpeg", "Car-6.jpeg"],
    shortDesc: "Curved Display, Harman Kardon sound, 360° cameras, and panoramic roof.",
    colors: [
      { name: "Dune White", hex: "#E5E5E0", price: 0, filter: "none" },
      { name: "Sapphire Black", hex: "#18181B", price: 1400, filter: "brightness(0.55) contrast(1.3)" },
      { name: "Tanzanite Blue", hex: "#1E3A8A", price: 1600, filter: "sepia(0.8) hue-rotate(190deg) saturate(2)" }
    ],
    tunings: [
      { name: "M50 Stock (398 HP)", price: 0 },
      { name: "M Sport Exhaust", price: 1800 },
      { name: "Carbon Exterior Pack", price: 2200 }
    ],
    extras: [
      { name: "20\" M Wheels", price: 0 },
      { name: "21\" Forged Wheels", price: 1900 }
    ]
  },
  {
    id: 3,
    name: "Koenigsegg Regera",
    category: "SUV",
    badge: "Hypercar 1500 HP",
    basePrice: 1850000,
    year: "2021",
    km: "1,200 km",
    gearbox: "Direct Drive",
    engine: "5.0 V8 Twin-Turbo Hybrid",
    images: ["Car-4.jpeg", "Car-5.jpeg"],
    shortDesc: "Full carbon fiber body, active aero, and 1,500 HP hybrid powertrain.",
    colors: [
      { name: "Silver & Carbon", hex: "#94A3B8", price: 0, filter: "none" },
      { name: "Exposed Black Carbon", hex: "#09090B", price: 15000, filter: "brightness(0.6) contrast(1.3)" },
      { name: "Imperial Blue", hex: "#1D4ED8", price: 18000, filter: "sepia(0.7) hue-rotate(195deg) saturate(2.5)" }
    ],
    tunings: [
      { name: "Factory 1500 HP", price: 0 },
      { name: "Ghost Aero Package", price: 45000 }
    ],
    extras: [
      { name: "Tresex Carbon Wheels", price: 0 },
      { name: "Custom Alcantara Trim", price: 12000 }
    ]
  },
  {
    id: 4,
    name: "Porsche Carrera GT",
    category: "Sedan",
    badge: "V10 Collector",
    basePrice: 1250000,
    year: "2005",
    km: "8,400 km",
    gearbox: "6-Speed Manual",
    engine: "5.7L V10 Aspirated (612 HP)",
    images: ["Car-5.jpeg", "Car-4.jpeg"],
    shortDesc: "Motorsport V10 engine, ceramic clutch, and carbon monocoque chassis.",
    colors: [
      { name: "GT Silver Original", hex: "#CBD5E1", price: 0, filter: "none" },
      { name: "Basalt Black", hex: "#18181B", price: 12000, filter: "brightness(0.55) contrast(1.3)" },
      { name: "Fayence Yellow", hex: "#EAB308", price: 14000, filter: "sepia(0.8) saturate(2.5)" }
    ],
    tunings: [
      { name: "Stock V10 (612 HP)", price: 0 },
      { name: "Titanium Exhaust", price: 9500 }
    ],
    extras: [
      { name: "Original Luggage Set", price: 0 },
      { name: "Full Body PPF Film", price: 4500 }
    ]
  },
  {
    id: 5,
    name: "Jaguar XE R-Dynamic",
    category: "Sedan",
    badge: "Under $30,000",
    basePrice: 26800,
    year: "2021",
    km: "46,000 km",
    gearbox: "8-Speed Auto",
    engine: "2.0 Turbo (250 HP)",
    images: ["Car-6.jpeg", "Car-2.jpeg"],
    shortDesc: "R-Dynamic sport pack, Meridian audio, and perforated leather seats.",
    colors: [
      { name: "Firenze Red Original", hex: "#B91C1C", price: 0, filter: "none" },
      { name: "Santorini Black", hex: "#18181B", price: 950, filter: "brightness(0.6) contrast(1.3)" },
      { name: "Caesium Blue", hex: "#2563EB", price: 1100, filter: "hue-rotate(220deg) saturate(1.4)" }
    ],
    tunings: [
      { name: "Stock P250 (250 HP)", price: 0 },
      { name: "Stage 1 Tune (290 HP)", price: 550 },
      { name: "Exterior Black Pack", price: 700 }
    ],
    extras: [
      { name: "18\" Alloy Wheels", price: 0 },
      { name: "19\" Gloss Black Wheels", price: 1150 }
    ]
  }
];
let currentCar = CARS[0];
let selColor = 0, selTuning = 0, selExtra = 0;
let currentBookingText = "";

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + pageId);
  if (navEl) navEl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function createCarCardHTML(car) {
  return `
    <div class="car-card" onclick="openCarDetail(${car.id})">
      <div class="car-thumb">
        <span class="car-badge">${car.badge}</span>
        <img src="${car.images[0]}" alt="${car.name}">
      </div>
      <div class="car-body">
        <div style="color:var(--primary); font-size:12px;">★★★★★</div>
        <div class="car-title">${car.name}</div>
        <div class="car-meta">${car.year} • ${car.km} • ${car.gearbox}</div>
        <div class="car-footer">
          <span class="car-price">$${car.basePrice.toLocaleString()}</span>
          <span style="font-size:12px; font-weight:700; color:var(--primary);">Configure →</span>
        </div>
      </div>
    </div>
  `;
}

function renderCatalog(filter) {
  let filtered = CARS;
  if (filter === 'Sedan') filtered = CARS.filter(c => c.category === 'Sedan');
  if (filter === 'SUV') filtered = CARS.filter(c => c.category === 'SUV');
  if (filter === 'Under30') filtered = CARS.filter(c => c.basePrice < 30000);
  document.getElementById('catalog-count').innerText = filtered.length;
  document.getElementById('catalog-cars-grid').innerHTML = filtered.map(createCarCardHTML).join('');
}

function filterAndGo(cat) {
  renderCatalog(cat);
  showPage('catalog');
}

function openCarDetail(id) {
  currentCar = CARS[id];
  selColor = 0; selTuning = 0; selExtra = 0;

  document.getElementById('detail-title').innerText = currentCar.name;
  document.getElementById('detail-short-desc').innerText = currentCar.shortDesc;

  const mainImg = document.getElementById('detail-main-img');
  mainImg.src = currentCar.images[0];
  mainImg.style.filter = "none";
  document.getElementById('selected-color-label').innerText = `Color: ${currentCar.colors[0].name}`;

  document.getElementById('detail-thumbs').innerHTML = currentCar.images.map((img, idx) =>
    `<img src="${img}" class="${idx === 0 ? 'active' : ''}" onclick="changePhoto('${img}', this)">`
  ).join('');

  document.getElementById('config-colors').innerHTML = currentCar.colors.map((c, idx) =>
    `<div class="color-dot ${idx === 0 ? 'active' : ''}" style="background:${c.hex};" title="${c.name}" onclick="selectColor(${idx}, this)"></div>`
  ).join('');

  document.getElementById('config-tuning').innerHTML = currentCar.tunings.map((t, idx) =>
    `<button class="pill-btn ${idx === 0 ? 'active' : ''}" onclick="selectTuning(${idx}, this)">${t.name} ${t.price > 0 ? '(+$' + t.price.toLocaleString() + ')' : ''}</button>`
  ).join('');

  document.getElementById('config-extras').innerHTML = currentCar.extras.map((e, idx) =>
    `<button class="pill-btn ${idx === 0 ? 'active' : ''}" onclick="selectExtra(${idx}, this)">${e.name} ${e.price > 0 ? '(+$' + e.price.toLocaleString() + ')' : ''}</button>`
  ).join('');

  document.getElementById('detail-specs-table').innerHTML = `
    <tr><td>Year</td><td><strong>${currentCar.year}</strong></td></tr>
    <tr><td>Mileage</td><td><strong>${currentCar.km}</strong></td></tr>
    <tr><td>Engine</td><td><strong>${currentCar.engine}</strong></td></tr>
    <tr><td>Transmission</td><td><strong>${currentCar.gearbox}</strong></td></tr>
  `;

  updateConfiguredPrice();
  showPage('detail');
}

function changePhoto(src, el) {
  document.getElementById('detail-main-img').src = src;
  document.querySelectorAll('#detail-thumbs img').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
}

function selectColor(idx, el) {
  selColor = idx;
  document.querySelectorAll('#config-colors .color-dot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
  const c = currentCar.colors[idx];
  document.getElementById('detail-main-img').style.filter = c.filter;
  document.getElementById('selected-color-label').innerText = `Color: ${c.name}`;
  updateConfiguredPrice();
}

function selectTuning(idx, el) {
  selTuning = idx;
  document.querySelectorAll('#config-tuning .pill-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  updateConfiguredPrice();
}

function selectExtra(idx, el) {
  selExtra = idx;
  document.querySelectorAll('#config-extras .pill-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  updateConfiguredPrice();
}

function updateConfiguredPrice() {
  const total = currentCar.basePrice + currentCar.colors[selColor].price + currentCar.tunings[selTuning].price + currentCar.extras[selExtra].price;
  document.getElementById('detail-price').innerText = `$${total.toLocaleString()}`;
}

function bookConfiguredCar() {
  const text = `${currentCar.name} | Color: ${currentCar.colors[selColor].name} | Tuning: ${currentCar.tunings[selTuning].name} | Option: ${currentCar.extras[selExtra].name} | Total: ${document.getElementById('detail-price').innerText}`;
  openBookingModal(text);
}

function openBookingModal(summary) {
  currentBookingText = summary;
  document.getElementById('modal-summary').innerText = summary;
  document.getElementById('booking-modal').classList.add('open');
}

function closeBookingModal() {
  document.getElementById('booking-modal').classList.remove('open');
}

function sendToWhatsApp() {
  const name = document.getElementById('client-name').value || "Client";
  const phone = document.getElementById('client-phone').value || "";
  const msg = encodeURIComponent(`Hello Elite Motors! I'm ${name} (${phone}). Reservation: ${currentBookingText}`);
  window.open("https://wa.me" + msg, "_blank");
  closeBookingModal();
}

document.getElementById('home-cars-grid').innerHTML = CARS.map(createCarCardHTML).join('');
renderCatalog('All');
