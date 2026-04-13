// ===== RAT MOTORS — Shared JS =====

// Mobile menu toggle
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// Car card HTML generator — links to detail.html
function carCard(car) {
  return `<div class="car-card" onclick="window.location.href='detail.html?id=${car.id}'">
    <div class="card-img-wrap">
      <img src="${car.img}" alt="${car.make} ${car.model}" loading="lazy">
      <div class="card-badge ${car.condition==='Used'?'used':''}">${car.condition}</div>
      <div class="card-fav" onclick="event.stopPropagation();toggleFav(this)">♡</div>
    </div>
    <div class="card-body">
      <div class="card-make">${car.make}</div>
      <div class="card-name">${car.model}</div>
      <div class="card-specs">
        <span class="spec-tag">${car.year}</span>
        <span class="spec-tag">${car.fuel}</span>
        <span class="spec-tag">${car.transmission}</span>
        ${car.mileage > 0 ? `<span class="spec-tag">${(car.mileage/1000).toFixed(0)}k km</span>` : '<span class="spec-tag">Brand New</span>'}
      </div>
      <div class="card-footer">
        <div>
          <div class="card-price">₹${(car.price/100000).toFixed(1)}L</div>
          <div class="card-emi">EMI from ₹${Math.round(car.price*0.02/1000)}k/mo</div>
        </div>
        <button class="btn-details">Details →</button>
      </div>
    </div>
  </div>`;
}

function toggleFav(el) {
  el.classList.toggle('liked');
  el.textContent = el.classList.contains('liked') ? '♥' : '♡';
}

// Hero carousel (homepage only)
let slideIdx = 0;
function goSlide(i) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  if(!slides.length) return;
  slides.forEach((s,j) => s.classList.toggle('active', j===i));
  dots.forEach((d,j)   => d.classList.toggle('active', j===i));
  slideIdx = i;
}
if(document.querySelector('.slide')) {
  setInterval(() => goSlide((slideIdx+1) % 3), 5000);
}
