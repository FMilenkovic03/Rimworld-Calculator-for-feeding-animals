/* ── State ── */
const counts = {};
ANIMALS.forEach(a => counts[a.id] = 0);
let seasonMult = 1.0;
let activeSeasonBtn = null;

/* ── Init ── */
function init() {
  buildAnimalList();
  // Set default season (Printemps)
  const firstBtn = document.querySelector('.season-btn');
  if (firstBtn) {
    activeSeasonBtn = firstBtn;
    firstBtn.classList.add('active');
  }
  update();
}

/* ── Build animal list ── */
function buildAnimalList(filter = '') {
  const list = document.getElementById('animalList');
  list.innerHTML = '';

  const filtered = ANIMALS.filter(a =>
    a.name.toLowerCase().includes(filter.toLowerCase()) ||
    a.category.toLowerCase().includes(filter.toLowerCase())
  );

  let lastCat = null;
  filtered.forEach(a => {
    if (a.category !== lastCat) {
      const sep = document.createElement('div');
      sep.style.cssText = 'padding: 8px 16px 4px; font-family: var(--font-mono); font-size: 9px; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.12em; border-top: 1px solid var(--border); background: var(--bg3);';
      sep.textContent = '─ ' + a.category;
      list.appendChild(sep);
      lastCat = a.category;
    }

    const row = document.createElement('div');
    row.className = 'animal-row' + (counts[a.id] > 0 ? ' has-count' : '');
    row.id = 'row_' + a.id;
    row.innerHTML = `
      <span class="animal-emoji">${a.emoji}</span>
      <div class="animal-info">
        <div class="animal-name">${a.name}</div>
        <div class="animal-meta">${a.nutDay.toFixed(2)} nut/j · ${a.note}</div>
      </div>
      <div class="counter">
        <button class="c-btn" onclick="change('${a.id}', -1)">−</button>
        <span class="c-val${counts[a.id] > 0 ? ' nonzero' : ''}" id="val_${a.id}">${counts[a.id]}</span>
        <button class="c-btn" onclick="change('${a.id}', 1)">+</button>
      </div>`;
    list.appendChild(row);
  });

  if (filtered.length === 0) {
    const msg = document.createElement('div');
    msg.className = 'empty-state';
    msg.textContent = 'Aucun animal correspondant.';
    list.appendChild(msg);
  }
}

/* ── Filter ── */
function filterAnimals() {
  buildAnimalList(document.getElementById('animalSearch').value);
}

/* ── Change count ── */
function change(id, delta) {
  counts[id] = Math.max(0, counts[id] + delta);
  const valEl = document.getElementById('val_' + id);
  const rowEl = document.getElementById('row_' + id);
  if (valEl) {
    valEl.textContent = counts[id];
    valEl.className = 'c-val' + (counts[id] > 0 ? ' nonzero' : '');
  }
  if (rowEl) {
    rowEl.className = 'animal-row' + (counts[id] > 0 ? ' has-count' : '');
  }
  update();
}

/* ── Season ── */
function setSeason(btn) {
  document.querySelectorAll('.season-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  seasonMult = parseFloat(btn.dataset.mult);
  update();
}

/* ── Reset ── */
function resetAll() {
  ANIMALS.forEach(a => { counts[a.id] = 0; });
  buildAnimalList(document.getElementById('animalSearch').value);
  update();
}

/* ── Main update ── */
function update() {
  const fertility = parseFloat(document.getElementById('fertility').value) / 100;
  const buffer = parseFloat(document.getElementById('buffer').value) / 100;

  document.getElementById('fertilityVal').textContent = Math.round(fertility * 100) + '%';
  document.getElementById('bufferVal').textContent = '+' + Math.round(buffer * 100) + '%';

  // Totals
  let totalNut = 0;
  let totalAnimals = 0;
  ANIMALS.forEach(a => {
    totalNut += counts[a.id] * a.nutDay;
    totalAnimals += counts[a.id];
  });

  const nutWithBuffer = totalNut * (1 + buffer);

  document.getElementById('totalAnimals').textContent = totalAnimals;
  document.getElementById('sumNut').textContent = totalNut.toFixed(2);
  document.getElementById('sumNutBuf').textContent = nutWithBuffer.toFixed(2);
  document.getElementById('sumAnimals').textContent = totalAnimals;

  // Plants
  const section = document.getElementById('plantResults');
  if (totalNut === 0) {
    section.innerHTML = '<div class="empty-state">Aucun animal sélectionné.<br>Ajoute des animaux pour voir les recommandations.</div>';
    return;
  }

  // Calculate nut/day per plant for each crop
  const results = PLANTS.map(p => {
    const effectiveGrowDays = seasonMult > 0 ? p.growDays / (fertility * seasonMult) : Infinity;
    const nutPerDay = seasonMult > 0 ? p.nutHarvest / effectiveGrowDays : 0;
    const plantsNeeded = nutPerDay > 0 ? Math.ceil(nutWithBuffer / nutPerDay) : Infinity;
    return { ...p, nutPerDay, plantsNeeded, effectiveGrowDays };
  });

  // Find best (least plants, finite)
  const finite = results.filter(r => isFinite(r.plantsNeeded));
  const best = finite.length > 0 ? finite.reduce((a, b) => a.plantsNeeded < b.plantsNeeded ? a : b) : null;

  section.innerHTML = '';
  results.forEach(p => {
    const impossible = !isFinite(p.plantsNeeded);
    const isBest = best && p.id === best.id;

    const card = document.createElement('div');
    card.className = 'plant-card' + (isBest ? ' best' : '') + (impossible ? ' impossible' : '');

    const detailParts = [
      `${p.nutHarvest} nut/récolte`,
      `pousse en ${p.growDays}j (×${fertility.toFixed(1)}×${seasonMult.toFixed(1)})`,
      `→ ${isFinite(p.nutPerDay) ? p.nutPerDay.toFixed(2) : '0.00'} nut/j/plant`,
    ];

    card.innerHTML = `
      <span class="plant-emoji">${p.emoji}</span>
      <div class="plant-name">${p.name}</div>
      <div class="plant-count-wrap">
        <div class="plant-count">${impossible ? '∞' : p.plantsNeeded}</div>
        <div class="plant-count-label">plantes</div>
      </div>
      <div class="plant-details">${detailParts.map(d => `<span>${d}</span>`).join('')}</div>`;

    section.appendChild(card);
  });
}

/* ── Start ── */
document.addEventListener('DOMContentLoaded', init);