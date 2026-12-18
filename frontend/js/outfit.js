// Outfit-Detail: zeigt das Outfit aus ?id=… mit Gesamtpreis und Einzelteilen.

// In einer Funktion, damit id und outfit nicht global sind:
// daten.js und outfit.js teilen sich als klassische Skripte einen globalen Bereich.
(() => {
  const id = new URLSearchParams(location.search).get('id');
  const outfit = outfits.find((o) => o.id === id);

  if (!outfit) {
    document.getElementById('outfit-fehlt').hidden = false;
    return;
  }

  document.title = outfit.name + ' – Swipe your style';

  const bild = document.getElementById('outfit-bild');
  bild.src = outfit.bild.src;
  bild.alt = outfit.name;
  bild.style.background = outfit.bild.hintergrund || '';

  document.getElementById('outfit-name').textContent = outfit.name;
  document.getElementById('outfit-preis').textContent = preisText(gesamtpreis(outfit));
  document.getElementById('outfit-meta').textContent =
    outfit.stil + ' · ' + outfit.teile.length + (outfit.teile.length === 1 ? ' Teil' : ' Teile');

  // Kachel je Einzelteil. Teil-Detail ist noch nicht umgesetzt:
  // ausgegraut, Ziel in data-ziel (zum Freischalten: data-ziel → href, ist-geplant entfernen)
  document.getElementById('teile-liste').replaceChildren(...outfit.teile.map((teil) => {
    const kachel = document.createElement('a');
    kachel.className = 'teil ist-geplant';
    kachel.setAttribute('aria-disabled', 'true');
    kachel.dataset.ziel = 'teil.html?id=' + encodeURIComponent(teil.id);

    const img = document.createElement('img');
    img.className = 'teil__bild';
    img.src = teil.bild.src;
    img.alt = teil.name;
    img.style.background = teil.bild.hintergrund || '';

    const marke = document.createElement('span');
    marke.className = 'teil__marke';
    marke.textContent = teil.marke;

    const name = document.createElement('span');
    name.className = 'teil__name';
    name.textContent = teil.name;

    const preis = document.createElement('span');
    preis.className = 'teil__preis';
    preis.textContent = preisText(teil.preis);

    kachel.append(img, marke, name, preis);
    return kachel;
  }));

  document.getElementById('outfit').hidden = false;
})();
