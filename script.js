"use strict";
// NAVBAR
const navbar = document.createElement('header');
navbar.className = 'navbar';
document.body.appendChild(navbar);

const btnMegaCours = document.createElement('button');
btnMegaCours.textContent = 'Cours';
navbar.appendChild(btnMegaCours);

const btnMegaRess = document.createElement('button');
btnMegaRess.textContent = 'Ressources';
navbar.appendChild(btnMegaRess);

const btnMegaAide = document.createElement('button');
btnMegaAide.textContent = 'Aide';
navbar.appendChild(btnMegaAide);

const title = document.createElement('span');
title.id = 'title';
title.textContent = 'Bienvenue,';
navbar.appendChild(title);

const btnMenu = document.createElement('button');
btnMenu.id = 'btnMenu';
btnMenu.textContent = 'Menu';
navbar.insertBefore(btnMenu, title);

const btnOpenModal = document.createElement('button');
btnOpenModal.id = 'btnOpenModal';
btnOpenModal.textContent = 'Ouvrir la modal';
navbar.appendChild(btnOpenModal);

// SIDEBAR MENU
const main = document.createElement('div');
main.className = 'main';
document.body.appendChild(main);

const sidebar = document.createElement('aside'); 
sidebar.className = 'sidebar';
sidebar.innerText = 'Menu';
main.appendChild(sidebar);

const content = document.createElement('section');
content.className = 'content';
main.appendChild(content);

btnMenu.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});
content.addEventListener('click', () => {
  sidebar.classList.remove('open');
});

// PLACEHOLDER SAISIR PRENOM
const btn = document.createElement('button');
btn.id = 'btnPrenom';
btn.innerHTML = 'Saisir le prénom';
content.appendChild(btn);

btn.addEventListener('click', () => {
  const prenom = window.prompt('Ton prénom ?');
  if (prenom && prenom.trim() !== '') {
    title.innerText = `Bienvenue, ${prenom.trim()}`;
  }
});

//OVERLAY
const overlay = document.createElement('div');
overlay.id = 'overlay';
overlay.classList.add('hidden');
document.body.appendChild(overlay);

//MODAL
const modal = document.createElement('div');
modal.id = 'modal';
modal.classList.add('hidden');
modal.textContent = 'Salut, choisi le langage qui t interesse !';
document.body.appendChild(modal);

const close = document.createElement('div');
close.id = 'btnClose';
close.textContent = 'X';
modal.appendChild(close);

btnOpenModal.addEventListener('click', () => {
  overlay.classList.remove('hidden');
  modal.classList.remove('hidden');
});

const hideModal = () => {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

// SCROLLTOTOP
const scrollToTop = document.createElement('div');
scrollToTop.id = 'scrolltotop';
scrollToTop.classList.add('hidden');
scrollToTop.textContent = '↑';
document.body.appendChild(scrollToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY >= 150) {
    scrollToTop.classList.remove('hidden');
  } else {
    scrollToTop.classList.add('hidden');
  }
});

scrollToTop.addEventListener('click', () => {
  document.querySelector('header').scrollIntoView({ behavior: 'smooth' });
});

// MEGA-MENU
const megaMenu = document.createElement('div');
megaMenu.id = 'megaMenu';
megaMenu.classList.add('hidden');
document.body.appendChild(megaMenu);

megaMenu.innerHTML = `
  <div class="mega-header">
    <h2>Mega Menu</h2>
    <button id="btnCloseMega">Fermer</button>
  </div>
  <div class="mega-grid">
    <div class="mega-card"><h3>HTML</h3><p>Révisions balises, sémantique.</p></div>
    <div class="mega-card"><h3>CSS</h3><p>Flex, Grid, responsive.</p></div>
    <div class="mega-card"><h3>JS</h3><p>DOM, events, fetch.</p></div>
    <div class="mega-card"><h3>PHP</h3><p>Formulaires, sessions, PRG.</p></div>
    <div class="mega-card"><h3>SQL</h3><p>CRUD, jointures, index.</p></div>
    <div class="mega-card"><h3>GIT</h3><p>Branches, merge, rebase…</p></div>
  </div>
`;

function openMega() {
  overlay.classList.remove('hidden');
  megaMenu.classList.remove('hidden');
}
function closeMega() {
  megaMenu.classList.add('hidden');
  overlay.classList.add('hidden');
}

btnMegaCours.addEventListener('click', openMega);
btnMegaRess.addEventListener('click', openMega);
btnMegaAide.addEventListener('click', openMega);
megaMenu.querySelector('#btnCloseMega').addEventListener('click', closeMega);
overlay.addEventListener('click', closeMega); 

// CARTES
const cardsDataOriginal = ["js", "php", "html", "css", "mysql", "sqlite", "figma", "git"];
let cardsData = [...cardsDataOriginal]; 
let clipboard = null;                    

const cardsSection = document.createElement('section');
cardsSection.id = 'cardsSection';
content.appendChild(cardsSection);

const controls = document.createElement('div');
controls.id = 'cardsControls';
cardsSection.appendChild(controls);

const inputSearch = document.createElement('input');
inputSearch.id = 'search';
inputSearch.placeholder = 'Rechercher un cours…';
controls.appendChild(inputSearch);

const btnShuffle = document.createElement('button');
btnShuffle.id = 'btnShuffle';
btnShuffle.textContent = 'Mélanger';
controls.appendChild(btnShuffle);

const btnSort = document.createElement('button');
btnSort.id = 'btnSort';
btnSort.textContent = 'Trier A→Z';
controls.appendChild(btnSort);

const cardsWrap = document.createElement('div');
cardsWrap.id = 'cards';
cardsSection.appendChild(cardsWrap);

const ctxMenu = document.createElement('div');
ctxMenu.id = 'ctxMenu';
ctxMenu.classList.add('hidden');
ctxMenu.innerHTML = `
  <div class="ctx-item" data-action="copy">Copier</div>
  <div class="ctx-item" data-action="cut">Couper</div>
  <div class="ctx-item" data-action="paste">Coller</div>
`;
document.body.appendChild(ctxMenu);

function renderCards(list) {
  cardsWrap.innerHTML = '';
  list.forEach((name, idx) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.textContent = name;
    card.dataset.index = String(idx);
    cardsWrap.appendChild(card);

    // Menu contextuel sur clic droit
    card.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
      // positionner le menu
      ctxMenu.style.left = ev.clientX + 'px';
      ctxMenu.style.top = ev.clientY + 'px';
      ctxMenu.classList.remove('hidden');
      // mémoriser la cible
      ctxMenu.dataset.targetIndex = card.dataset.index;
    });
  });
}
renderCards(cardsData);

// Recherche 
inputSearch.addEventListener('input', () => {
  const q = inputSearch.value.trim().toLowerCase();
  const filtered = cardsData.filter(n => n.toLowerCase().includes(q));
  renderCards(filtered);
});

// Mélange
btnShuffle.addEventListener('click', () => {
  // simple aléatoire acceptable en TP
  cardsData = [...cardsData].sort(() => Math.random() - 0.5);
  const q = inputSearch.value.trim().toLowerCase();
  const filtered = q ? cardsData.filter(n => n.toLowerCase().includes(q)) : cardsData;
  renderCards(filtered);
});

// Trier A→Z
btnSort.addEventListener('click', () => {
  cardsData = [...cardsData].sort((a,b) => a.localeCompare(b));
  const q = inputSearch.value.trim().toLowerCase();
  const filtered = q ? cardsData.filter(n => n.toLowerCase().includes(q)) : cardsData;
  renderCards(filtered);
});

// Actions du menu contextuel
ctxMenu.addEventListener('click', (ev) => {
  const action = ev.target.closest('.ctx-item')?.dataset.action;
  if (!action) return;

  const q = inputSearch.value.trim().toLowerCase();
  const currentList = q ? cardsData.filter(n => n.toLowerCase().includes(q)) : cardsData;

  // index affiché ≠ index dans cardsData si filtré
  const targetIndexShown = Number(ctxMenu.dataset.targetIndex ?? -1);
  const targetName = currentList[targetIndexShown];

  if (!targetName) { ctxMenu.classList.add('hidden'); return; }

  if (action === 'copy') {
    clipboard = targetName;

  } else if (action === 'cut') {
    clipboard = targetName;
    // retirer dans le tableau source
    const realIdx = cardsData.indexOf(targetName);
    if (realIdx !== -1) cardsData.splice(realIdx, 1);

  } else if (action === 'paste') {
    if (clipboard) {
      cardsData.push(clipboard);
      // vider le presse-papiers : clipboard = null;
    }
  }

  // re-render selon filtre courant
  const filtered = q ? cardsData.filter(n => n.toLowerCase().includes(q)) : cardsData;
  renderCards(filtered);
  ctxMenu.classList.add('hidden');
});

// Cacher le menu contextuel si on clique ailleurs / scroll 
window.addEventListener('click', () => ctxMenu.classList.add('hidden'));
window.addEventListener('scroll', () => ctxMenu.classList.add('hidden'));
window.addEventListener('resize', () => ctxMenu.classList.add('hidden'));