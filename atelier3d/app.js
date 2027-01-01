/* ==========================================================================
   ALPENLUME PRODUCTION 3D ATELIER CONTROLLER (10 LANGUAGES)
   ========================================================================== */

import { AlpenlumeStage3D } from './stage3d.js?v=3d17';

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
    phoneScreen: `${P}atelier3d/screens/photolume-iphone.jpg`,
    macScreen: `${P}dc/media/studio/crop.jpg`,
    ipadScreen: `${P}atelier3d/screens/photolume-ipad.jpg`,
    ipadLandscape: true,
    duoInnerScreen: `${P}atelier3d/screens/photolume-duo-inner.jpg`,
    duoOuterScreen: `${P}atelier3d/screens/photolume-duo-outer.jpg`,
    tagline: {
      en: 'Pro photo editor & 35mm / 120 film negative lab',
      pl: 'Profesjonalny edytor zdjęć i laboratorium negatywów 35mm / 120',
      de: 'Pro-Fotoeditor & Labor für 35mm- und 120-Filmnegative',
      fr: 'Éditeur photo pro & laboratoire de négatifs 35 mm / 120',
      it: 'Editor fotografico professionale e laboratorio per negativi 35mm / 120',
      es: 'Editor fotográfico profesional y laboratorio de negativos de 35 mm / 120',
      ru: 'Профессиональный редактор фото и лаборатория негативов 35 мм / 120',
      el: 'Επαγγελματικός επεξεργαστής φωτογραφιών & εργαστήριο αρνητικών φιλμ 35mm / 120',
      ja: 'プロ向け写真編集 & 35mm / 120 フィルムネガラボ',
      zh: '专业照片编辑器 & 35mm / 120 胶片底片实验室'
    },
    job: {
      en: 'Edit RAW photos & 35mm negatives',
      pl: 'Edytuj zdjęcia i negatywy 35mm',
      de: 'RAW-Fotos & 35mm-Negative entwickeln',
      fr: 'Retouchez photos RAW & négatifs 35 mm',
      it: 'Modifica foto RAW e negativi 35mm',
      es: 'Edita fotos RAW y negativos de 35 mm',
      ru: 'Редактирование RAW-фото и негативов 35 мм',
      el: 'Επεξεργαστείτε φωτογραφίες RAW & αρνητικά 35mm',
      ja: 'RAW 写真と 35mm ネガを編集',
      zh: '编辑 RAW 照片与 35mm 底片'
    },
    summary: {
      en: 'Auto Adjust, four colour wheels, tone curve, graduated & radial masks, dust removal and instant C-41 / B&W negative inversion. One purchase unlocks iPhone, iPad and Mac.',
      pl: 'Auto Adjust, cztery koła barw, krzywa tonalna, filtry połówkowe, usuwanie kurzu oraz wywoływanie negatywów. Jeden zakup odblokowuje iPhone, iPad i Mac.',
      de: 'Auto-Anpassung, vier Farbräder, Gradationskurve, Verlaufsfilter, Staubentfernung und Filmnegativ-Umwandlung. Ein Kauf schaltet iPhone, iPad und Mac frei.',
      fr: 'Réglage auto, quatre roues chromatiques, courbe de tons, masques dégradés et radiaux, élimination des poussières et inversion instantanée des négatifs C-41 / N&B. Un seul achat débloque iPhone, iPad et Mac.',
      it: 'Regolazione automatica, quattro ruote cromatiche, curva tonale, maschere sfumate e radiali, rimozione della polvere e inversione istantanea dei negativi C-41 / B/N. Un solo acquisto sblocca iPhone, iPad e Mac.',
      es: 'Ajuste automático, cuatro ruedas de color, curva tonal, máscaras degradadas y radiales, eliminación de polvo e inversión instantánea de negativos C-41 / blanco y negro. Una sola compra desbloquea iPhone, iPad y Mac.',
      ru: 'Автонастройка, четыре цветовых колеса, кривая тона, градиентные и радиальные маски, удаление пыли и мгновенная инверсия негативов C-41 / ч/б. Одна покупка открывает iPhone, iPad и Mac.',
      el: 'Αυτόματη προσαρμογή, τέσσερις τροχοί χρώματος, καμπύλη τόνων, κλιμακούμενες & ακτινικές μάσκες, αφαίρεση σκόνης και άμεση αντιστροφή αρνητικών C-41 / ασπρόμαυρων. Μία αγορά ξεκλειδώνει iPhone, iPad και Mac.',
      ja: 'Auto Adjust、4 つのカラーホイール、トーンカーブ、グラデーション＆円形マスク、ダスト除去、C-41 / 白黒ネガの即時反転。1 回の購入で iPhone、iPad、Mac が使えます。',
      zh: '自动调整、四个色轮、色调曲线、渐变与径向蒙版、除尘，以及即时 C-41 / 黑白底片反转。一次购买即可解锁 iPhone、iPad 和 Mac。'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac',
      fr: '3 jours gratuits · Un seul achat : iPhone, iPad & Mac',
      it: '3 giorni gratuiti · Un acquisto: iPhone, iPad e Mac',
      es: '3 días gratis · Una compra: iPhone, iPad y Mac',
      ru: '3 дня бесплатно · Одна покупка: iPhone, iPad и Mac',
      el: '3 δωρεάν ημέρες · Μία αγορά: iPhone, iPad & Mac',
      ja: '3日間無料 · 1 回の購入で iPhone、iPad、Mac',
      zh: '3 天免费 · 一次购买：iPhone、iPad 与 Mac'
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
    macScreen: `${P}atelier3d/screens/pagewright-mac-write.jpg`,
    ipadScreen: `${P}atelier3d/screens/pagewright-ipad.jpg`,
    ipadLandscape: false,
    duoInnerScreen: `${P}atelier3d/screens/pagewright-duo-inner.jpg`,
    duoOuterScreen: `${P}atelier3d/screens/pagewright-duo-outer.jpg`,
    tagline: {
      en: 'Documents (.docx), PDF studio, permanent redaction & scanner',
      pl: 'Dokumenty (.docx), edycja i trwała anonimizacja PDF oraz skaner',
      de: 'Dokumente (.docx), PDF-Studio, echtes Schwärzen & Scanner',
      fr: 'Documents (.docx), studio PDF, caviardage définitif et scanner',
      it: 'Documenti (.docx), studio PDF, oscuramento permanente e scanner',
      es: 'Documentos (.docx), estudio de PDF, censura permanente y escáner',
      ru: 'Документы (.docx), работа с PDF, необратимое закрашивание и сканер',
      el: 'Έγγραφα (.docx), στούντιο PDF, μόνιμη αφαίρεση περιεχομένου & σαρωτής',
      ja: '文書（.docx）、PDF スタジオ、完全な墨消し、スキャナー',
      zh: '文档 (.docx)、PDF 工作室、永久涂黑与扫描仪'
    },
    job: {
      en: 'Write .docx, sign & redact PDFs',
      pl: 'Pisz .docx, podpisuj i zamazuj PDF',
      de: '.docx schreiben, PDFs signieren & schwärzen',
      fr: 'Rédigez en .docx, signez et caviardez vos PDF',
      it: 'Scrivi .docx, firma e oscura PDF',
      es: 'Escribe .docx, firma y censura PDF',
      ru: 'Пишите .docx, подписывайте и закрашивайте PDF',
      el: 'Γράψτε .docx, υπογράψτε & αφαιρέστε περιεχόμενο από PDF',
      ja: '.docx の作成、PDF への署名と墨消し',
      zh: '撰写 .docx，签署并涂黑 PDF'
    },
    summary: {
      en: 'Write on real paper sheets, sign PDFs from a photo, permanently burn in redactions so hidden text cannot be extracted, and convert files offline on iPhone, iPad and Mac.',
      pl: 'Pisz na prawdziwych arkuszach, podpisuj PDF-y ze zdjęcia, trwale wypalaj zamazania tekstu poufnego i konwertuj pliki offline na iPhonie, iPadzie i Macu.',
      de: 'Auf echten Seiten schreiben, PDFs per Foto unterschreiben, vertrauliche Stellen dauerhaft einbrennen und Dateien offline auf iPhone, iPad und Mac umwandeln.',
      fr: 'Rédigez sur de vraies feuilles, signez des PDF à partir d’une photo, intégrez définitivement les caviardages pour que le texte masqué ne puisse pas être extrait, et convertissez vos fichiers hors ligne sur iPhone, iPad et Mac.',
      it: 'Scrivi su veri fogli di carta, firma i PDF da una foto, applica in modo permanente le oscurature perché il testo nascosto non possa essere estratto e converti i file offline su iPhone, iPad e Mac.',
      es: 'Escribe en hojas de papel de verdad, firma PDF a partir de una foto, aplica censuras permanentes para que el texto oculto no pueda extraerse y convierte archivos sin conexión en iPhone, iPad y Mac.',
      ru: 'Пишите на настоящих листах, подписывайте PDF по фото, необратимо закрашивайте фрагменты, чтобы скрытый текст нельзя было извлечь, и конвертируйте файлы офлайн на iPhone, iPad и Mac.',
      el: 'Γράψτε σε πραγματικά φύλλα χαρτιού, υπογράψτε PDF από φωτογραφία, εφαρμόστε μόνιμα αφαιρέσεις ώστε το κρυφό κείμενο να μην μπορεί να εξαχθεί και μετατρέψτε αρχεία εκτός σύνδεσης σε iPhone, iPad και Mac.',
      ja: '実際の用紙に書くように文書を作成し、写真から PDF に署名し、隠れた文字を抽出できないよう墨消しを完全に焼き込み、iPhone、iPad、Mac でオフラインのままファイルを変換します。',
      zh: '在真实纸张版式中撰写文档，用照片签署 PDF，永久烧录涂黑内容使隐藏文字无法提取，并在 iPhone、iPad 和 Mac 上离线转换文件。'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac',
      fr: '3 jours gratuits · Un seul achat : iPhone, iPad & Mac',
      it: '3 giorni gratuiti · Un acquisto: iPhone, iPad e Mac',
      es: '3 días gratis · Una compra: iPhone, iPad y Mac',
      ru: '3 дня бесплатно · Одна покупка: iPhone, iPad и Mac',
      el: '3 δωρεάν ημέρες · Μία αγορά: iPhone, iPad & Mac',
      ja: '3日間無料 · 1 回の購入で iPhone、iPad、Mac',
      zh: '3 天免费 · 一次购买：iPhone、iPad 与 Mac'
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
    tagline: {
      en: 'Chord charts, instant key transpose & live stage setlists',
      pl: 'Śpiewnik akordów, transpozycja jednym dotknięciem i setlisty na scenę',
      de: 'Akkordblätter, sofortiges Transponieren & Bühnen-Setlisten',
      fr: 'Grilles d’accords, transposition instantanée & setlists de scène en direct',
      it: 'Spartiti con accordi, trasposizione istantanea e scalette dal vivo',
      es: 'Cifrados, transposición instantánea y setlists en directo',
      ru: 'Аккордовые листы, мгновенное транспонирование и сет-листы для сцены',
      el: 'Φύλλα συγχορδιών, άμεση μεταφορά τονικότητας & ζωντανές λίστες σκηνής',
      ja: 'コード譜、即時キー変換、ライブのステージ用セットリスト',
      zh: '和弦谱、即时调式转换与现场歌单'
    },
    job: {
      en: 'Transpose chords & stage setlists',
      pl: 'Transponuj akordy i setlisty',
      de: 'Akkorde transponieren & Setlisten',
      fr: 'Transposez accords & setlists de scène',
      it: 'Trasponi accordi e scalette',
      es: 'Transpón acordes y setlists',
      ru: 'Транспонирование аккордов и сет-листы',
      el: 'Μεταφορά συγχορδιών & λίστες σκηνής',
      ja: 'コードの移調とステージ用セットリスト',
      zh: '和弦移调与现场歌单'
    },
    summary: {
      en: 'Turn any photographed sheet, PDF or text into a clean syllable-aligned chord chart. Transpose in one tap, suggest capo shapes and turn pages by pedal or MIDI.',
      pl: 'Zamień zdjęcie kartki, PDF lub tekst w czytelny zapis akordów nad sylabami. Zmieniaj tonację jednym ruchem i graj na żywo na iPhonie, iPadzie i Macu.',
      de: 'Foto, PDF oder Text wird zum sauberen Akkordblatt über jeder Silbe. Tonart mit einem Tipp wechseln, Kapo-Vorschläge und Seitenwechsel per Pedal oder MIDI.',
      fr: 'Transformez toute partition photographiée, tout PDF ou tout texte en grille d’accords nette, alignée sur les syllabes. Transposez d’une pression, suggérez des positions de capodastre et tournez les pages à la pédale ou en MIDI.',
      it: 'Trasforma qualsiasi foglio fotografato, PDF o testo in uno spartito di accordi pulito e allineato alle sillabe. Trasponi con un tocco, suggerisci posizioni del capotasto e gira le pagine con pedale o MIDI.',
      es: 'Convierte cualquier hoja fotografiada, PDF o texto en una cifra limpia alineada con las sílabas. Transpón con un toque, sugiere posiciones de cejilla y pasa páginas con pedal o MIDI.',
      ru: 'Превратите любой сфотографированный лист, PDF или текст в аккуратную аккордовую схему с выравниванием по слогам. Транспонируйте в одно касание, подсказывайте аппликатуры каподастра и листайте страницы педалью или по MIDI.',
      el: 'Μετατρέψτε οποιοδήποτε φωτογραφημένο φύλλο, PDF ή κείμενο σε καθαρό φύλλο συγχορδιών ευθυγραμμισμένο με τις συλλαβές. Μεταφορά με ένα πάτημα, προτάσεις σχημάτων καποτάστου και γύρισμα σελίδων με πεντάλ ή MIDI.',
      ja: '撮影した楽譜、PDF、テキストを、音節に揃った見やすいコード譜に変換。ワンタップで移調し、カポの形を提案し、フットペダルや MIDI でページをめくれます。',
      zh: '将任意拍摄的乐谱、PDF 或文本转换为整洁的音节对齐和弦谱。一键移调，推荐变调夹指型，并通过脚踏板或 MIDI 翻页。'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac',
      fr: '3 jours gratuits · Un seul achat : iPhone, iPad & Mac',
      it: '3 giorni gratuiti · Un acquisto: iPhone, iPad e Mac',
      es: '3 días gratis · Una compra: iPhone, iPad y Mac',
      ru: '3 дня бесплатно · Одна покупка: iPhone, iPad и Mac',
      el: '3 δωρεάν ημέρες · Μία αγορά: iPhone, iPad & Mac',
      ja: '3日間無料 · 1 回の購入で iPhone、iPad、Mac',
      zh: '3 天免费 · 一次购买：iPhone、iPad 与 Mac'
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
    phoneScreen: `${P}dc/shots/vowtable-01-room.jpg`,
    macScreen: `${P}dc/media/vowtable-mac/win-1-room.jpg`,
    ipadScreen: `${P}atelier3d/screens/vowtable-ipad-room.jpg`,
    ipadLandscape: false,
    tagline: {
      en: 'Scale venue floor plans, LiDAR scan & one-tap guest seating',
      pl: 'Sala weselna w skali, skan LiDAR i automatyczne sadzanie gości',
      de: 'Maßstabsgetreuer Saalplan, LiDAR-Scan & automatische Sitzordnung',
      fr: 'Plans de salle à l’échelle, scan LiDAR & placement des invités en un geste',
      it: 'Planimetrie in scala, scansione LiDAR e disposizione ospiti con un tocco',
      es: 'Planos a escala, escaneo LiDAR y asignación de invitados de un toque',
      ru: 'Планы зала в масштабе, сканирование LiDAR и рассадка гостей в одно касание',
      el: 'Κλιμακωτές κατόψεις χώρων, σάρωση LiDAR & τοποθέτηση καλεσμένων με ένα πάτημα',
      ja: '会場の間取りを実寸で、LiDAR スキャン、ワンタップのゲスト席次',
      zh: '按比例绘制场地平面图、LiDAR 扫描与一键宾客排座'
    },
    job: {
      en: 'Seat wedding guests to scale',
      pl: 'Rozsadź gości weselnych w skali',
      de: 'Hochzeitstische im Maßstab planen',
      fr: 'Placez les invités de mariage à l’échelle',
      it: 'Disponi gli ospiti in scala',
      es: 'Sienta a los invitados a escala',
      ru: 'Рассадка гостей в масштабе',
      el: 'Τοποθετήστε τους καλεσμένους του γάμου σε κλίμακα',
      ja: '披露宴のゲストを実寸で配席',
      zh: '按比例为婚礼宾客排座'
    },
    summary: {
      en: 'Draw your real wedding room to scale or scan it with LiDAR, auto-seat households harmoniously, print place cards & kitchen sheets, and run an entrance Mac display.',
      pl: 'Narysuj prawdziwą salę w skali lub zeskanuj ją LiDAR-em, rozsadź gości z poszanowaniem rodzin, wydrukuj winietki i postaw Maca przy wejściu.',
      de: 'Zeichne den echten Saal im Maßstab oder scanne ihn per LiDAR, setze Haushalte automatisch zusammen und drucke Tischkarten sowie Küchenpläne als PDF.',
      fr: 'Dessinez votre vraie salle de mariage à l’échelle ou scannez-la avec LiDAR, placez les foyers harmonieusement en automatique, imprimez marque-places et fiches cuisine, et affichez un écran d’entrée sur Mac.',
      it: 'Disegna la sala del tuo matrimonio in scala reale o scansionala con il LiDAR, distribuisci le famiglie in modo armonioso, stampa segnaposto e schede cucina e usa uno schermo Mac all\'ingresso.',
      es: 'Dibuja la sala de tu boda a escala o escanéala con LiDAR, asigna las familias de forma armoniosa, imprime tarjetas de asiento y hojas de cocina y usa una pantalla de Mac en la entrada.',
      ru: 'Нарисуйте зал для свадьбы в масштабе или отсканируйте его с LiDAR, гармонично рассадите семьи, распечатайте карточки мест и листы для кухни и запустите экран на Mac у входа.',
      el: 'Σχεδιάστε την πραγματική αίθουσα του γάμου σε κλίμακα ή σαρώστε την με LiDAR, τοποθετήστε αρμονικά τις οικογένειες αυτόματα, εκτυπώστε καρτελάκια θέσεων & φύλλα κουζίνας και εμφανίστε μια οθόνη Mac στην είσοδο.',
      ja: '実際の披露宴会場を実寸で描くか LiDAR でスキャンし、家族単位で調和よく自動配席、席札とキッチン用シートを印刷、入口の Mac ディスプレイも動かせます。',
      zh: '按比例绘制真实的婚宴厅，或用 LiDAR 扫描；智能按家庭和谐排座，打印座位卡与厨房清单，并在入口处运行 Mac 显示屏。'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Mac',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Mac',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Mac',
      fr: '3 jours gratuits · Un seul achat : iPhone, iPad & Mac',
      it: '3 giorni gratuiti · Un acquisto: iPhone, iPad e Mac',
      es: '3 días gratis · Una compra: iPhone, iPad y Mac',
      ru: '3 дня бесплатно · Одна покупка: iPhone, iPad и Mac',
      el: '3 δωρεάν ημέρες · Μία αγορά: iPhone, iPad & Mac',
      ja: '3日間無料 · 1 回の購入で iPhone、iPad、Mac',
      zh: '3 天免费 · 一次购买：iPhone、iPad 与 Mac'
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
    phoneScreen: `${P}atelier3d/screens/wavedj-iphone-3.jpg`,
    ipadScreen: `${P}atelier3d/screens/wavedj-ipad.jpg`,
    ipadLandscape: false,
    macScreen: `${P}atelier3d/screens/wavedj-mac.jpg`,
    tagline: {
      en: 'Beat-matched Flow player & 4-deck DJ Pro console for music you own',
      pl: 'Odtwarzacz Flow z przejściami w rytmie oraz 4-deckowa konsola DJ Pro',
      de: 'Beat-synchroner Flow-Player & 4-Deck-DJ-Pro-Konsole für eigene Musik',
      fr: 'Lecteur Flow calé sur le tempo & console DJ Pro à 4 platines pour votre musique',
      it: 'Player Flow sincronizzato sul beat e console DJ Pro a 4 deck per la tua musica',
      es: 'Reproductor Flow sincronizado al beat y consola DJ Pro de 4 decks para tu música',
      ru: 'Плеер Flow с синхронизацией по ритму и DJ Pro-пульт на 4 деки для вашей музыки',
      el: 'Αναπαραγωγή Flow με ταύτιση ρυθμού & κονσόλα 4 δίσκων DJ Pro για τη μουσική σας',
      ja: 'お手持ちの音楽のためのビートマッチ Flow プレーヤーと 4 デッキ DJ Pro コンソール',
      zh: '为您自有音乐打造的节拍匹配 Flow 播放器与 4 台唱机 DJ Pro 控制台'
    },
    job: {
      en: 'Mix my own FLAC/MP3 music',
      pl: 'Miksuj własną muzykę FLAC/MP3',
      de: 'Eigene FLAC/MP3-Musik mixen',
      fr: 'Mixez ma musique FLAC/MP3',
      it: 'Mixa la mia musica FLAC/MP3',
      es: 'Mezcla mi música FLAC/MP3',
      ru: 'Микшируйте мою музыку FLAC/MP3',
      el: 'Μίξτε τη δική μου μουσική FLAC/MP3',
      ja: '自分の FLAC / MP3 音楽をミックス',
      zh: '混合我自己的 FLAC/MP3 音乐'
    },
    summary: {
      en: 'Plays your own lossless and MP3 files with harmonic Camelot mixing, timed energy-arc sets that finish on the exact minute, or a full 2/4-deck Pro DJ console.',
      pl: 'Gra Twoją własną kolekcję muzyki z dopasowaniem tempa i tonacji Camelot, układa set co do minuty z łukiem energii lub otwiera pełną konsolę DJ Pro.',
      de: 'Spielt deine eigenen FLAC-, ALAC- und MP3-Dateien mit harmonischen Übergängen im Takt, zeitgenauen Sets oder einer vollen 4-Deck-DJ-Konsole.',
      fr: 'Lit vos fichiers sans perte et MP3 avec mixage harmonique Camelot, sets à arc d’énergie chronométrés qui se terminent à la minute près, ou une console DJ Pro complète à 2/4 platines.',
      it: 'Riproduce i tuoi file lossless e MP3 con mix armonico Camelot, set con archi energetici a tempo che finiscono al minuto esatto, oppure una console DJ Pro completa a 2/4 deck.',
      es: 'Reproduce tus archivos sin pérdida y MP3 con mezcla armónica Camelot, sets de arco energético con tiempo que terminan en el minuto exacto, o una consola DJ Pro completa de 2/4 decks.',
      ru: 'Воспроизводит ваши файлы без потерь и MP3 с гармоничным микшированием Camelot, наборы с энергетической дугой по таймеру, которые заканчиваются в нужную минуту, или полноценный DJ Pro-пульт на 2/4 деки.',
      el: 'Παίζει τα δικά σας αρχεία χωρίς απώλειες και MP3 με αρμονικό μείγμα Camelot, σετ ενέργειας με χρονισμό που τελειώνουν στο ακριβές λεπτό, ή μια πλήρη κονσόλα Pro DJ 2/4 δίσκων.',
      ja: 'お手持ちのロスレスと MP3 ファイルを再生。ハーモニックな Camelot ミックス、正確な分数で終わる時間指定のエナジーアーク・セット、または本格的な 2/4 デッキの Pro DJ コンソールに対応。',
      zh: '播放您自有的无损与 MP3 文件，支持和谐的 Camelot 混音、精确到分钟结束的定时能量弧组曲，或完整的 2/4 台唱机 Pro DJ 控制台。'
    },
    offer: {
      en: '3 free days · One-time purchase, zero subscription',
      pl: '3 dni za darmo · Jednorazowy zakup, zero abonamentu',
      de: '3 Gratistage · Einmalkauf, kein Abo',
      fr: '3 jours gratuits · Achat unique, zéro abonnement',
      it: '3 giorni gratuiti · Acquisto una tantum, zero abbonamenti',
      es: '3 días gratis · Compra única, cero suscripciones',
      ru: '3 дня бесплатно · Разовая покупка, никаких подписок',
      el: '3 δωρεάν ημέρες · Εφάπαξ αγορά, μηδέν συνδρομές',
      ja: '3日間無料 · 1 回限りの購入、サブスクリプションなし',
      zh: '3 天免费 · 一次性购买，零订阅'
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
    tagline: {
      en: 'Speak the job on site, send a finished PDF quotation & invoice',
      pl: 'Podyktuj zlecenie u klienta i wyślij gotową wycenę oraz fakturę PDF',
      de: 'Auftrag vor Ort einsprechen, fertiges PDF-Angebot & Rechnung senden',
      fr: 'Dictez le chantier sur place, envoyez un devis PDF finalisé & une facture',
      it: 'Detta il lavoro in cantiere, invia un preventivo PDF e una fattura',
      es: 'Dicta el trabajo en obra y envía un presupuesto PDF y una factura',
      ru: 'Продиктуйте работу на объекте и отправьте готовое PDF-предложение и счёт',
      el: 'Πείτε τη δουλειά επιτόπου, στείλτε έτοιμη προσφορά PDF & τιμολόγιο',
      ja: '現場で話すだけで、完成した PDF の見積書と請求書を送信',
      zh: '现场口述工作内容，发送完成的 PDF 报价单与发票'
    },
    job: {
      en: 'Quote a job by voice on site',
      pl: 'Wyceń zlecenie głosem u klienta',
      de: 'Angebot per Sprache vor Ort',
      fr: 'Chiffrez un chantier à la voix sur place',
      it: 'Preventiva un lavoro a voce sul posto',
      es: 'Presupuesta un trabajo por voz en obra',
      ru: 'Оценивайте работу голосом на объекте',
      el: 'Προσφορά δουλειάς με φωνή επιτόπου',
      ja: '現場で音声から見積もり',
      zh: '现场语音报价'
    },
    summary: {
      en: 'Built for tradespeople, contractors and consultants who quote on site: dictate items, scan client details, verify profit margins and turn quotes into invoices.',
      pl: 'Dla wykonawców, serwisantów i doradców w terenie: powiedz zakres prac, zeskanuj dane klienta, sprawdź marżę i jednym ruchem wystaw fakturę.',
      de: 'Für Handwerker und Dienstleister vor Ort: Positionen diktieren, Kundendaten scannen, Marge prüfen und Angebote sofort in Rechnungen verwandeln.',
      fr: 'Conçue pour les artisans, entrepreneurs et consultants qui établissent leurs devis sur place : dictez les prestations, scannez les coordonnées client, vérifiez les marges et transformez les devis en factures.',
      it: 'Pensata per artigiani, imprenditori edili e consulenti che preventivano sul posto: detta le voci, scansiona i dati del cliente, verifica i margini di profitto e trasforma i preventivi in fatture.',
      es: 'Pensada para profesionales de oficios, contratistas y consultores que presupuestan en obra: dicta las partidas, escanea los datos del cliente, verifica los márgenes de beneficio y convierte los presupuestos en facturas.',
      ru: 'Создано для мастеров, подрядчиков и консультантов, которые оценивают работу на объекте: диктуйте позиции, сканируйте данные клиента, проверяйте маржу и превращайте коммерческие предложения в счета.',
      el: 'Σχεδιασμένο για τεχνίτες, εργολάβους και συμβούλους που κάνουν προσφορές επιτόπου: υπαγορεύστε κονδύλια, σαρώστε στοιχεία πελατών, ελέγξτε τα περιθώρια κέρδους και μετατρέψτε τις προσφορές σε τιμολόγια.',
      ja: '現場で見積もりを出す職人、請負業者、コンサルタント向け。項目を口述し、顧客情報をスキャンし、利益率を確認し、見積書を請求書に変換します。',
      zh: '专为在现场报价的技术工人、承包商与顾问打造：口述项目、扫描客户信息、核算利润率，并将报价单转为发票。'
    },
    offer: {
      en: '3 free days · One purchase on iPhone & iPad',
      pl: '3 dni za darmo · Jeden zakup na iPhone i iPad',
      de: '3 Gratistage · Ein Kauf auf iPhone & iPad',
      fr: '3 jours gratuits · Un seul achat sur iPhone & iPad',
      it: '3 giorni gratuiti · Un acquisto su iPhone e iPad',
      es: '3 días gratis · Una compra en iPhone y iPad',
      ru: '3 дня бесплатно · Одна покупка на iPhone и iPad',
      el: '3 δωρεάν ημέρες · Μία αγορά σε iPhone & iPad',
      ja: '3日間無料 · iPhone と iPad で 1 回の購入',
      zh: '3 天免费 · iPhone 与 iPad 一次购买'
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
    watchScreen: `${P}atelier3d/screens/voucherlume-watch.jpg`,
    tagline: {
      en: 'Loyalty cards, gift balances & scannable Watch barcodes',
      pl: 'Karty lojalnościowe, bony podarunkowe i kody kreskowe na Apple Watch',
      de: 'Kundenkarten, Guthaben & scannbare Barcodes auf der Apple Watch',
      fr: 'Cartes de fidélité, soldes cadeaux & codes-barres scannables sur Watch',
      it: 'Carte fedeltà, saldi regalo e codici a barre su Apple Watch',
      es: 'Tarjetas de fidelidad, saldos de regalo y códigos de barras en Apple Watch',
      ru: 'Карты лояльности, остатки подарочных карт и штрихкоды на Apple Watch',
      el: 'Κάρτες πιστότητας, υπόλοιπα δωροκαρτών & σαρώσιμα barcode Watch',
      ja: 'ポイントカード、ギフト残高、スキャン可能な Watch のバーコード',
      zh: '会员卡、礼品卡余额与可扫描的手表条形码'
    },
    job: {
      en: 'Cards & barcodes on Apple Watch',
      pl: 'Karty i kody na Apple Watch',
      de: 'Karten & Barcodes auf der Watch',
      fr: 'Cartes & codes-barres sur Apple Watch',
      it: 'Carte e codici a barre su Apple Watch',
      es: 'Tarjetas y códigos de barras en Apple Watch',
      ru: 'Карты и штрихкоды на Apple Watch',
      el: 'Κάρτες & barcode στο Apple Watch',
      ja: 'Apple Watch のカードとバーコード',
      zh: 'Apple Watch 上的卡片与条形码'
    },
    summary: {
      en: 'Every loyalty card, gift voucher and membership barcode on iPhone and Apple Watch — scale the barcode with the Digital Crown and get alerted before balances expire.',
      pl: 'Wszystkie karty, vouchery i bilety z prawdziwym kodem kreskowym na iPhonie i zegarku Apple Watch (powiększanym koronką Digital Crown) oraz alarmem ważności.',
      de: 'Kundenkarten, Gutscheine und Tickets mit echtem Barcode auf iPhone und Apple Watch — per Digital Crown vergrößerbar, inklusive Ablauf-Erinnerung.',
      fr: 'Chaque carte de fidélité, bon cadeau et code-barres d’adhésion sur iPhone et Apple Watch — ajustez la taille du code-barres avec la Digital Crown et soyez alerté avant l’expiration des soldes.',
      it: 'Ogni carta fedeltà, buono regalo e codice a barre di abbonamento su iPhone e Apple Watch — ingrandisci il codice con la Corona digitale e ricevi un avviso prima che i saldi scadano.',
      es: 'Cada tarjeta de fidelidad, vale regalo y código de socio en iPhone y Apple Watch: amplía el código de barras con la Corona digital y recibe un aviso antes de que caduquen los saldos.',
      ru: 'Каждая карта лояльности, подарочный ваучер и штрихкод членства на iPhone и Apple Watch — масштабируйте штрихкод колёсиком Digital Crown и получайте уведомления до истечения остатков.',
      el: 'Κάθε κάρτα πιστότητας, δωροκάρτα και barcode μέλους σε iPhone και Apple Watch — κλιμακώστε το barcode με τον Digital Crown και λάβετε ειδοποίηση πριν λήξουν τα υπόλοιπα.',
      ja: 'ポイントカード、ギフト券、会員バーコードをすべて iPhone と Apple Watch で管理。デジタルクラウンでバーコードを拡大でき、残高の有効期限前に通知を受け取れます。',
      zh: '所有会员卡、礼品券与会员条形码均可在 iPhone 和 Apple Watch 上使用——用数码表冠缩放条形码，并在余额过期前收到提醒。'
    },
    offer: {
      en: '3 free days · One purchase: iPhone, iPad & Watch',
      pl: '3 dni za darmo · Jeden zakup: iPhone, iPad i Watch',
      de: '3 Gratistage · Ein Kauf: iPhone, iPad & Watch',
      fr: '3 jours gratuits · Un seul achat : iPhone, iPad & Watch',
      it: '3 giorni gratuiti · Un acquisto: iPhone, iPad e Watch',
      es: '3 días gratis · Una compra: iPhone, iPad y Watch',
      ru: '3 дня бесплатно · Одна покупка: iPhone, iPad и Watch',
      el: '3 δωρεάν ημέρες · Μία αγορά: iPhone, iPad & Watch',
      ja: '3日間無料 · 1 回の購入で iPhone、iPad、Watch',
      zh: '3 天免费 · 一次购买：iPhone、iPad 与 Watch'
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
    phoneScreen: `${P}atelier3d/screens/clinicday-iphone.jpg`,
    ipadScreen: `${P}atelier3d/screens/clinicday-ipad.jpg`,
    ipadLandscape: false,
    watchScreen: `${P}atelier3d/screens/clinicday-watch.jpg`,
    tagline: {
      en: 'Catches doctor appointments from SMS & mail straight into Calendar',
      pl: 'Wyłapuje wizyty lekarskie z SMS-ów i e-maili prosto do Kalendarza',
      de: 'Erkennt Arzttermine aus SMS & E-Mails direkt für den Kalender',
      fr: 'Repère les rendez-vous médicaux dans les SMS et e-mails et les ajoute directement à l’agenda',
      it: 'Porta direttamente in Calendario gli appuntamenti medici da SMS e posta',
      es: 'Pasa las citas médicas de SMS y correo directamente al Calendario',
      ru: 'Переносит записи к врачу из SMS и почты прямо в «Календарь»',
      el: 'Μεταφέρει ραντεβού γιατρού από SMS & email κατευθείαν στο Ημερολόγιο',
      ja: 'SMS とメールの通院予約を、そのままカレンダーへ',
      zh: '自动将短信与邮件中的就诊预约直接加入日历'
    },
    job: {
      en: 'Save clinic SMS to Calendar',
      pl: 'Wizyty lekarskie z SMS do Kalendarza',
      de: 'Arzt-SMS in den Kalender übernehmen',
      fr: 'Enregistrer les SMS de clinique dans l’agenda',
      it: 'Salva gli SMS della clinica in Calendario',
      es: 'Guarda los SMS de la clínica en el Calendario',
      ru: 'Сохраняйте SMS клиники в «Календарь»',
      el: 'Αποθήκευση SMS κλινικής στο Ημερολόγιο',
      ja: 'クリニックの SMS をカレンダーに保存',
      zh: '将诊所短信保存到日历'
    },
    summary: {
      en: 'Clinic texted you a date? Clinicday spots the doctor, clinic and hour on-device, asks “Save it?” and sets reminders days and hours ahead for the whole family.',
      pl: 'Przychodnia przysłała termin? Clinicday rozpoznaje datę, lekarza i adres na urządzeniu, pyta „Zapisać?” i ustawia przypomnienia dla całej rodziny.',
      de: 'Praxis schickt einen Termin per SMS? Clinicday erkennt Datum, Arzt und Ort auf dem Gerät, fragt „Speichern?“ und erinnert rechtzeitig vorher.',
      fr: 'La clinique vous a envoyé une date ? Clinicday repère le médecin, la clinique et l’heure sur l’appareil, demande « L’enregistrer ? » et programme des rappels plusieurs jours et heures à l’avance pour toute la famille.',
      it: 'La clinica ti ha mandato una data via SMS? Clinicday riconosce sul dispositivo medico, clinica e ora, chiede «Salvarlo?» e imposta promemoria con giorni e ore di anticipo per tutta la famiglia.',
      es: '¿La clínica te ha enviado una fecha por SMS? Clinicday detecta en el dispositivo al médico, la clínica y la hora, pregunta «¿Guardarla?» y configura recordatorios con días y horas de antelación para toda la familia.',
      ru: 'Клиника прислала дату по SMS? Clinicday на устройстве находит врача, клинику и время, спрашивает «Сохранить?» и ставит напоминания за дни и часы для всей семьи.',
      el: 'Σας έστειλε η κλινική ημερομηνία με SMS; Το Clinicday εντοπίζει γιατρό, κλινική και ώρα στη συσκευή, ρωτά «Να το αποθηκεύσω;» και ορίζει υπενθυμίσεις μέρες και ώρες νωρίτερα για όλη την οικογένεια.',
      ja: 'クリニックから日時が届きましたか？ Clinicday が端末内で医師、クリニック、時間を見つけ、「保存しますか？」と確認し、家族全員に数日前・数時間前のリマインダーを設定します。',
      zh: '诊所发短信告知日期了？Clinicday 在设备端识别医生、诊所与时间，询问“保存吗？”，并为全家设置提前数日、数小时的提醒。'
    },
    offer: {
      en: '3 free days · One purchase on iPhone & iPad',
      pl: '3 dni za darmo · Jeden zakup na iPhone i iPad',
      de: '3 Gratistage · Ein Kauf auf iPhone & iPad',
      fr: '3 jours gratuits · Un seul achat sur iPhone & iPad',
      it: '3 giorni gratuiti · Un acquisto su iPhone e iPad',
      es: '3 días gratis · Una compra en iPhone y iPad',
      ru: '3 дня бесплатно · Одна покупка на iPhone и iPad',
      el: '3 δωρεάν ημέρες · Μία αγορά σε iPhone & iPad',
      ja: '3日間無料 · iPhone と iPad で 1 回の購入',
      zh: '3 天免费 · iPhone 与 iPad 一次购买'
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
      de: 'Kündigungsfristen aus Verträgen, rechtzeitiger Alarm & Kündigungsbrief',
      fr: 'Délais de préavis des contrats, alertes anticipées & lettres de résiliation',
      it: 'Scadenze dei preavvisi contrattuali, avvisi anticipati e lettere di disdetta',
      es: 'Plazos de preaviso de contratos, alarmas anticipadas y cartas de cancelación',
      ru: 'Сроки уведомлений по договорам, ранние напоминания и письма о расторжении',
      el: 'Προθεσμίες ειδοποίησης συμβολαίων, έγκαιρες ειδοποιήσεις & επιστολές ακύρωσης',
      ja: '契約の解約予告期限、早めのアラート、解約通知書',
      zh: '合同通知期限、提前提醒与取消函'
    },
    job: {
      en: 'Cancel contracts before renewal',
      pl: 'Pilnuj terminów wypowiedzenia umów',
      de: 'Kündigungsfristen rechtzeitig wahren',
      fr: 'Résiliez vos contrats avant renouvellement',
      it: 'Disdici i contratti prima del rinnovo',
      es: 'Cancela los contratos antes de la renovación',
      ru: 'Расторгайте договоры до продления',
      el: 'Ακυρώστε συμβόλαια πριν από την ανανέωση',
      ja: '更新前に契約を解約',
      zh: '续约前取消合同'
    },
    summary: {
      en: 'Reads gym, telecom or insurance contracts on your device, calculates the exact last day to give notice, rings days ahead and drafts the ready-to-send letter.',
      pl: 'Odczytuje umowy siłowni, operatora czy ubezpieczenia na urządzeniu, wylicza ostatni dzień na wypowiedzenie, dzwoni wcześniej i pisze gotowe pismo.',
      de: 'Berechnet den letzten Kündigungstag aus Fitness-, Mobilfunk- oder Versicherungsverträgen, klingelt Tage vorher und erstellt das fertige Schreiben.',
      fr: 'Lit sur votre appareil les contrats de salle de sport, de télécom ou d’assurance, calcule le dernier jour exact pour résilier, sonne plusieurs jours à l’avance et rédige la lettre prête à envoyer.',
      it: 'Legge sul dispositivo i contratti di palestra, telefonia o assicurazione, calcola l\'esatto ultimo giorno per dare preavviso, suona giorni prima e prepara la lettera pronta da inviare.',
      es: 'Lee en tu dispositivo los contratos de gimnasio, telefonía o seguros, calcula el último día exacto para avisar, avisa con días de antelación y redacta la carta lista para enviar.',
      ru: 'Считывает на вашем устройстве договоры с фитнес-клубами, операторами связи или страховыми, вычисляет точный последний день для уведомления, предупреждает за несколько дней и готовит письмо, которое можно сразу отправить.',
      el: 'Διαβάζει συμβόλαια γυμναστηρίου, τηλεπικοινωνιών ή ασφάλισης στη συσκευή σας, υπολογίζει την ακριβή τελευταία ημέρα ειδοποίησης, χτυπά μέρες νωρίτερα και συντάσσει την επιστολή, έτοιμη για αποστολή.',
      ja: 'ジム、通信、保険の契約を端末内で読み取り、解約通知の正確な最終日を計算し、数日前に通知し、すぐに送れる手紙を下書きします。',
      zh: '在设备端读取健身、电信或保险合同，计算准确的最后通知日期，提前数日提醒，并起草可直接发送的信函。'
    },
    offer: {
      en: '3 free days · One purchase on iPhone & iPad',
      pl: '3 dni za darmo · Jeden zakup na iPhone i iPad',
      de: '3 Gratistage · Ein Kauf auf iPhone & iPad',
      fr: '3 jours gratuits · Un seul achat sur iPhone & iPad',
      it: '3 giorni gratuiti · Un acquisto su iPhone e iPad',
      es: '3 días gratis · Una compra en iPhone y iPad',
      ru: '3 дня бесплатно · Одна покупка на iPhone и iPad',
      el: '3 δωρεάν ημέρες · Μία αγορά σε iPhone & iPad',
      ja: '3日間無料 · iPhone と iPad で 1 回の購入',
      zh: '3 天免费 · iPhone 与 iPad 一次购买'
    }
  }
];

const TOUR_FALLBACK = {"ru": ["clinicday.html"], "el": ["chordstand.html", "clinicday.html"], "ja": ["clinicday.html"], "zh": ["clinicday.html"]};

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
  const hasDuo = Boolean(app.duoInnerScreen || app.duoOuterScreen);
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
  if (spTour && activeApp.tourPage) spTour.href = (TOUR_FALLBACK[PAGE_LANG] || []).includes(activeApp.tourPage) ? `../${activeApp.tourPage}` : activeApp.tourPage;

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
        phoneImg.src = `${P}atelier3d/screens/pagewright-iphone-redact.jpg`;
      } else {
        macImg.src = `${P}atelier3d/screens/pagewright-mac-write.jpg`;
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
        phoneImg.src = `${P}atelier3d/screens/wavedj-iphone-set.jpg`;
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

function initClmpModes() {
  const img = document.getElementById('clmp-phone-img');
  document.querySelectorAll('[data-clmp-screen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-clmp-screen]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      img.src = `${P}atelier3d/screens/${btn.dataset.clmpScreen}.jpg`;
    });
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
  initClmpModes();
  initCrownScaler();
  initQrModal();
  initSpotlightModal();
  initLangDropdown();
  initHeaderObserver();
  document.querySelectorAll('.apple-screen-slot video').forEach(v => v.addEventListener('timeupdate', () => { if (v.currentTime > 0.05 && !v.paused) v.classList.add('is-playing'); }));
});

document.addEventListener('click', (e) => {
  const dev = e.target.closest('.real-iphone, .real-mac, .real-ipad-portrait, .real-watch, .real-duo, .real-duo-outer');
  if (!dev || e.target.closest('a, button')) return;
  const box = dev.closest('article, section');
  const link = box && box.querySelector('a.tour-pill-btn');
  if (link) location.href = link.href;
});
