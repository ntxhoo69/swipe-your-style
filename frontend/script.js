// OutfitSwipe – Klick-Logik (nur Frontend, noch ohne Datenbank)

const card = document.querySelector('.outfit-card');
const counter = document.querySelector('.counter');
const hint = document.querySelector('.hint');
const rejectButton = document.querySelector('.action.reject');
const likeButton = document.querySelector('.action.like');
const filterButton = document.querySelector('.filter');
const types = document.querySelector('.types');
const image = card.querySelector('img');
const caption = card.querySelector('.caption');

// Beispieldaten, später kommen diese aus der Datenbank.
// Trage bei "image" deine Bild-Links ein.
const items = [
  { name: 'Pullover 1', type: 'Pullover', style: 'Casual', image: image.getAttribute('src') },
  { name: 'Pullover 2', type: 'Pullover', style: 'Minimalistisch', image: '' },
  { name: 'Hose 1', type: 'Hose', style: 'Business', image: '' },
  { name: 'Hose 2', type: 'Hose', style: 'Streetwear', image: '' },
  { name: 'Jacke 1', type: 'Jacke', style: 'Streetwear', image: '' },
  { name: 'Jacke 2', type: 'Jacke', style: 'Business', image: '' },
  { name: 'Shirt 1', type: 'Shirt', style: 'Casual', image: '' },
  { name: 'Kleid 1', type: 'Kleid', style: 'Minimalistisch', image: '' },
  { name: 'Schuhe 1', type: 'Schuhe', style: 'Casual', image: '' }
];

let selectedType = 'Alle Teile';
let selectedStyle = 'Alle';
let list = items;
let index = 0;
const favorites = new Set(); // wird beim Neuladen zurückgesetzt
let busy = false;

function show() {
  const item = list[index];
  rejectButton.disabled = likeButton.disabled = !item;
  const total = String(list.length).padStart(2, '0');
  counter.textContent = `${String(Math.min(index + 1, list.length)).padStart(2, '0')} / ${total}`;
  image.hidden = !item || !item.image;
  if (item && item.image) image.src = item.image;
  image.alt = item ? item.name : '';
  caption.textContent = item
    ? `${item.name} · ${item.style}`
    : list.length ? 'Alles angesehen!' : 'Keine Teile für diese Auswahl.';
}

function applyFilter() {
  list = items.filter(item =>
    (selectedType === 'Alle Teile' || item.type === selectedType) &&
    (selectedStyle === 'Alle' || item.style === selectedStyle));
  index = 0;
  hint.textContent = `${selectedType} · Stil: ${selectedStyle}`;
  show();
}

function decide(liked, startX = 0) {
  if (busy || !list[index]) return;
  busy = true;
  const direction = liked ? 1 : -1;
  const animation = card.animate(
    [
      { transform: `translateX(${startX}px)`, opacity: 1 },
      { transform: `translateX(${direction * 120}%) rotate(${direction * 12}deg)`, opacity: 0 }
    ],
    { duration: 300, easing: 'ease-in' }
  );
  card.style.transform = '';

  animation.onfinish = () => {
    if (liked) favorites.add(list[index].name);
    hint.textContent = liked ? `Gemerkt! Favoriten: ${favorites.size}` : 'Übersprungen.';
    index++;
    show();
    busy = false;
  };
}

likeButton.addEventListener('click', () => decide(true));
rejectButton.addEventListener('click', () => decide(false));

// Wischen mit Finger oder Maus
let dragStart = null;
image.draggable = false;

card.addEventListener('pointerdown', event => {
  if (busy || !list[index]) return;
  dragStart = event.clientX;
  card.setPointerCapture(event.pointerId);
});

card.addEventListener('pointermove', event => {
  if (dragStart === null) return;
  const x = event.clientX - dragStart;
  card.style.transform = `translateX(${x}px) rotate(${x / 25}deg)`;
});

card.addEventListener('pointerup', event => {
  if (dragStart === null) return;
  const x = event.clientX - dragStart;
  dragStart = null;
  if (Math.abs(x) > 90) decide(x > 0, x);
  else card.style.transform = '';
});

card.addEventListener('pointercancel', () => {
  dragStart = null;
  card.style.transform = '';
});

// Markiert in einer Navigation immer nur den angeklickten Link
function activateLinks(selector, className) {
  const links = document.querySelectorAll(selector);
  links.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      links.forEach(other => other.classList.remove(className));
      link.classList.add(className);
    });
  });
}

activateLinks('.categories a', 'active');
activateLinks('.bottom-nav a', 'selected');

// Stil-Kategorien
document.querySelectorAll('.categories a').forEach(link => {
  link.addEventListener('click', () => {
    selectedStyle = link.textContent;
    applyFilter();
  });
});

// Menü oben rechts öffnen und schließen
filterButton.addEventListener('click', () => {
  types.hidden = !types.hidden;
  filterButton.setAttribute('aria-expanded', !types.hidden);
});

// Kleidungsart wählen
types.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    types.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    selectedType = button.textContent;
    types.hidden = true;
    filterButton.setAttribute('aria-expanded', false);
    applyFilter();
  });
});

show();
