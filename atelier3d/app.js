/* ==========================================================================
   ALPENLUME PRODUCTION 3D ATELIER CONTROLLER (10 LANGUAGES)
   ========================================================================== */

import { AlpenlumeStage3D } from './stage3d.js?v=3d10';

const P = document.body.dataset.root || '';
const PAGE_LANG = (document.documentElement.lang || 'en').slice(0, 2);

export const APPS = [
  {
    id: 'photolume',
    tourPage: 'filmlume.html',
    section: '#universal-studio',
    name: 'Photolume Studio',
    icon: `${P}img/icons/filmlume-128.png`,
    qr: `${P}atelier3d/qr/photolume.png`,
    accent: '#0B8CA3',
    hasMac: true,
    devices: ['iPhone', 'iPad', 'iPhone Duo', 'Mac'],
    url: 'https://apps.apple.com/app/id6817009464',
    phoneScreen: `${P}dc/shots/filmlume-23-auto.jpg`,
    macScreen: `${P}dc/media/studio/wipe.jpg`,
    ipadScreen: `${P}atelier3d/screens/photolume-ipad.jpg`,
    ipadLandscape: true,
    duoInnerScreen: `${P}atelier3d/screens/photolume-duo-inner.jpg`,
    duoOuterScreen: `${P}atelier3d/screens/photolume-duo-outer.jpg`,
    heroPhoneVideo: `${P}dc/media/video/filmlume.mp4`,
    heroMacVideo: `${P}dc/media/video/filmlume-studio.mp4`,
    tagline: {
      en: 'Pro photo editor & 35mm / 120 film negative lab',
      pl: 'Profesjonalny edytor zdjęć i laboratorium negatywów 35mm / 120',
      de: 'Pro-Fotoeditor & Labor für 35mm- und 120-Filmnegative'
    },
    job: {
      en: 'Edit RAW photos & 35mm negatives',
      pl: 'Edytuj zdjęcia i negatywy 35mm',
      de: 'RAW-Fotos & 35mm-Negative entwickeln'
    },
    summary: {
      en: 'Auto Adjust, four colour wheels, tone curve, graduated & radial masks, dust removal and instant C-41 / B&W negative inversion. One purchase unlocks iPhone, iPad and Mac.',
      pl: 'Auto Adjust, cztery koła barw, krzywa tonalna, filtry połówkowe, usuwanie kurzu oraz wywoływanie negatywów. Jeden zakup odblokowuje iPhone, iPad i Mac.',
      de: 'Auto-Anpassung, vier Farbräder, Gradationskurve, Verlaufsfilter, Staubentfernung und Filmnegativ-Umwandlung. Ein Kauf schaltet iPhone, iPad und Mac frei.'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac'
    }
  },
  {
    id: 'pagewright',
    tourPage: 'pagewright.html',
    section: '#pagewright-studio',
    name: 'Pagewright',
    icon: `${P}img/icons/pagewright-128.png`,
    qr: `${P}atelier3d/qr/pagewright.png`,
    accent: '#4F46E5',
    hasMac: true,
    devices: ['iPhone', 'iPad', 'iPhone Duo', 'Mac'],
    url: 'https://apps.apple.com/app/id6818439179',
    phoneScreen: `${P}dc/shots/pagewright-01-editor.jpg`,
    macScreen: `${P}dc/media/pagewright-mac/screen-2.jpg`,
    ipadScreen: `${P}atelier3d/screens/pagewright-ipad.jpg`,
    ipadLandscape: false,
    duoInnerScreen: `${P}atelier3d/screens/pagewright-duo-inner.jpg`,
    duoOuterScreen: `${P}atelier3d/screens/pagewright-duo-outer.jpg`,
    heroPhoneVideo: `${P}dc/media/video/pagewright.mp4`,
    heroMacVideo: `${P}dc/media/video/pagewright-mac.mp4`,
    tagline: {
      en: 'Documents (.docx), PDF studio, permanent redaction & scanner',
      pl: 'Dokumenty (.docx), edycja i trwała anonimizacja PDF oraz skaner',
      de: 'Dokumente (.docx), PDF-Studio, echtes Schwärzen & Scanner'
    },
    job: {
      en: 'Write .docx, sign & redact PDFs',
      pl: 'Pisz .docx, podpisuj i zamazuj PDF',
      de: '.docx schreiben, PDFs signieren & schwärzen'
    },
    summary: {
      en: 'Write on real paper sheets, sign PDFs from a photo, permanently burn in redactions so hidden text cannot be extracted, and convert files offline on iPhone, iPad and Mac.',
      pl: 'Pisz na prawdziwych arkuszach, podpisuj PDF-y ze zdjęcia, trwale wypalaj zamazania tekstu poufnego i konwertuj pliki offline na iPhonie, iPadzie i Macu.',
      de: 'Auf echten Seiten schreiben, PDFs per Foto unterschreiben, vertrauliche Stellen dauerhaft einbrennen und Dateien offline auf iPhone, iPad und Mac umwandeln.'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac'
    }
  },
  {
    id: 'chordstand',
    tourPage: 'chordstand.html',
    section: '#chordstand-studio',
    name: 'Chordstand',
    icon: `${P}img/icons/chordstand-128.png`,
    qr: `${P}atelier3d/qr/chordstand.png`,
    accent: '#5B4FE0',
    hasMac: true,
    devices: ['iPhone', 'iPad', 'iPhone Duo', 'Mac'],
    url: 'https://apps.apple.com/app/id6837786529',
    phoneScreen: `${P}dc/shots/chordstand-01-song.jpg`,
    macScreen: `${P}dc/media/chordstand-mac/win-1-song.jpg`,
    ipadScreen: `${P}atelier3d/screens/chordstand-ipad.jpg`,
    ipadLandscape: false,
    duoOuterScreen: `${P}atelier3d/screens/chordstand-duo-outer.jpg`,
    heroPhoneVideo: `${P}dc/media/video/chordstand.mp4`,
    tagline: {
      en: 'Chord charts, instant key transpose & live stage setlists',
      pl: 'Śpiewnik akordów, transpozycja jednym dotknięciem i setlisty na scenę',
      de: 'Akkordblätter, sofortiges Transponieren & Bühnen-Setlisten'
    },
    job: {
      en: 'Transpose chords & stage setlists',
      pl: 'Transponuj akordy i setlisty',
      de: 'Akkorde transponieren & Setlisten'
    },
    summary: {
      en: 'Turn any photographed sheet, PDF or text into a clean syllable-aligned chord chart. Transpose in one tap, suggest capo shapes and turn pages by pedal or MIDI.',
      pl: 'Zamień zdjęcie kartki, PDF lub tekst w czytelny zapis akordów nad sylabami. Zmieniaj tonację jednym ruchem i graj na żywo na iPhonie, iPadzie i Macu.',
      de: 'Foto, PDF oder Text wird zum sauberen Akkordblatt über jeder Silbe. Tonart mit einem Tipp wechseln, Kapo-Vorschläge und Seitenwechsel per Pedal oder MIDI.'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac'
    }
  },
  {
    id: 'vowtable',
    tourPage: 'vowtable.html',
    section: '#vowtable-studio',
    name: 'Wedding Table Studio',
    icon: `${P}img/icons/vowtable-128.png`,
    qr: `${P}atelier3d/qr/vowtable.png`,
    accent: '#3A86D1',
    hasMac: true,
    devices: ['iPhone', 'iPad', 'iPhone Duo', 'Mac'],
    url: 'https://apps.apple.com/app/id6832184528',
    phoneScreen: `${P}dc/shots/vowtable-03-overview.jpg`,
    macScreen: `${P}dc/media/vowtable-mac/win-3-overview.jpg`,
    ipadScreen: `${P}atelier3d/screens/vowtable-ipad.jpg`,
    ipadLandscape: false,
    duoInnerScreen: `${P}dc/media/vowtable-mac/win-3-overview.jpg`,
    heroPhoneVideo: `${P}dc/media/video/vowtable.mp4`,
    heroMacVideo: `${P}dc/media/video/vowtable-mac.mp4`,
    tagline: {
      en: 'Scale venue floor plans, LiDAR scan & one-tap guest seating',
      pl: 'Sala weselna w skali, skan LiDAR i automatyczne sadzanie gości',
      de: 'Maßstabsgetreuer Saalplan, LiDAR-Scan & automatische Sitzordnung'
    },
    job: {
      en: 'Seat wedding guests to scale',
      pl: 'Rozsadź gości weselnych w skali',
      de: 'Hochzeitstische im Maßstab planen'
    },
    summary: {
      en: 'Draw your real wedding room to scale or scan it with LiDAR, auto-seat households harmoniously, print place cards & kitchen sheets, and run an entrance Mac display.',
      pl: 'Narysuj prawdziwą salę w skali lub zeskanuj ją LiDAR-em, rozsadź gości z poszanowaniem rodzin, wydrukuj winietki i postaw Maca przy wejściu.',
      de: 'Zeichne den echten Saal im Maßstab oder scanne ihn per LiDAR, setze Haushalte automatisch zusammen und drucke Tischkarten sowie Küchenpläne als PDF.'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac'
    }
  },
  {
    id: 'wavedj',
    tourPage: 'wavedj.html',
    section: '#wavedj-chamber',
    name: 'WaveDJ',
    icon: `${P}atelier3d/icons/wavedj.png`,
    qr: `${P}atelier3d/qr/wavedj.png`,
    accent: '#FFCF5C',
    darkStage: true,
    hasMac: true,
    devices: ['iPhone', 'iPad', 'Mac'],
    url: 'https://apps.apple.com/app/id6849853585',
    phoneScreen: `${P}atelier3d/screens/wavedj-iphone.jpg`,
    ipadScreen: `${P}atelier3d/screens/wavedj-ipad.jpg`,
    ipadLandscape: false,
    macScreen: `${P}atelier3d/screens/wavedj-mac.jpg`,
    tagline: {
      en: 'Beat-matched Flow player & 4-deck DJ Pro console for music you own',
      pl: 'Odtwarzacz Flow z przejściami w rytmie oraz 4-deckowa konsola DJ Pro',
      de: 'Beat-synchroner Flow-Player & 4-Deck-DJ-Pro-Konsole für eigene Musik'
    },
    job: {
      en: 'Mix my own FLAC/MP3 music',
      pl: 'Miksuj własną muzykę FLAC/MP3',
      de: 'Eigene FLAC/MP3-Musik mixen'
    },
    summary: {
      en: 'Plays your own lossless and MP3 files with harmonic Camelot mixing, timed energy-arc sets that finish on the exact minute, or a full 2/4-deck Pro DJ console.',
      pl: 'Gra Twoją własną kolekcję muzyki z dopasowaniem tempa i tonacji Camelot, układa set co do minuty z łukiem energii lub otwiera pełną konsolę DJ Pro.',
      de: 'Spielt deine eigenen FLAC-, ALAC- und MP3-Dateien mit harmonischen Übergängen im Takt, zeitgenauen Sets oder einer vollen 4-Deck-DJ-Konsole.'
    },
    offer: {
      en: '3 free days · One-time purchase, zero subscription',
      pl: '3 dni za darmo · Jednorazowy zakup, zero abonamentu',
      de: '3 Gratistage · Einmalkauf, kein Abo'
    }
  },
  {
    id: 'clmp',
    tourPage: 'camera-light-meter-pro.html',
    section: '#field-instruments',
    name: 'Camera Light Meter Pro',
    icon: `${P}atelier3d/icons/clmp.png`,
    qr: `${P}atelier3d/qr/clmp.png`,
    accent: '#E8532B',
    hasMac: false,
    devices: ['iPhone', 'iPad'],
    url: 'https://apps.apple.com/app/id6834418811',
    phoneScreen: `${P}atelier3d/screens/clmp-iphone.jpg`,
    ipadScreen: `${P}atelier3d/screens/clmp-ipad.jpg`,
    ipadLandscape: false,
    tagline: {
      en: 'Golden hour, Milky Way AR sky & film zone light meter',
      pl: 'Planer złotej godziny, Droga Mleczna AR i światłomierz strefowy',
      de: 'Goldene Stunde, Milchstraßen-AR & Zonen-Belichtungsmesser'
    },
    job: {
      en: 'Plan golden hour & Milky Way',
      pl: 'Zaplanuj złotą godzinę i film',
      de: 'Goldene Stunde & Milchstraße planen'
    },
    summary: {
      en: 'Know exact shutter & aperture before you leave, view sun, moon and Milky Way paths over the live camera, and check whether contrast fits 35mm or 120 film.',
      pl: 'Sprawdź przysłonę i czas przed wyjściem, zobacz tor słońca, księżyca i Drogi Mlecznej na obrazie z kamery oraz zmierz rozpiętość tonalną pod film 35mm i 120.',
      de: 'Kenne Blende und Zeit vor dem Aufbruch, sieh Sonne, Mond und Milchstraße live über dem Kamerabild und prüfe den Kontrastumfang für 35mm- oder 120-Film.'
    },
    offer: {
      en: '3 free days · One purchase on iPhone & iPad',
      pl: '3 dni za darmo · Jeden zakup na iPhone i iPad',
      de: '3 Gratistage · Ein Kauf auf iPhone & iPad'
    }
  },
  {
    id: 'talkquote',
    tourPage: 'talkquote.html',
    section: '#talkquote-card',
    name: 'Talkquote',
    icon: `${P}img/icons/talkquote-128.png`,
    qr: `${P}atelier3d/qr/talkquote.png`,
    accent: '#D95D24',
    hasMac: false,
    devices: ['iPhone', 'iPad', 'iPhone Duo'],
    url: 'https://apps.apple.com/app/id6813864301',
    phoneScreen: `${P}dc/shots/talkquote-02-quotations.jpg`,
    ipadScreen: `${P}atelier3d/screens/talkquote-ipad.jpg`,
    ipadLandscape: false,
    duoOuterScreen: `${P}atelier3d/screens/talkquote-duo.jpg`,
    heroPhoneVideo: `${P}dc/media/video/talkquote.mp4`,
    tagline: {
      en: 'Speak the job on site, send a finished PDF quotation & invoice',
      pl: 'Podyktuj zlecenie u klienta i wyślij gotową wycenę oraz fakturę PDF',
      de: 'Auftrag vor Ort einsprechen, fertiges PDF-Angebot & Rechnung senden'
    },
    job: {
      en: 'Quote a job by voice on site',
      pl: 'Wyceń zlecenie głosem u klienta',
      de: 'Angebot per Sprache vor Ort'
    },
    summary: {
      en: 'Built for tradespeople, contractors and consultants who quote on site: dictate items, scan client details, verify profit margins and turn quotes into invoices.',
      pl: 'Dla wykonawców, serwisantów i doradców w terenie: powiedz zakres prac, zeskanuj dane klienta, sprawdź marżę i jednym ruchem wystaw fakturę.',
      de: 'Für Handwerker und Dienstleister vor Ort: Positionen diktieren, Kundendaten scannen, Marge prüfen und Angebote sofort in Rechnungen verwandeln.'
    },
    offer: {
      en: '3 free days · One purchase on iPhone & iPad',
      pl: '3 dni za darmo · Jeden zakup na iPhone i iPad',
      de: '3 Gratistage · Ein Kauf auf iPhone & iPad'
    }
  },
  {
    id: 'voucherlume',
    tourPage: 'voucherlume.html',
    section: '#voucherlume-card',
    name: 'Voucherlume',
    icon: `${P}img/icons/voucherlume-128.png`,
    qr: `${P}atelier3d/qr/voucherlume.png`,
    accent: '#14A06A',
    hasMac: false,
    devices: ['iPhone', 'iPad', 'iPhone Duo', 'Apple Watch'],
    url: 'https://apps.apple.com/app/id6815111987',
    phoneScreen: `${P}dc/shots/voucherlume-02-wallet.jpg`,
    ipadScreen: `${P}atelier3d/screens/voucherlume-ipad.jpg`,
    ipadLandscape: false,
    duoOuterScreen: `${P}atelier3d/screens/voucherlume-duo-outer.jpg`,
    watchScreen: `${P}img/voucherlume-watch.jpg`,
    heroPhoneVideo: `${P}dc/media/video/voucherlume.mp4`,
    tagline: {
      en: 'Loyalty cards, gift balances & scannable Watch barcodes',
      pl: 'Karty lojalnościowe, bony podarunkowe i kody kreskowe na Apple Watch',
      de: 'Kundenkarten, Guthaben & scannbare Barcodes auf der Apple Watch'
    },
    job: {
      en: 'Cards & barcodes on Apple Watch',
      pl: 'Karty i kody na Apple Watch',
      de: 'Karten & Barcodes auf der Watch'
    },
    summary: {
      en: 'Every loyalty card, gift voucher and membership barcode on iPhone and Apple Watch — scale the barcode with the Digital Crown and get alerted before balances expire.',
      pl: 'Wszystkie karty, vouchery i bilety z prawdziwym kodem kreskowym na iPhonie i zegarku Apple Watch (powiększanym koronką Digital Crown) oraz alarmem ważności.',
      de: 'Kundenkarten, Gutscheine und Tickets mit echtem Barcode auf iPhone und Apple Watch — per Digital Crown vergrößerbar, inklusive Ablauf-Erinnerung.'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Watch',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Watch',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Watch'
    }
  },
  {
    id: 'clinicday',
    tourPage: 'clinicday.html',
    section: '#clinicday-card',
    name: 'Clinicday',
    icon: `${P}img/icons/clinicday-128.png`,
    qr: `${P}atelier3d/qr/clinicday.png`,
    accent: '#2450D3',
    hasMac: false,
    devices: ['iPhone', 'iPad', 'Apple Watch'],
    url: 'https://apps.apple.com/app/id6849669245',
    phoneScreen: `${P}dc/shots/clinicday-01-found.jpg`,
    ipadScreen: `${P}atelier3d/screens/clinicday-ipad.jpg`,
    ipadLandscape: false,
    watchScreen: `${P}atelier3d/screens/clinicday-watch.jpg`,
    tagline: {
      en: 'Catches doctor appointments from SMS & mail straight into Calendar',
      pl: 'Wyłapuje wizyty lekarskie z SMS-ów i e-maili prosto do Kalendarza',
      de: 'Erkennt Arzttermine aus SMS & E-Mails direkt für den Kalender'
    },
    job: {
      en: 'Save clinic SMS to Calendar',
      pl: 'Wizyty lekarskie z SMS do Kalendarza',
      de: 'Arzt-SMS in den Kalender übernehmen'
    },
    summary: {
      en: 'Clinic texted you a date? Clinicday spots the doctor, clinic and hour on-device, asks “Save it?” and sets reminders days and hours ahead for the whole family.',
      pl: 'Przychodnia przysłała termin? Clinicday rozpoznaje datę, lekarza i adres na urządzeniu, pyta „Zapisać?” i ustawia przypomnienia dla całej rodziny.',
      de: 'Praxis schickt einen Termin per SMS? Clinicday erkennt Datum, Arzt und Ort auf dem Gerät, fragt „Speichern?“ und erinnert rechtzeitig vorher.'
    },
    offer: {
      en: '3 free days · One purchase on iPhone & iPad',
      pl: '3 dni za darmo · Jeden zakup na iPhone i iPad',
      de: '3 Gratistage · Ein Kauf auf iPhone & iPad'
    }
  },
  {
    id: 'noticeday',
    tourPage: 'noticeday.html',
    section: '#noticeday-card',
    name: 'Noticeday',
    icon: `${P}atelier3d/icons/noticeday.png`,
    qr: `${P}atelier3d/qr/noticeday.png`,
    accent: '#1864AB',
    hasMac: false,
    devices: ['iPhone', 'iPad', 'iPhone Duo'],
    url: 'https://apps.apple.com/app/id6830159161',
    phoneScreen: `${P}atelier3d/screens/noticeday-iphone.jpg`,
    ipadScreen: `${P}atelier3d/screens/noticeday-ipad.jpg`,
    ipadLandscape: false,
    duoOuterScreen: `${P}atelier3d/screens/noticeday-duo.jpg`,
    tagline: {
      en: 'Contract notice-period deadlines, early alarms & cancellation letters',
      pl: 'Ostatni dzień wypowiedzenia umowy, alarm z wyprzedzeniem i gotowe pismo',
      de: 'Kündigungsfristen aus Verträgen, rechtzeitiger Alarm & Kündigungsbrief'
    },
    job: {
      en: 'Cancel contracts before renewal',
      pl: 'Pilnuj terminów wypowiedzenia umów',
      de: 'Kündigungsfristen rechtzeitig wahren'
    },
    summary: {
      en: 'Reads gym, telecom or insurance contracts on your device, calculates the exact last day to give notice, rings days ahead and drafts the ready-to-send letter.',
      pl: 'Odczytuje umowy siłowni, operatora czy ubezpieczenia na urządzeniu, wylicza ostatni dzień na wypowiedzenie, dzwoni wcześniej i pisze gotowe pismo.',
      de: 'Berechnet den letzten Kündigungstag aus Fitness-, Mobilfunk- oder Versicherungsverträgen, klingelt Tage vorher und erstellt das fertige Schreiben.'
    },
    offer: {
      en: '3 free days · One purchase on iPhone & iPad',
      pl: '3 dni za darmo · Jeden zakup na iPhone i iPad',
      de: '3 Gratistage · Ein Kauf auf iPhone & iPad'
    }
  }
];

const tr = (obj) => obj[PAGE_LANG] || obj.en;

let activeApp = APPS[0];
let stage3d = null;

function initHero3D() {
  const canvas = document.getElementById('stage3d-slot');
  if (!canvas) return;

  stage3d = new AlpenlumeStage3D(canvas, (engine) => {
    engine.setAppConfig(activeApp);
  }, P);

  const dock = document.getElementById('hero-dock');
  APPS.forEach((app, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-item' + (idx === 0 ? ' active' : '');
    btn.dataset.appId = app.id;
    btn.innerHTML = `<img src="${app.icon}" alt=""> <span class="dock-item-label">${app.name}</span>`;
    btn.addEventListener('click', () => selectHeroApp(app.id));
    dock.appendChild(btn);
  });

  document.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      stage3d?.setCameraPreset(btn.dataset.cam);
    });
  });
}

function renderIntentStrip() {
  const wrap = document.getElementById('intent-pills');
  if (!wrap) return;
  wrap.innerHTML = APPS.map((a) => `
    <button type="button" class="intent-chip" data-intent-app="${a.id}">
      <img src="${a.icon}" alt="">
      <span>${tr(a.job)}</span>
    </button>
  `).join('');

  wrap.querySelectorAll('[data-intent-app]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const app = APPS.find((x) => x.id === chip.dataset.intentApp);
      if (!app) return;
      selectHeroApp(app.id);
      const target = document.querySelector(app.section);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}


function syncCameraTabsForApp(app) {
  const studioBtn = document.querySelector('[data-cam="studio"]');
  const duoBtn = document.querySelector('[data-cam="duo"]');
  const watchBtn = document.querySelector('[data-cam="watch"]');

  if (studioBtn) {
    studioBtn.textContent = app.hasMac ? 'Mac + iPhone' : (app.watchScreen ? 'iPad + iPhone + Watch' : 'iPad + iPhone');
  }
  const hasDuo = app.devices.includes('iPhone Duo');
  if (duoBtn) duoBtn.hidden = !hasDuo;
  if (watchBtn) watchBtn.hidden = !app.watchScreen;

  const activeBtn = document.querySelector('.cam-btn.active');
  if (activeBtn && activeBtn.hidden) {
    document.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('active'));
    studioBtn?.classList.add('active');
    stage3d?.setCameraPreset('studio');
  }
}

function selectHeroApp(appId) {
  const found = APPS.find((a) => a.id === appId);
  if (!found) return;
  activeApp = found;
  document.documentElement.style.setProperty('--stage-accent', found.accent);
  document.body.classList.toggle('stage-dark-hero', Boolean(found.darkStage));
  document.querySelectorAll('.dock-item').forEach((b) => {
    b.classList.toggle('active', b.dataset.appId === appId);
  });
  syncCameraTabsForApp(found);
  renderSpotlight();
  stage3d?.setAppConfig(found);
}

function renderSpotlight() {
  document.getElementById('sp-icon').src = activeApp.icon;
  document.getElementById('sp-icon').alt = activeApp.name;
  document.getElementById('sp-name').textContent = activeApp.name;
  document.getElementById('sp-tagline').textContent = tr(activeApp.tagline);
  document.getElementById('sp-summary').textContent = tr(activeApp.summary);
  document.getElementById('sp-cta').href = activeApp.url;
  document.getElementById('sp-qr-btn').dataset.qrOpen = activeApp.id;
  const spTour = document.getElementById('sp-tour-btn');
  if (spTour && activeApp.tourPage) spTour.href = activeApp.tourPage;

  const pills = document.getElementById('sp-devices');
  pills.innerHTML = activeApp.devices.map((d) => `<span class="device-pill">${d}</span>`).join('') +
    `<span class="device-pill" style="font-weight:660">${tr(activeApp.offer)}</span>`;
}

function initHardwareTilt3D() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tilt3d]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      const rx = (0.5 - ny) * 8.5;
      const ry = (nx - 0.5) * 10.5;
      el.style.transform = `translate3d(${((nx - 0.5) * 2.2).toFixed(1)}px, ${((ny - 0.5) * 1.6).toFixed(1)}px, 0)`;
      el.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = 'translate3d(0, 0, 0)';
      el.style.setProperty('--gx', '28%');
      el.style.setProperty('--gy', '22%');
    });
  });
}

function initPagewrightModes() {
  const macImg = document.getElementById('pw-mac-screen');
  const phoneImg = document.getElementById('pw-phone-screen');
  document.querySelectorAll('[data-pw-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pw-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.pwMode === 'redact') {
        macImg.src = `${P}atelier3d/screens/pagewright-mac.jpg`;
        phoneImg.src = `${P}dc/shots/pagewright-03-signature.jpg`;
      } else {
        macImg.src = `${P}dc/media/pagewright-mac/screen-2.jpg`;
        phoneImg.src = `${P}dc/shots/pagewright-01-editor.jpg`;
      }
    });
  });
}

function initFilmLoupe() {
  const stage = document.getElementById('loupe-stage');
  const posClip = document.getElementById('loupe-positive');
  const divider = document.getElementById('loupe-divider');
  if (!stage || !posClip || !divider) return;
  const setPct = (val) => {
    const pct = Math.max(6, Math.min(94, val));
    posClip.style.clipPath = `inset(0 0 0 ${pct}%)`;
    divider.style.left = `${pct}%`;
  };
  let dragging = false;
  const update = (e) => {
    const r = stage.getBoundingClientRect();
    setPct(((e.clientX - r.left) / r.width) * 100);
  };
  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    update(e);
  });
  stage.addEventListener('pointermove', (e) => { if (dragging) update(e); });
  stage.addEventListener('pointerup', () => { dragging = false; });
}

function initChordTransposer() {
  const NOTES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const BASE = [0, 9, 5, 7];
  const SUFFIX = ['', 'm7', 'maj7', 'sus4'];
  const keys = [
    { label: 'C', semi: 0, capo: 'No capo' },
    { label: 'D', semi: 2, capo: 'Capo 2 (play C)' },
    { label: 'Eb', semi: 3, capo: 'Capo 3 (play C)' },
    { label: 'F', semi: 5, capo: 'Capo 5 (play C)' },
    { label: 'G', semi: 7, capo: 'Open G shapes' },
    { label: 'A', semi: 9, capo: 'Capo 2 (play G)' }
  ];
  const bar = document.getElementById('chord-keys');
  const line = document.getElementById('chord-sheet-output');
  const capoEl = document.getElementById('chord-capo');
  if (!bar || !line) return;
  const render = (semi, capo) => {
    const c = BASE.map((b, i) => NOTES[(b + semi) % 12] + SUFFIX[i]);
    capoEl.textContent = capo;
    line.innerHTML =
      `<span class="chord-token"><b>${c[0]}</b>Morning</span> light across the ` +
      `<span class="chord-token"><b>${c[1]}</b>valley</span> floor, ` +
      `<span class="chord-token"><b>${c[2]}</b>hold</span> the note until ` +
      `<span class="chord-token"><b>${c[3]}</b>dawn.</span>`;
  };
  keys.forEach((k, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'key-pill' + (idx === 4 ? ' active' : '');
    b.textContent = k.label;
    b.addEventListener('click', () => {
      bar.querySelectorAll('.key-pill').forEach((el) => el.classList.remove('active'));
      b.classList.add('active');
      render(k.semi, k.capo);
    });
    bar.appendChild(b);
  });
  render(7, 'Open G shapes');
}

function initWaveDJ() {
  const canvas = document.getElementById('wavedj-wave-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let proMode = true;
  let visible = false;
  const macImg = document.getElementById('wavedj-mac-img');
  const phoneImg = document.getElementById('wavedj-phone-img');
  const telemetry = document.getElementById('wavedj-telemetry-mode');

  document.querySelectorAll('[data-wavedj-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-wavedj-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      proMode = btn.dataset.wavedjMode === 'pro';
      if (proMode) {
        macImg.src = `${P}atelier3d/screens/wavedj-mac.jpg`;
        phoneImg.src = `${P}atelier3d/screens/wavedj-iphone-3.jpg`;
        telemetry.textContent = '4 DECKS SYNCED · 124.0 BPM · CAMELOT 8A → 9A';
      } else {
        macImg.src = `${P}atelier3d/screens/wavedj-mac-2.jpg`;
        phoneImg.src = `${P}atelier3d/screens/wavedj-iphone.jpg`;
        telemetry.textContent = 'TIMED FLOW SET · FINISHES AT 21:00:00 · ENERGY ARC: PEAK';
      }
    });
  });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
  }, { threshold: 0.05 });
  io.observe(canvas);

  let phase = 0;
  function draw() {
    requestAnimationFrame(draw);
    if (!visible) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth * dpr;
    const h = canvas.clientHeight * dpr;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    phase += proMode ? 0.055 : 0.03;
    const mid = h * 0.5;
    const bars = Math.floor(w / (5 * dpr));
    for (let i = 0; i < bars; i++) {
      const x = i * 5 * dpr;
      const env = Math.sin((i / bars) * Math.PI);
      const bass = (Math.sin(i * 0.18 - phase) * 0.5 + 0.5) * env * h * 0.42;
      const midBand = (Math.sin(i * 0.37 - phase * 1.3 + 1.2) * 0.5 + 0.5) * env * h * 0.30;
      const high = (Math.sin(i * 0.75 - phase * 1.7 + 2.4) * 0.5 + 0.5) * env * h * 0.18;
      ctx.fillStyle = 'rgba(255, 79, 139, 0.78)';
      ctx.fillRect(x, mid - bass, 3 * dpr, bass * 2);
      ctx.fillStyle = 'rgba(255, 201, 77, 0.88)';
      ctx.fillRect(x, mid - midBand, 3 * dpr, midBand * 2);
      ctx.fillStyle = 'rgba(63, 200, 255, 0.85)';
      ctx.fillRect(x, mid - high, 3 * dpr, high * 2);
    }
    ctx.fillStyle = '#FFF1C1';
    ctx.fillRect(w * 0.5, 0, 2 * dpr, h);
  }
  requestAnimationFrame(draw);
}

function initSolarMeter() {
  const slider = document.getElementById('solar-slider');
  const label = document.getElementById('solar-moment');
  const exp = document.getElementById('solar-exp');
  const img = document.getElementById('clmp-phone-img');
  if (!slider) return;
  const states = [
    { t: '05:42 · Morning Blue Hour (−4°)', ev: 'EV 5.3 · ISO 400 · f/2.8 · 1/20 s', scr: `${P}atelier3d/screens/clmp-iphone.jpg` },
    { t: '06:24 · Sunrise Azimuth 108° (+2°)', ev: 'EV 9.6 · ISO 400 · f/4.0 · 1/200 s', scr: `${P}atelier3d/screens/clmp-iphone-2.jpg` },
    { t: '13:15 · Alpine Solar Noon (+61°)', ev: 'EV 15.0 · ISO 100 · f/11 · 1/250 s', scr: `${P}atelier3d/screens/clmp-iphone.jpg` },
    { t: '19:48 · Evening Golden Hour (+5°)', ev: 'EV 11.3 · ISO 400 · f/2.8 · 1/1250 s', scr: `${P}atelier3d/screens/clmp-iphone-3.jpg` },
    { t: '23:20 · Milky Way Galactic Core (28° S)', ev: 'EV −4.0 · ISO 3200 · f/1.8 · 15 s', scr: `${P}atelier3d/screens/clmp-iphone-2.jpg` }
  ];
  slider.addEventListener('input', () => {
    const s = states[Number(slider.value)] || states[3];
    label.textContent = s.t;
    exp.textContent = s.ev;
    img.src = s.scr;
  });
}

function initCrownScaler() {
  const input = document.getElementById('crown-range');
  const watchEl = document.getElementById('voucher-watch-pip');
  if (!input || !watchEl) return;
  input.addEventListener('input', () => {
    const scale = 1 + (Number(input.value) / 100) * 0.26;
    watchEl.style.transform = `scale(${scale.toFixed(3)})`;
  });
}

function initQrModal() {
  const modal = document.getElementById('qr-modal');
  if (!modal) return;
  const qrImg = document.getElementById('qr-img');
  const qrIcon = document.getElementById('qr-app-icon');
  const qrName = document.getElementById('qr-app-name');
  const qrSearch = document.getElementById('qr-search-copy');
  const qrDirect = document.getElementById('qr-direct-link');
  const closeBtn = document.getElementById('qr-close');
  const tpl = modal.dataset.searchTpl || 'Or search <strong>“{app}”</strong> directly on the App Store.';

  const openQr = (appId) => {
    const app = APPS.find((a) => a.id === appId) || activeApp;
    qrImg.src = app.qr;
    qrImg.alt = `QR code for ${app.name}`;
    qrIcon.src = app.icon;
    qrName.textContent = app.name;
    qrSearch.innerHTML = tpl.replace('{app}', app.name);
    qrDirect.href = app.url;
    modal.hidden = false;
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-qr-open]');
    if (trigger) {
      e.preventDefault();
      openQr(trigger.dataset.qrOpen);
    }
  });
  closeBtn?.addEventListener('click', () => { modal.hidden = true; });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
  });
}

function initSpotlightModal() {
  const modal = document.getElementById('cmd-modal');
  if (!modal) return;
  const input = document.getElementById('cmd-input');
  const list = document.getElementById('cmd-results');
  const openBtn = document.getElementById('open-cmd');

  const renderList = (q = '') => {
    const norm = q.trim().toLowerCase();
    const matches = APPS.filter((a) =>
      !norm ||
      a.name.toLowerCase().includes(norm) ||
      tr(a.tagline).toLowerCase().includes(norm) ||
      a.devices.join(' ').toLowerCase().includes(norm)
    );
    list.innerHTML = matches.map((a) => `
      <button type="button" class="cmd-row" data-jump="${a.id}">
        <span class="cmd-row-left">
          <img src="${a.icon}" alt="">
          <span>
            <strong style="display:block;font-size:14px">${a.name}</strong>
            <span style="font-size:12px;color:var(--ink-muted)">${tr(a.tagline)}</span>
          </span>
        </span>
        <span style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted)">3D Stage →</span>
      </button>
    `).join('');

    list.querySelectorAll('[data-jump]').forEach((row) => {
      row.addEventListener('click', () => {
        const id = row.dataset.jump;
        modal.hidden = true;
        selectHeroApp(id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  };

  const openModal = () => {
    modal.hidden = false;
    input.value = '';
    renderList('');
    setTimeout(() => input.focus(), 20);
  };

  openBtn?.addEventListener('click', openModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  input?.addEventListener('input', () => renderList(input.value));

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      modal.hidden ? openModal() : (modal.hidden = true);
    } else if (e.key === 'Escape' && !modal.hidden) {
      modal.hidden = true;
    }
  });
}

function initLangDropdown() {
  const dd = document.querySelector('.lang-dropdown');
  const btn = dd?.querySelector('.lang-trigger');
  if (!dd || !btn) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dd.classList.toggle('open');
  });
  document.addEventListener('click', () => dd.classList.remove('open'));
}

function initHeaderObserver() {
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero-stage');
  if (!header || !hero) return;
  const io = new IntersectionObserver((entries) => {
    header.classList.toggle('in-hero', entries[0]?.isIntersecting ?? false);
  }, { threshold: 0.15 });
  io.observe(hero);
}

window.addEventListener('DOMContentLoaded', () => {
  initHero3D();
  syncCameraTabsForApp(activeApp);
  renderSpotlight();
  renderIntentStrip();
  initHardwareTilt3D();
  initPagewrightModes();
  initFilmLoupe();
  initChordTransposer();
  initWaveDJ();
  initSolarMeter();
  initCrownScaler();
  initQrModal();
  initSpotlightModal();
  initLangDropdown();
  initHeaderObserver();
  document.querySelectorAll('.apple-screen-slot video').forEach(v => v.addEventListener('timeupdate', () => { if (v.currentTime > 0.05 && !v.paused) v.classList.add('is-playing'); }));
});
