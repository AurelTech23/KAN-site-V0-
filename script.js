

// Changement de page
if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
// Parallaxe : l'image du parfum monte quand on descend la page d'accueil
const parfumWrap = document.querySelector('.accueil-parfum-wrap');
const sousImgWrap = document.querySelector('.accueil-sous-img');
window.addEventListener('scroll', function() {
  const page0 = document.getElementById('page0');
  if (parfumWrap && page0 && page0.classList.contains('active')) {
    parfumWrap.style.transform = 'translateY(' + (-window.scrollY * 0.5) + 'px)';
    if (sousImgWrap) {
      sousImgWrap.style.transform = 'translateY(' + (-window.scrollY * 0.3) + 'px)';
    }
  }
}, { passive: true });

window.showPage = function(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0, 0);
  setTimeout(function() { window.scrollTo(0, 0); }, 50);
  setTimeout(function() { window.scrollTo(0, 0); }, 200);

  if (pageId === 'page1') {
    setTimeout(() => map.invalidateSize(), 100);
  }

  if (pageId === 'page0') {
    replayAccueilTag();
  }
};

// Carte Leaflet
const initialCenter = [47.8, 13.8];
const initialZoom = 4;
const map = L.map('map').setView(initialCenter, initialZoom);

function replayAccueilTag() {
  const txt = document.getElementById('accueilTag');
  const line = document.getElementById('accueilTagLine');
  if (!txt || !line) return;

  txt.style.animation = 'none';
  line.style.animation = 'none';
  void txt.offsetWidth;
  txt.style.animation = '';
  line.style.animation = '';
}




// Bouton plein écran de la carte (API Fullscreen native, sans plugin)
const FullscreenControl = L.Control.extend({
  options: { position: 'topright' },
  onAdd: function () {
    const btn = L.DomUtil.create('button', 'leaflet-bar leaflet-control');
    btn.type = 'button';
    btn.innerHTML = '\u26F6';
    btn.title = 'Plein \u00e9cran';
    btn.setAttribute('aria-label', 'Plein \u00e9cran');
    btn.style.cssText = 'width:30px; height:30px; font-size:17px; line-height:1; cursor:pointer; background:white; color:#333;';
    L.DomEvent.on(btn, 'click', function () {
      const el = document.getElementById('map');
      if (!document.fullscreenElement) {
        if (el.requestFullscreen) el.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    });
    return btn;
  }
});
new FullscreenControl().addTo(map);

document.addEventListener('fullscreenchange', function () {
  setTimeout(function () { map.invalidateSize(); }, 150);
});

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// Marqueurs : un point par pays listant toutes nos matières premières
// (données : fichier « Matières carte.xlsx »)
const matieresParPays = [
  {
    pays: 'France',
    coords: [47.6, 2.4],
    zoom: 5,
    image: 'https://www.fermedelours.fr/wp-content/uploads/2021/03/lavande-fine-min.png',
    intro: 'Cœur de notre approvisionnement en huiles essentielles.',
    matieres: [
      ['Amande amère', 'LRD', false],
      ['Angélique semence', 'PCW', false],
      ['Bouleau rectifié', 'PCW', false],
      ['Cade', 'Golgemma', true],
      ['Camomille romaine', 'LRD', false],
      ['Carotte', 'LRD', false],
      ['Cataire citronnée', 'LRD', true],
      ['Cèdre de Lubéron', 'LRD', false],
      ['Coriandre feuille', 'Quosentis', false],
      ['Estragon', 'Florihana', true],
      ['Immortelle', 'LRD', true],
      ['Lavande fine', 'LRD', true],
      ['Menthe poivrée', 'Golgemma', true],
      ['Monarde', 'Golgemma', false],
      ['Pin sylvestre', 'Golgemma', true],
      ['Romarin camphre', 'Golgemma', true],
      ['Sauge sclarée', 'Golgemma', true],
      ['Thym géraniol', 'LRD', false],
      ['Verveine citronnée', 'Florihana', true]
    ]
  },
  {
    pays: 'Italie',
    coords: [41.87, 12.57],
    zoom: 6,
    image: 'https://minnetonkaorchards.com/wp-content/uploads/2021/06/Bergamot-Orange-Tree-640x427.jpg',
    intro: 'Agrumes et herbes aromatiques méditerranéennes.',
    matieres: [
      ['Bergamotte', 'LRD', true],
      ['Citron', 'PCW', false],
      ['Orange sanguine', 'Quosentis', false],
      ['Pamplemousse blanc', 'Florihana', true],
      ['Petit grain mandarinier pur', 'Quosentis', false]
    ]
  },
  {
    pays: 'Espagne',
    coords: [40.46, -3.74],
    zoom: 6,
    image: 'https://img.cuisineaz.com/1200x675/2020/11/30/i156336-citron-vert.jpeg',
    intro: 'Résines et conifères méditerranéens.',
    matieres: [
      ['Ciste', 'Quosentis', false],
      ['Cyprès', 'Quosentis', false]
    ]
  },
  {
    pays: 'Portugal',
    coords: [39.40, -8.22],
    zoom: 6,
    image: 'https://th.bing.com/th/id/R.c5f7e367b572c389affe0ed3b15d5213?rik=ARBjjnUrN4ZQgg&pid=ImgRaw&r=0',
    intro: 'Eucalyptus bio des forêts portugaises.',
    matieres: [
      ['Eucalyptus globulus', 'Golgemma', true]
    ]
  },
  {
    pays: 'Bulgarie',
    coords: [42.51, 27.47],
    zoom: 6,
    image: 'https://tse1.mm.bing.net/th/id/OIP.N4JH7HF3qMrbBJD2TjgNHQHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3',
    intro: 'Rose Damascena et baies de genièvre.',
    matieres: [
      ['Baies de genièvre', 'LRD', true],
      ['Rose Damascena', 'Golgemma', false]
    ]
  },
  {
    pays: 'Pologne',
    coords: [52.1, 19.4],
    zoom: 6,
    image: 'https://tse1.mm.bing.net/th/id/OIP.Mckl1GkOhJRnJMEsFl_iQwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
    intro: 'Extraits CO2 de graines de fruits.',
    matieres: [
      ['Framboise graine (CO2)', 'Florihana', true]
    ]
  },
  {
    pays: 'Hongrie',
    coords: [47.16, 19.50],
    zoom: 6,
    image: 'https://tse2.mm.bing.net/th/id/OIP.SJX0_0e_BZquq5gL4mCsjgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
    intro: 'Fenouil doux des plaines hongroises.',
    matieres: [
      ['Fenouil doux', 'Florihana', true]
    ]
  },
  {
    pays: 'Balkans',
    coords: [44.0, 20.5],
    zoom: 6,
    image: '/src/carte/balkans.jpg',
    intro: 'Laurier des Balkans.',
    matieres: [
      ['Laurier', 'Quosentis', false]
    ]
  }
];

const logoBioSrc = '/src/Agriculture%20biologique.jfif';
const logoBioImg = '<img src="' + logoBioSrc + '" alt="Agriculture biologique" style="height:13px; width:auto; vertical-align:-2px; margin-right:7px;">';

const markersParPays = {};
const drapeaux = {
  'France': { code: 'fr', emoji: '🇫🇷' },
  'Italie': { code: 'it', emoji: '🇮🇹' },
  'Espagne': { code: 'es', emoji: '🇪🇸' },
  'Portugal': { code: 'pt', emoji: '🇵🇹' },
  'Bulgarie': { code: 'bg', emoji: '🇧🇬' },
  'Pologne': { code: 'pl', emoji: '🇵🇱' },
  'Hongrie': { code: 'hu', emoji: '🇭🇺' },
  'Balkans': { code: null, emoji: '🌍' }
};

matieresParPays.forEach(function (entry) {
  const nb = entry.matieres.length;
  const libelle = nb > 1 ? nb + ' matières premières' : '1 matière première';
  const colonnes = nb > 8 ? 3 : nb > 2 ? 2 : 1;

  const taille = nb <= 2 ? 12 : 11;
  const liste = '<ul style="margin:0; padding-left:18px; column-count:' + colonnes + '; column-gap:10px;">' +
    entry.matieres.map(function (mp) {
      const icone = '<span style="display:inline-block; width:22px; text-align:left;">' + (mp[2] ? logoBioImg : '') + '</span>';
      return '<li style="margin:3px 0; font-size:' + taille + 'px; line-height:1.35; font-weight:600;">' + icone + mp[0] + '</li>';
    }).join('') + '</ul>';

  const slug = entry.pays.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); // ex. "Balkans" -> "balkans"
  const imageLocale = '/src/carte/' + slug + '.jpg';
  const emojiHeader = (entry.emoji || '🌍');
  const onerr = entry.image.indexOf('http') === 0
    ? "this.onerror=null;this.src='" + entry.image + "';"
    : "this.outerHTML='<span style=&quot;font-size:40px;&quot;>" + emojiHeader + "</span>';";
  const header = entry.image
    ? '<img src="' + imageLocale + '" onerror="' + onerr + '" style="width:80px; height:80px; object-fit:cover; border-radius:8px;">'
    : '<div style="width:80px; height:80px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:40px; background:#f4efe8;">' + emojiHeader + '</div>';

const d = drapeaux[entry.pays] || { code: null, emoji: '📍' };
  const flag = d.code
    ? '<img src="/src/flags/' + d.code + '.png" alt="' + entry.pays + '" style="height:14px; width:auto; vertical-align:-2px;" onerror="this.outerHTML=\'' + d.emoji + '\';">'
    : d.emoji;

  const largeur = nb > 8 ? 420 : nb > 2 ? 380 : 300;

  const popup = `
  <div style="gap:10px; width:${largeur}px;">
    <div style="display:flex; flex-direction:row; align-items:flex-start;">
      ${header}
      <div style="display:flex; flex-direction:column; align-items:flex-start;">
        <h3 style="margin:5px;">${entry.pays}</h3>
        <p style="margin:5px; font-size:12px;">${entry.intro}</p>
      </div>
    </div>
    <div style="border-top:1px solid #eee; border-bottom:1px solid #eee; margin:6px 0; padding:4px 0;">
      ${liste}
    </div>
    <p style="margin:5px 0; font-size:12px;">${flag} ${entry.pays} — ${libelle}</p>
    <div style="display:flex; justify-content:flex-end; align-items:center; gap:5px; margin-top:4px;">
      <img src="${logoBioSrc}" alt="Agriculture biologique" style="height:14px; width:auto;">
      <span style="font-size:10px; color:#888;">Agriculture biologique</span>
    </div>
  </div>`;

  const marker = L.marker(entry.coords).addTo(map).bindPopup(popup, { maxWidth: 460, autoPan: true, autoPanPadding: L.point ? L.point(40, 40) : [40, 40] });
  marker.on('click', function () {
    map.flyTo(entry.coords, entry.zoom);
    map.once('moveend', function () {
      const popupEl = marker.getPopup() && marker.getPopup().getElement();
      if (popupEl) map.panBy([0, -popupEl.offsetHeight / 2]);
    });
  });
  markersParPays[entry.pays] = marker;
});

window.ingredientMarkers = {
  lavande: markersParPays['France'],
  rose: markersParPays['Bulgarie'],
  immortelle: markersParPays['France']
};

map.on('popupclose', function () {
    map.flyTo(initialCenter, initialZoom);
});


// Popup référencement
document.getElementById('bouton2').addEventListener('click', function () {
  document.querySelector('.boxcoutour').style.display = 'block';
});


document.getElementById('closePopup').addEventListener('click', function () {
  document.querySelector('.boxcoutour').style.display = 'none';
});


// Envoi formulaire
document.getElementById('bouton').addEventListener('click', function(){
  var nom = document.getElementById('monexp1').value;
  var nomdesociete = document.getElementById('monexp2').value;
  var email = document.getElementById('monexp3').value;
  var message = document.getElementById('monexp4').value;


  if(nom === "" || nomdesociete === "" || email === "" || message === ""){
    alert("Veuillez remplir tous les champs !");
    return;
  }


  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)){
    alert("Veuillez entrer une adresse mail valide !");
    return;
  }


  var corps = "Bonjour l'équipe KAN,\n\n"
    + "Je suis " + nom + ", fournisseur de la société " + nomdesociete + ".\n\n"
    + "Je suis très intéressé.e pour être affiché dans votre base de données.\n\n"
    + message + "\n\n"
    + "Mes disponibilités sont les suivantes : \n\n"
    + "Bien Cordialement,\n\n"
    + nom;


  var mailto = "mailto:aurelien.lule@kanparfum.fr"
    + "?subject=" + encodeURIComponent("Demande de référencement de " + nomdesociete)
    + "&body=" + encodeURIComponent(corps);


  window.open(mailto);
});

window.toggleCarte = function(carte) {
  carte.classList.toggle('ouverte');
}
// Révélation au scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const kanjiFrames = [
  "/src/kanjiru1.png",
  "/src/kanjiru2.png",
  "/src/kanjiru3.png",
  "/src/kanjiru4.png",
  "/src/kanjiru5.png",
  "/src/kanjiru6.png",
  "/src/kanjiru7.png",
  "/src/kanjiru8.png",
  "/src/kanjiru9.png",
  "/src/kanjiru10.png",
  "/src/kanjiru11.png",
  "/src/kanjiru12.png",
  "/src/kanjiru13.png"
];
window.playKanji = function() {
  const popup = document.getElementById('kanjiPopup');
  popup.style.display = 'flex';
  let i = 0;
  document.getElementById('kanjiAnim').src = kanjiFrames[0];

  const interval = setInterval(() => {
    i++;
    if (i >= kanjiFrames.length) {
      clearInterval(interval);
      return;
    }
    document.getElementById('kanjiAnim').src = kanjiFrames[i];
  }, 500);
};

window.closeKanji = function() {
  document.getElementById('kanjiPopup').style.display = 'none';
};


// ---- Effet pétales au vent (page 1) ----

const petalsCanvas = document.getElementById('petalsCanvas');
const petalsCtx = petalsCanvas.getContext('2d');
let petals = [];
let petalsAnimId = null;
let petalsStartTimeout = null;

function resizePetalsCanvas() {
  petalsCanvas.width = window.innerWidth;
  petalsCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizePetalsCanvas);
resizePetalsCanvas();

function createPetal() {
  return {
    x: Math.random() * petalsCanvas.width,
    y: Math.random() * -petalsCanvas.height,
    size: 6 + Math.random() * 8,
    speedY: 0.6 + Math.random() * 1.2,
    drift: Math.random() * 2 - 1,
    angle: Math.random() * 360,
    spin: (Math.random() - 0.5) * 2,
    sway: Math.random() * Math.PI * 2,
    color: Math.random() > 0.5 ? 'rgba(242,187,22,0.55)' : 'rgba(177,192,74,0.5)'
  };
}

function initPetals() {
  petals = [];
  const count = Math.floor((petalsCanvas.width * petalsCanvas.height) / 100000);
  for (let i = 0; i < count; i++) {
    const p = createPetal();
    p.y = Math.random() * petalsCanvas.height;
    petals.push(p);
  }
}

function drawPetal(p) {
  petalsCtx.save();
  petalsCtx.translate(p.x, p.y);
  petalsCtx.rotate((p.angle * Math.PI) / 180);
  petalsCtx.fillStyle = p.color;
  petalsCtx.beginPath();
  petalsCtx.ellipse(0, 0, p.size, p.size / 2, 0, 0, Math.PI * 2);
  petalsCtx.fill();
  petalsCtx.restore();
}

function animatePetals() {
  petalsCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);

  petals.forEach(p => {
    p.sway += 0.02;
    p.y += p.speedY;
    p.x += p.drift + Math.sin(p.sway) * 0.6;
    p.angle += p.spin;

    if (p.y > petalsCanvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * petalsCanvas.width;
    }
    if (p.x > petalsCanvas.width + 20) p.x = -20;
    if (p.x < -20) p.x = petalsCanvas.width + 20;

    drawPetal(p);
  });

  petalsAnimId = requestAnimationFrame(animatePetals);
}


function startPetals() {
  if (petalsAnimId || petalsStartTimeout) return; // déjà en cours ou déjà programmé
  petalsStartTimeout = setTimeout(() => {
    resizePetalsCanvas();
    initPetals();
    animatePetals();
    petalsStartTimeout = null;
  }, 200);
}
function stopPetals() {
  if (petalsAnimId) {
    cancelAnimationFrame(petalsAnimId);
    petalsAnimId = null;
    petalsCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
  }
}
window.showPage = function(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0, 0);
  setTimeout(function() { window.scrollTo(0, 0); }, 50);
  setTimeout(function() { window.scrollTo(0, 0); }, 200);

  if (pageId === 'page1') {
    setTimeout(() => map.invalidateSize(), 100);
    startPetals();
  } else {
    stopPetals();
  }

  if (pageId === 'page0') {
    replayAccueilTag();
  }
};

// Navigue vers la carte et zoome sur l'ingrédient choisi
window.goToIngredient = function(key) {
  const marker = window.ingredientMarkers[key];
  if (!marker) return;

  showPage('page1');
  setTimeout(() => {
    map.invalidateSize();
    map.flyTo(marker.getLatLng(), 7);
    marker.openPopup();
  }, 300);
};

window.acheterParfum = function() {
  alert("Malheureusement nous n'avons pas encore de stock disponible, n'hésitez pas à vous inscrire à notre Newsletter pour précommander notre parfum à sa sortie.");
};

// ---- Newsletter et formulaire de contact ----
// Collez ici l'URL de votre application web Google Apps Script (elle finit par /exec)
const URL_ENVOI = 'https://script.google.com/macros/s/AKfycbzO3I_L0OPmdbkPudC3079MSG4swDpCni3BXo0wtb_Xuxd48WP-CzPZbOeGtFgWaVLE/exec';

document.querySelectorAll('.kan-form').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const statut = form.querySelector('.kan-statut');
    statut.classList.remove('erreur');
    const envoyer = form.querySelector('button[type="submit"]');
    for (const champ of form.querySelectorAll('[required]')) {
      if (!champ.value.trim()) {
        statut.textContent = 'Veuillez remplir tous les champs obligatoires.';
        statut.classList.add('erreur');
        champ.focus();
        return;
      }
    }
    const email = form.querySelector('input[type="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email.value.trim())) {
      statut.textContent = 'Veuillez entrer une adresse e-mail valide.';
        statut.classList.add('erreur');
      email.focus();
      return;
    }
    const donnees = new URLSearchParams(new FormData(form));
    donnees.append('type', form.dataset.type);

    envoyer.disabled = true;
    statut.textContent = 'Envoi en cours…';
    try {
      const reponse = await fetch(URL_ENVOI, { method: 'POST', body: donnees });
      const resultat = await reponse.json();
      if (!resultat.ok) throw new Error(resultat.erreur);
      form.reset();
      statut.textContent = form.dataset.type === 'newsletter'
        ? 'Merci, votre inscription est enregistrée.'
        : 'Merci, votre message a bien été envoyé.';
    } catch (erreur) {
      statut.textContent = "Veuillez cocher la case pour accepter l'abonnement à la Newsletter.";
      statut.classList.add('erreur');
    } finally {
      envoyer.disabled = false;
    }
  });
});
