// Car-vroom — site logic
(function () {
  'use strict';

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Resolve cars.json URL relative to this script
  const carsUrl = new URL('cars.json', document.baseURI).href;

  function fetchCars() {
    return fetch(carsUrl).then((r) => {
      if (!r.ok) throw new Error('Failed to load cars');
      return r.json();
    });
  }

  function fmtPrice(p) {
    return p + ' <small>MAD /day</small>';
  }

  function carCard(car) {
    const img = car.image ? `style="background-image:url('${car.image}')"` : '';
    return `
      <article class="car-card">
        <a href="car.html?id=${car.id}" class="car-image" ${img}>
          <span class="badge">${(car.specs && car.specs.brand) || ''}</span>
        </a>
        <div class="car-body">
          <h3 class="car-name">${car.name}</h3>
          <p class="car-desc">${car.description || ''}</p>
          <div class="car-meta">
            ${car.specs && car.specs.transmission ? `<span>${car.specs.transmission}</span>` : ''}
            ${car.specs && car.specs.fuel ? `<span>${car.specs.fuel}</span>` : ''}
            ${car.specs && car.specs.year ? `<span>${car.specs.year}</span>` : ''}
          </div>
          <div class="car-foot">
            <div class="car-price">${fmtPrice(car.price_per_day)}</div>
            <a href="car.html?id=${car.id}" class="btn btn-ghost" style="padding:8px 16px;font-size:13px;">Details →</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderError(container, msg) {
    container.innerHTML = `<p class="muted center" style="grid-column:1/-1;padding:40px;">${msg}</p>`;
  }

  // ---------- HOME: featured cars ----------
  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    fetchCars()
      .then((cars) => {
        const featured = cars.slice(0, 3);
        featuredGrid.innerHTML = featured.map(carCard).join('');
      })
      .catch(() => renderError(featuredGrid, 'Could not load cars. Make sure cars.json is reachable (run via a web server or GitHub Pages).'));
  }

  // ---------- CATALOG ----------
  const carsGrid = document.getElementById('cars-grid');
  if (carsGrid) {
    const search = document.getElementById('search');
    const brandFilter = document.getElementById('filter-brand');
    const sortFilter = document.getElementById('filter-sort');
    const empty = document.getElementById('empty');
    let allCars = [];

    function render() {
      const q = (search.value || '').trim().toLowerCase();
      const brand = brandFilter.value;
      let list = allCars.filter((c) => {
        const text = (c.name + ' ' + ((c.specs && c.specs.brand) || '')).toLowerCase();
        const matchQ = !q || text.includes(q);
        const matchB = !brand || (c.specs && c.specs.brand === brand);
        return matchQ && matchB;
      });

      switch (sortFilter.value) {
        case 'price-asc': list.sort((a, b) => a.price_per_day - b.price_per_day); break;
        case 'price-desc': list.sort((a, b) => b.price_per_day - a.price_per_day); break;
        case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
      }

      carsGrid.innerHTML = list.map(carCard).join('');
      empty.classList.toggle('hidden', list.length > 0);
    }

    fetchCars()
      .then((cars) => {
        allCars = cars;
        const brands = [...new Set(cars.map((c) => c.specs && c.specs.brand).filter(Boolean))].sort();
        brandFilter.innerHTML = '<option value="">All brands</option>' + brands.map((b) => `<option value="${b}">${b}</option>`).join('');
        render();
        [search, brandFilter, sortFilter].forEach((el) => el.addEventListener('input', render));
      })
      .catch(() => renderError(carsGrid, 'Could not load cars. Make sure cars.json is reachable (run via a web server or GitHub Pages).'));
  }

  // ---------- DETAILS PAGE ----------
  const detailContent = document.getElementById('detail-content');
  if (detailContent) {
    const id = parseInt(new URLSearchParams(location.search).get('id'), 10);

    fetchCars()
      .then((cars) => {
        const car = cars.find((c) => c.id === id);
        if (!car) {
          detailContent.innerHTML = '<p class="muted center" style="padding:60px;">Car not found.</p>';
          return;
        }
        document.title = car.name + ' — Car-vroom';

        const images = [car.image, ...(car.images || [])].filter(Boolean);
        const uniqueImages = [...new Set(images)];

        detailContent.innerHTML = `
          <div class="detail-grid">
            <div class="gallery">
              <div class="main-image" id="main-image" style="background-image:url('${uniqueImages[0] || ''}')"></div>
              <div class="thumbs">
                ${uniqueImages.map((src, i) => `<div class="thumb ${i === 0 ? 'active' : ''}" data-src="${src}" style="background-image:url('${src}')"></div>`).join('')}
              </div>
            </div>
            <div class="detail-info">
              <p class="eyebrow">${(car.specs && car.specs.brand) || ''}</p>
              <h1>${car.name}</h1>
              <div class="detail-price">${car.price_per_day} <small>MAD /day</small></div>
              <p class="detail-desc">${car.description || ''}</p>
              <div class="specs">
                <h3>Specifications</h3>
                <div class="specs-grid">
                  ${Object.entries(car.specs || {}).map(([k, v]) => `<div class="spec-item"><strong>${k.charAt(0).toUpperCase() + k.slice(1)}</strong><span>${v}</span></div>`).join('')}
                </div>
              </div>
              <button class="btn btn-primary full" id="open-booking">Book this car</button>
            </div>
          </div>
        `;

        // Gallery thumbs
        const mainImage = document.getElementById('main-image');
        document.querySelectorAll('.thumb').forEach((t) => {
          t.addEventListener('click', () => {
            document.querySelectorAll('.thumb').forEach((x) => x.classList.remove('active'));
            t.classList.add('active');
            mainImage.style.backgroundImage = `url('${t.dataset.src}')`;
          });
        });

        // Booking modal
        const modal = document.getElementById('booking-modal');
        const openBtn = document.getElementById('open-booking');
        const closeBtn = document.getElementById('modal-close');
        const form = document.getElementById('booking-form');
        const nameLine = document.getElementById('booking-car-name');
        const summary = document.getElementById('booking-summary');
        const success = document.getElementById('booking-success');

        nameLine.textContent = `${car.name} · ${car.price_per_day} MAD/day`;

        function openModal() {
          modal.classList.remove('hidden');
          form.classList.remove('hidden');
          success.classList.add('hidden');
          form.reset();
          summary.textContent = '';
        }
        function closeModal() { modal.classList.add('hidden'); }

        openBtn.addEventListener('click', openModal);
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

        form.addEventListener('input', () => {
          const start = form.start.value;
          const end = form.end.value;
          if (start && end) {
            const days = Math.max(1, Math.ceil((new Date(end) - new Date(start)) / 86400000));
            summary.textContent = `${days} day${days > 1 ? 's' : ''} × ${car.price_per_day} MAD = ${days * car.price_per_day} MAD`;
          } else {
            summary.textContent = '';
          }
        });

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const data = {
            carId: car.id,
            carName: car.name,
            name: form.name.value,
            phone: form.phone.value,
            start: form.start.value,
            end: form.end.value,
            createdAt: new Date().toISOString(),
          };
          try {
            const existing = JSON.parse(localStorage.getItem('carvroom_bookings') || '[]');
            existing.push(data);
            localStorage.setItem('carvroom_bookings', JSON.stringify(existing));
          } catch (_) {}
          form.classList.add('hidden');
          success.classList.remove('hidden');
        });
      })
      .catch(() => renderError(detailContent, 'Could not load car details.'));
  }

  // ---------- CONTACT FORM ----------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('contact-success').classList.remove('hidden');
      contactForm.reset();
    });
  }
})();
