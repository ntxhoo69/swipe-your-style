// Beispieldaten aus dem Mockup, gemeinsam für Discover und Outfit-Detail.
// Später kommen die Outfits vom Backend (Empfehlungsalgorithmus, UC06).
//
// hintergrund: Farbe des Fotohintergrunds, füllt die Ränder neben dem Bild.
// malWasAnderes: Outfit aus einem anderen Stil (etwa jede fünfte Karte), zeigt das Label.

const outfits = [
  {
    id: 'casual-denim',
    name: 'Casual Denim Look',
    stil: 'Streetwear',
    malWasAnderes: false,
    bild: { src: 'bilder/outfits/casual-denim-look.jpg', hintergrund: '#c7c5c7' },
    teile: [
      { id: 'crop-tshirt', name: 'Crop T-Shirt', marke: 'Marke B', preis: 15,
        bild: { src: 'bilder/outfits/casual-denim-crop-tshirt.jpg', hintergrund: '#e6e4e7' } },
      { id: 'baggy-jeans', name: 'Baggy Jeans', marke: 'Marke A', preis: 45,
        bild: { src: 'bilder/outfits/casual-denim-baggy-jeans.jpg', hintergrund: '#e8e6e9' } },
      { id: 'weisse-sneaker', name: 'Weiße Sneaker', marke: 'Marke C', preis: 79,
        bild: { src: 'bilder/outfits/casual-denim-sneaker.jpg', hintergrund: '#e8e6e9' } }
    ]
  }
];

// Gesamtpreis = Summe der Einzelteile (Klassendiagramm: Outfit.getGesamtpreis())
function gesamtpreis(outfit) {
  return outfit.teile.reduce((summe, teil) => summe + teil.preis, 0);
}

function preisText(betrag) {
  return betrag.toLocaleString('de-DE') + ' €';
}

// Alle Bilder eines Outfits: zuerst das ganze Outfit, dann die Einzelteile
function outfitBilder(outfit) {
  return [
    { ...outfit.bild, alt: outfit.name },
    ...outfit.teile.map((teil) => ({ ...teil.bild, alt: teil.name }))
  ];
}

function outfitLink(outfit) {
  return 'outfit.html?id=' + encodeURIComponent(outfit.id);
}
