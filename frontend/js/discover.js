// Discover: Outfits swipen (nur Frontend, noch ohne Backend)
// Rechts wischen oder Herz = merken, links wischen oder ✕ = verwerfen.

// Beispieldaten aus dem Mockup. Später kommen die Outfits vom Backend
// (Empfehlungsalgorithmus, UC06). Das erste Bild ist jeweils das ganze Outfit.
const outfits = [
  {
    name: 'Casual Denim Look', preis: '139 €',
    bilder: [
      { src: 'bilder/outfits/casual-denim-look.jpg', alt: 'Casual Denim Look' },
      { src: 'bilder/outfits/casual-denim-crop-tshirt.jpg', alt: 'Crop T-Shirt' },
      { src: 'bilder/outfits/casual-denim-baggy-jeans.jpg', alt: 'Baggy Jeans' },
      { src: 'bilder/outfits/casual-denim-sneaker.jpg', alt: 'Weiße Sneaker' }
    ]
  }
];

const SCHWELLE = 90;        // so weit (px) muss gewischt werden, damit es zählt
const ANIMATION_MS = 260;   // Dauer, bis die Karte rausgeflogen ist

const karte = document.getElementById('karte-aktuell');
const naechsteKarte = document.getElementById('karte-naechste');
const stempelMerken = karte.querySelector('.karte__stempel--merken');
const stempelVerwerfen = karte.querySelector('.karte__stempel--verwerfen');
const leer = document.getElementById('stapel-leer');
const zusammenfassung = document.getElementById('stapel-zusammenfassung');
const buttonMerken = document.getElementById('merken');
const buttonVerwerfen = document.getElementById('verwerfen');

let position = 0;      // Index des aktuellen Outfits
let gemerkt = 0;       // Anzahl gemerkter Outfits in dieser Runde
let fliegt = false;    // true, solange eine Karte rausfliegt

const zweistellig = (zahl) => String(zahl).padStart(2, '0');

// Name, Preis, Bild und Zähler in eine Karte schreiben
function karteFuellen(element, outfit, nummer) {
  const bild = element.querySelector('.karte__bild');
  bild.src = outfit.bilder[0].src;
  if (element === karte) bild.alt = outfit.name;
  element.querySelector('.karte__name').textContent = outfit.name;
  element.querySelector('.karte__preis').textContent = outfit.preis;
  element.querySelector('.karte__zaehler').textContent =
    zweistellig(nummer) + ' / ' + zweistellig(outfits.length);
}

function anzeigen() {
  const istLeer = position >= outfits.length;

  karte.hidden = istLeer;
  naechsteKarte.hidden = position + 1 >= outfits.length;
  leer.hidden = !istLeer;
  buttonMerken.disabled = istLeer;
  buttonVerwerfen.disabled = istLeer;

  if (!istLeer) karteFuellen(karte, outfits[position], position + 1);
  if (!naechsteKarte.hidden) karteFuellen(naechsteKarte, outfits[position + 1], position + 2);

  if (istLeer) {
    zusammenfassung.textContent = gemerkt === 0
      ? 'Diesmal war nichts dabei. Schau später nochmal vorbei.'
      : 'Du hast ' + gemerkt + ' von ' + outfits.length + ' Outfits gemerkt.';
  }
}

// Karte entsprechend der Wischstrecke verschieben, Stempel einblenden
function verschieben(dx, mitAnimation) {
  const zug = Math.min(1, Math.abs(dx) / 110);
  const dauer = mitAnimation ? 'transform 0.25s ease-out' : 'none';
  karte.style.transition = dauer;
  naechsteKarte.style.transition = dauer;
  karte.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 26 + 'deg)';
  naechsteKarte.style.transform = 'scale(' + (0.94 + 0.06 * zug) + ')';
  stempelMerken.style.opacity = dx > 0 ? zug : 0;
  stempelVerwerfen.style.opacity = dx < 0 ? zug : 0;
}

function zuruecksetzen() {
  karte.style.transition = 'none';
  naechsteKarte.style.transition = 'none';
  karte.style.transform = '';
  naechsteKarte.style.transform = '';
  stempelMerken.style.opacity = 0;
  stempelVerwerfen.style.opacity = 0;
}

// richtung: 1 = merken (rechts), -1 = verwerfen (links)
function swipen(richtung) {
  if (fliegt || position >= outfits.length) return;
  fliegt = true;
  verschieben(richtung * (window.innerWidth + 200), true);

  setTimeout(() => {
    if (richtung > 0) gemerkt++;
    // Später: Swipe ans Backend senden (nur mit Einwilligung, F10)
    // und gemerkte Outfits zu den Favoriten hinzufügen (UC07).
    position++;
    zuruecksetzen();
    anzeigen();
    fliegt = false;
  }, ANIMATION_MS);
}

// ---------- Wischen mit Finger oder Maus ----------

let start = null;       // { x, id } beim Aufsetzen
let bewegt = false;     // true, sobald wirklich gewischt (nicht nur getippt) wurde

karte.addEventListener('pointerdown', (e) => {
  if (fliegt || e.button > 0) return;
  start = { x: e.clientX, id: e.pointerId };
  bewegt = false;
});

karte.addEventListener('pointermove', (e) => {
  if (!start || e.pointerId !== start.id) return;
  const dx = e.clientX - start.x;
  if (!bewegt && Math.abs(dx) < 8) return; // kleine Bewegungen zählen als Tippen
  if (!bewegt) {
    bewegt = true;
    karte.classList.add('ist-gezogen');
    karte.setPointerCapture(e.pointerId);
  }
  verschieben(dx, false);
});

function loslassen(e) {
  if (!start) return;
  const dx = bewegt ? e.clientX - start.x : 0;
  start = null;
  karte.classList.remove('ist-gezogen');
  // "bewegt" erst nach dem click-Event zurücksetzen, damit Wischen keinen Klick auslöst
  setTimeout(() => { bewegt = false; }, 0);

  if (Math.abs(dx) > SCHWELLE) swipen(dx > 0 ? 1 : -1);
  else if (bewegt) verschieben(0, true);
}

karte.addEventListener('pointerup', loslassen);
karte.addEventListener('pointercancel', () => {
  start = null;
  karte.classList.remove('ist-gezogen');
  verschieben(0, true);
});

buttonMerken.addEventListener('click', () => swipen(1));
buttonVerwerfen.addEventListener('click', () => swipen(-1));

document.getElementById('neu-starten').addEventListener('click', () => {
  position = 0;
  gemerkt = 0;
  anzeigen();
});

// ---------- Bildvorschau ----------

const vorschau = document.getElementById('vorschau');
const vorschauBild = document.getElementById('vorschau-bild');
const vorschauZaehler = document.getElementById('vorschau-zaehler');
const vorschauLeiste = document.getElementById('vorschau-leiste');
let bildIndex = 0;

function vorschauZeigen() {
  const bilder = outfits[position].bilder;
  const bild = bilder[bildIndex];
  vorschauBild.src = bild.src;
  vorschauBild.alt = bild.alt;
  vorschauZaehler.textContent = zweistellig(bildIndex + 1) + ' / ' + zweistellig(bilder.length);
  vorschauLeiste.querySelectorAll('.vorschau__miniatur').forEach((miniatur, i) => {
    miniatur.classList.toggle('ist-aktiv', i === bildIndex);
    miniatur.setAttribute('aria-current', i === bildIndex ? 'true' : 'false');
  });
}

function vorschauOeffnen() {
  if (bewegt || fliegt || position >= outfits.length) return;
  const bilder = outfits[position].bilder;
  bildIndex = 0;

  // Miniaturen für alle Bilder des Outfits erzeugen
  vorschauLeiste.replaceChildren(...bilder.map((bild, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'vorschau__miniatur';
    button.setAttribute('aria-label', bild.alt);
    const img = document.createElement('img');
    img.src = bild.src;
    img.alt = '';
    button.append(img);
    button.addEventListener('click', () => { bildIndex = i; vorschauZeigen(); });
    return button;
  }));

  vorschauZeigen();
  vorschau.hidden = false;
  document.getElementById('vorschau-schliessen').focus();
}

function vorschauSchliessen() {
  vorschau.hidden = true;
  karte.querySelector('.karte__bild-button').focus();
}

function blaettern(schritt) {
  const anzahl = outfits[position].bilder.length;
  bildIndex = (bildIndex + schritt + anzahl) % anzahl;
  vorschauZeigen();
}

karte.querySelector('.karte__bild-button').addEventListener('click', vorschauOeffnen);
karte.querySelector('.karte__info').addEventListener('click', vorschauOeffnen);
document.getElementById('vorschau-schliessen').addEventListener('click', vorschauSchliessen);
document.getElementById('vorschau-zurueck').addEventListener('click', () => blaettern(-1));
document.getElementById('vorschau-weiter').addEventListener('click', () => blaettern(1));

// Tastatur in der Vorschau: Esc schließt, Pfeiltasten blättern
vorschau.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') vorschauSchliessen();
  if (e.key === 'ArrowLeft') blaettern(-1);
  if (e.key === 'ArrowRight') blaettern(1);
});

anzeigen();
