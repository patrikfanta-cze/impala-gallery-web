// Sestaví index.html z dat níže. Spuštění: node build.js
const fs = require('fs');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const TEL = '+420 602 255 279', TEL_WA = '420602255279', MAIL = 'impala-gallery@email.cz';

// Autoři (texty vychází z medailonů z výstavy Žlutý Kopec, Brno 2026–2027)
const authors = [
  { id: 'abas', name: 'Abas Mbuka Kiando', years: 'nar. 1975, Dar es Salaam', tag: 'Mistr velkoformátových pláten',
    text: 'Patří k nejvýznamnějším současným představitelům stylu Tingatinga. Tvoří v klidu nezávislého ateliéru u historického Bagamoya a svým plátnům dává mimořádnou preciznost a vnitřní klid. V roce 2013 mu v Tokiu uspořádali autorskou výstavu, na kterou zavítal tehdejší tanzanský prezident Jakaya Kikwete. S galerií ho pojí přátelství od roku 2004, kdy pan Širš koupil jeho první obraz s divokými kočkami.' },
  { id: 'abdallah', name: 'Abdallah Saidi Chilamboni', years: 'nar. 1971, Tunduru', tag: 'Inovátor stylu Tingatinga',
    text: 'Přinesl do tanzanské malby hustě zaplněná plátna, kde se zvířata proplétají s bujnou vegetací, kruhové kompozice ryb a jemné tečkování, kterými se styl proslavil po celém světě. Na EXPO 2000 v Hannoveru vyzdobil celý tanzanský pavilon. První samostatnou výstavu v Česku mu galerie uspořádala v Brně v roce 2018.' },
  { id: 'bavon', name: 'Bavon Gilles Mrope', years: 'nar. 1980, Masasi', tag: 'Mistr safari a rybích kolotočů',
    text: 'Žije a tvoří v Dar es Salaamu. Plátna si sám připravuje a pak dlouho do noci nanáší vrstvy tradičních lesklých emailových barev, které dávají obrazům sytost a hloubku. V roce 2015 tři měsíce reprezentoval Tanzanii na světové výstavě EXPO v Miláně. Pro galerii maluje laskavé safari výjevy a takzvané rybí kolotoče.' },
  { id: 'lukas', name: 'Lukas Ndunguru', years: 'nar. 1987, Kilimani', tag: 'Mistr barev a zvířecí hravosti',
    text: 'Proslul rybníky plnými ryb a velkými plátny, na nichž pomocí jemného tečkování spojuje divoká zvířata s baobaby a savanou. Jeho obrazy jsou ve sbírkách v Japonsku, Švýcarsku, Švédsku, Jižní Koreji, Číně, Kanadě i v Česku. Dlouhá léta bylo téměř nemožné jeho díla získat, skupovali je sběratelé z Japonska.' },
  { id: 'noel', name: 'Noel Peter Kambili', years: 'nar. 1976, Dar es Salaam', tag: 'Mistr detailu a malíř motýlů',
    text: 'Je pevnou součástí velké rodiny Tingatinga, příbuzný zakladatele stylu Edwarda Saidiho Tingatingy. Jako samostatný umělec tvoří od 21. ledna 1997 a stal se učitelem svého mladšího bratra Raymonda. Proslavil se jemnou prací s detailem a malbou motýlů.' },
  { id: 'raymond', name: 'Raymond Peter Kambili', years: 'nar. 1986, Dar es Salaam', tag: 'Podmořský svět a barevní ptáci',
    text: 'Samostatně tvoří od roku 2008. Maluje hejna ryb a korálové útesy v dynamických spirálových kompozicích a pestrobarevné ptáky. Jeho díla sbírají lidé v Japonsku, Koreji, Švýcarsku i Švédsku. V Japonsku také na školách vyučoval techniku malby emailem na plátno.' },
  { id: 'ally', name: 'Ally Wasia', years: 'z vesnice Nakapanya, Tanzanie', tag: 'Tropické květy, ptáčci a vážky',
    text: 'Nejmladší z malířských bratří Wasiových. Je plachý a málomluvný, o to řečnější jsou jeho obrazy: precizní květinové kompozice s ptáčky a vážkami, ale také žirafy na vzorovaném pozadí a savanové scenérie. Mezi sběrateli patří k nejoblíbenějším.' },
  { id: 'ramadhani', name: 'Ramadhani Omari Sarange', years: 'nar. 1984, Kisarawe', tag: 'Masajské motivy, styl Sarange Art',
    text: 'Z klasických schémat malířského družstva se vymanil a vytvořil vlastní styl Sarange Art, v němž se tradiční kultura Masajů a hudba Afriky setkávají s moderní minimalistickou zkratkou. Jeho obraz Maasai byl v roce 2013 zařazen do světové sbírky Imago Mundi.' },
  { id: 'zuberi', name: 'Daimu Zuberi Maulana', years: '1973 – 2026', tag: 'Mistr, po kterém zůstala vzácná díla',
    text: 'Patřil k nejvyhledávanějším a nejprodávanějším autorům stylu Tingatinga a byl příbuzný jeho zakladatele. Proslul kulatými hrochy s dlouhými vousy. Maloval až dvanáct hodin denně a poptávka po jeho obrazech byla tak velká, že je bylo téměř nemožné sehnat. Zemřel 27. dubna 2026.' },
  { id: 'saidi', name: 'Saidi Omary', years: '1979 – 2017', tag: 'Inovátor střední generace',
    text: 'Nejraději maloval africkou přírodu: dravé kočky, antilopy a slony. Vystavoval v Tanzanii, Německu, Švédsku, Dánsku i v Brně. Byl to skromný a vděčný člověk a blízký přítel pana Širše. Jeho díla jsou dnes vzácná.' },
];

// Díla. author: id z pole authors, nebo 'mzuguno' / 'styl'
const works = [
  { id: 'g01', title: 'Denní safari', author: 'bavon', size: '122 × 85 cm', frame: 'ručně zhotovený dvoubarevný rám od mistra rámaře Bohumila Kulíka ze Svratky',
    alt: 'Obraz Denní safari: žirafy, sloni a zebry pod zasněženým Kilimandžárem',
    text: 'Hluboký klid africké divočiny. Pod zasněženým Kilimandžárem a horou Meru spolu v souladu žijí žirafy, sloni, zebry, nosorožci i hroši. Typickým znakem Mropeho rukopisu jsou vlídné, lehce hravé výrazy zvířecích tváří. Okrová a terakotová savana a blankytné nebe dostávají od lesklých emailových barev zářivou hloubku.' },
  { id: 'g02', title: 'Africká idyla, Kilimandžáro', author: 'noel', size: '104 × 85 cm', frame: 'sytě červený rám od mistra rámaře Bohumila Kulíka ze Svratky',
    alt: 'Obraz Africká idyla: šelmy a býložravci pod Kilimandžárem v červeném rámu',
    text: 'Šelmy a býložravci sdílejí prostor pod zasněženým vrcholem Kilimandžára. V kompozici je ukrytý tichý příběh péče: sloní mládě v bezpečném stínu matky, dvojice žiraf, zebry. Zářivá obloha a lesklé emailové barvy dělají z obrazu radost, která prozáří celý pokoj.' },
  { id: 'g03', title: 'Leopard mezi bílými květy', author: 'styl', size: '', frame: '',
    alt: 'Obraz leoparda tečkovaného mezi bílými květy', text: 'Tečkovaná srst leoparda se ztrácí mezi bílými květy. Jemné tečkování je pro styl Tingatinga typické a na lesklém emailu vytváří hloubku i rytmus.' },
  { id: 'g04', title: 'Žirafy a zebry v savaně', author: 'abas', size: '', frame: 'oranžový rám',
    alt: 'Obraz žiraf, zeber a savanových zvířat v oranžovém rámu', text: 'Rodinné skupiny žiraf a zeber v savaně, kolem nich lvi, leopardi a pestré ptactvo. Velkoformátové plátno s klidem a precizností, podle kterých poznáte Abase Mbuku.' },
  { id: 'g05', title: 'Hroší maminka a žirafy', author: 'styl', size: '', frame: 'oranžový rám',
    alt: 'Obraz modrého hrocha s mládětem a žiraf na růžovém pozadí', text: 'Modrá hroší maminka s mládětem a dvě žirafy před sytě červenorůžovým nebem, kolem pestří ptáci a baobab. Veselý obraz, který rozzáří dětský pokoj i obývák.' },
  { id: 'g06', title: 'Sloní rodina', author: 'lukas', size: '', frame: 'oranžový rám',
    alt: 'Obraz modrých slonů s mláďaty a ptáky v oranžovém rámu', text: 'Rodina modrých slonů s mláďaty pod větví plnou ptáků. Lukas Ndunguru zde spojuje zvířata a vegetaci s precizním tečkováním a barevným nadhledem.' },
  { id: 'g07', title: 'Ptačí sbor a sloni', author: 'styl', size: '', frame: 'tmavý rám',
    alt: 'Obraz ozdobných ptáků nad skupinou slonů', text: 'Ozdobní ptáci v horní části plátna a pod nimi sloni v barvách oranžové, šedé a modré. Hustá, bohatě detailní kompozice na tmavém pozadí.' },
  { id: 'g08', title: 'Květinová zahrada', author: 'mzuguno', size: '', frame: 'modrý rám',
    alt: 'Obraz bohatých květinových ornamentů pod modrou oblohou v modrém rámu', text: 'Bohaté květinové ornamenty v kontrastu s modrou oblohou. Rashid Mzuguno patří k odnoži stylu Tingatinga, která vznikla na květinových kompozicích.' },
  { id: 'g09', title: 'Slunečnice a banánovníky', author: 'styl-mzuguno', size: '', frame: 'světle modrý rám',
    alt: 'Obraz slunečnic a banánovníků ve světlých modrých tónech', text: 'Slunečnice a banánovníky v jemných modrých tónech, plné ornamentů, které kompozici zaplňují až k okraji plátna.' },
  { id: 'g10', title: 'Zahrada plná květů', author: 'styl-mzuguno', size: '', frame: 'světle modrý rám',
    alt: 'Obraz zahrady plné barevných květin', text: 'Zelená zahrada plná květů v oranžové, červené a růžové. Lesklý email dodává každému lístku hloubku.' },
  { id: 'g11', title: 'Kukuřice a slunečnice', author: 'styl-mzuguno', size: '', frame: 'světle modrý rám',
    alt: 'Obraz kukuřice a slunečnic v dekorativních květech', text: 'Dekorativní květinová plocha s kukuřicí a slunečnicemi ve žluté a světle modré. Veselý obraz do světlé místnosti.' },
  { id: 'g12', title: 'Leopard v květinách', author: 'styl-mzuguno', size: '', frame: 'oranžový rám',
    alt: 'Obraz hlavy leoparda mezi květinami a slunečnicemi', text: 'Hlava leoparda se dívá zpoza barevných květů a slunečnic. Silný obraz, který na stěně strhne pozornost.' },
];

const authorLabel = a => {
  if (authors.find(x => x.id === a)) return authors.find(x => x.id === a).name;
  if (a === 'mzuguno') return 'Rashid Mzuguno';
  if (a === 'styl-mzuguno') return 'Styl Mzuguno';
  return 'Styl Tingatinga';
};
// filtr: skupiny pro čipy
const filterKey = a => (a === 'styl-mzuguno' ? 'mzuguno' : a);
const filters = [];
works.forEach(w => { const k = filterKey(w.author); if (!filters.includes(k)) filters.push(k); });
const filterName = k => (k === 'mzuguno' ? 'Mzuguno' : k === 'styl' ? 'Další autoři' : authors.find(a => a.id === k).name);

const cards = works.map(w => `
      <li class="work" data-f="${filterKey(w.author)}">
        <button type="button" class="work-btn" data-id="${w.id}" aria-label="Zobrazit obraz ${esc(w.title)} a možnost koupě">
          <img src="img/${w.id}-t.jpg" alt="${esc(w.alt)}" loading="lazy">
          <span class="work-cap"><b>${esc(w.title)}</b><i>${esc(authorLabel(w.author))}</i><u>Mám zájem</u></span>
        </button>
      </li>`).join('');

const chips = ['<button type="button" class="chip on" data-f="*">Vše</button>']
  .concat(filters.map(k => `<button type="button" class="chip" data-f="${k}">${esc(filterName(k))}</button>`)).join('');

const authorCards = authors.map(a => {
  const n = works.filter(w => w.author === a.id).length;
  return `
      <article class="author" id="autor-${a.id}">
        <h3>${esc(a.name)}</h3>
        <p class="author-meta">${esc(a.years)}</p>
        <p class="author-tag">${esc(a.tag)}</p>
        <p>${esc(a.text)}</p>
        ${n ? `<a class="author-link" href="#galerie" data-show="${a.id}">Obrazy tohoto autora (${n})</a>` : `<a class="author-link" href="#kontakt">Zeptat se na díla tohoto autora</a>`}
      </article>`;
}).join('');

const data = { works, authors: authors.map(({ id, name, years, tag, text }) => ({ id, name, years, tag, text })) };

const html = `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Galerie Impala Františkovy Lázně | Obrazy z Tanzanie, styl Tingatinga</title>
<meta name="description" content="Originální obrazy mistrů stylu Tingatinga z Tanzanie. Každý kus je jedinečný, s certifikátem pravosti a v ručně zhotoveném rámu. Kamenná galerie ve Františkových Lázních od roku 1998.">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#3a2a1f">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/style.css?v=1">
</head>
<body>
<a class="skip" href="#obsah">Přejít na obsah</a>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="#" aria-label="Galerie Impala, úvod"><span class="brand-name">Galerie <em>Impala</em></span><span class="brand-sub">umění přírodních národů</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" class="nav" aria-label="Hlavní menu">
      <a href="#galerie">Obrazy</a>
      <a href="#autori">Autoři</a>
      <a href="#nakup">Jak nakoupit</a>
      <a href="#galerie-o-nas">O galerii</a>
      <a href="#kontakt">Návštěva</a>
      <a class="nav-cta" href="https://wa.me/${TEL_WA}" rel="noopener">WhatsApp</a>
    </nav>
  </div>
  <div class="dots" aria-hidden="true"></div>
</header>

<main id="obsah">
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-text">
      <p class="eyebrow">Tanzanské obrazy stylu Tingatinga</p>
      <h1>Obrazy, které mají svůj příběh a vaši zeď</h1>
      <p class="lead">Originální plátna malovaná lesklým emailem přímo v Tanzanii. Každý kus je jedinečný, přichází s certifikátem pravosti a v ručně zhotoveném rámu z Moravy. Přivezl je do Františkových Lázní osobně majitel galerie.</p>
      <p class="hero-btns">
        <a class="btn" href="#galerie">Prohlédnout obrazy</a>
        <a class="btn ghost" href="https://wa.me/${TEL_WA}?text=${encodeURIComponent('Dobrý den, rád bych si vybral obraz živě přes video.')}" rel="noopener">Vybrat živě přes WhatsApp</a>
      </p>
    </div>
    <figure class="hero-fig">
      <button type="button" class="work-btn hero-btn" data-id="g01" aria-label="Zobrazit obraz Denní safari a možnost koupě">
        <img src="img/g01.jpg" alt="Obraz Denní safari: žirafy, sloni a zebry pod zasněženým Kilimandžárem" fetchpriority="high">
      </button>
      <figcaption>Bavon Mrope, <b>Denní safari</b>, 122 × 85 cm</figcaption>
    </figure>
  </div>
  <ul class="wrap trust">
    <li><b>od 1998</b> kamenná galerie</li>
    <li><b>26 výstav</b> v Česku a Německu</li>
    <li><b>Certifikát pravosti</b> ke každému dílu</li>
    <li><b>Doručení zdarma</b> a platba až po vybrání</li>
  </ul>
</section>

<section id="galerie" class="sec">
  <div class="wrap">
    <h2>Obrazy k prodeji</h2>
    <p class="sec-lead">Každý obraz existuje jen jednou. Klikněte na obraz, přečtěte si o něm i o jeho autorovi a rovnou se můžete zeptat nebo ho zarezervovat.</p>
    <div class="chips" role="group" aria-label="Filtr podle autora">${chips}</div>
    <ul class="grid" id="grid">${cards}
    </ul>
    <p class="more">Na webu je jen část nabídky. V galerii je k vidění mnohem víc obrazů, řezeb a doplňků.<br><a href="#kontakt">Zeptat se na další díla</a></p>
  </div>
</section>

<section id="autori" class="sec sand">
  <div class="wrap">
    <h2>Autoři</h2>
    <p class="sec-lead">Malíři, které pan Širš osobně zná, navštěvuje je v jejich ateliérech v Tanzanii a mnohé z nich má za přátele. Slovy majitele galerie: „Mou filozofií je podpora domorodých umělců přímo v místě jejich bydliště.“</p>
    <div class="about-style">
      <h3>Co je styl Tingatinga</h3>
      <p>Malířský směr pojmenovaný po Edwardu Saidim Tingatingovi (1932–1972) z jižní Tanzanie. Znakem jsou syté, zářivé barvy lesklého emailu na plátně. Na první pohled může působit hravě až dětsky, ve skutečnosti jde o vysoce ceněné současné africké umění. Tanzanie styl nedávno prohlásila za národní kulturní dědictví a starší mistrovská díla se draží v londýnských, newyorských i pařížských aukcích.</p>
    </div>
    <div class="authors">${authorCards}
    </div>
  </div>
</section>

<section id="nakup" class="sec">
  <div class="wrap">
    <h2>Jak nakoupit</h2>
    <p class="sec-lead">Bez rizika a bez spěchu. Obraz si vyberete na dálku nebo v galerii a zaplatíte, až když víte, co dostanete.</p>
    <ol class="steps">
      <li><b>Vyberete</b><span>Na webu, nebo si zavoláme přes WhatsApp video a pan Širš vám obrazy ukáže živě v galerii.</span></li>
      <li><b>Zarezervujeme</b><span>Obraz zarezervujeme na váš jmenovitý kontakt, aby ho nikdo nekoupil dřív.</span></li>
      <li><b>Doručíme zdarma</b><span>Zásilku pošleme nebo ji osobně doručíme bez poplatku.</span></li>
      <li><b>Zaplatíte</b><span>QR kódem v bankovní aplikaci nebo fakturou. V galerii i kartou a mobilem.</span></li>
    </ol>
    <p class="note">Ke každému obrazu patří příběh a <b>certifikát pravosti</b>. Podrobnosti o odstoupení od smlouvy a reklamacích najdete v <a href="reklamace.html">reklamačních informacích</a>.</p>
  </div>
</section>

<section id="galerie-o-nas" class="sec sand">
  <div class="wrap about">
    <figure class="about-fig"><img src="img/siRs-t.jpg" alt="Majitel galerie Miroslav Širš s tradiční řezbou kmene Makonde" loading="lazy"></figure>
    <div class="about-text">
      <h2>O galerii</h2>
      <p>Galerie Impala existuje ve Františkových Lázních nepřetržitě od června 1998. Majitel, <b>Ing. Miroslav Širš</b>, navštívil kolem 60 zemí, v Tanzanii byl 12× a v Malawi 9×. K africkému umění se dostal během pěti let práce v Jihoafrické republice a od domorodých umělců dodnes nakupuje díla, která pak prodává výhradně ve své galerii.</p>
      <p>Uspořádal <b>26 výstav</b> v Česku a Německu, nejnověji v Brně. V letech 2019 až 2024 byl honorárním konzulem Malawi v České republice a v jižní Tanzanii vybudoval řezbářské centrum pro umělce kmene Makonde.</p>
      <p>Obrazy rámuje mistr rámaře Bohumil Kulík ze Svratky, jehož dvoubarevné rámy dodávají sytým barvám východní Afriky punc moravského řemesla.</p>
    </div>
  </div>
  <div class="wrap shop">
    <h3>Kamenná galerie ve Františkových Lázních</h3>
    <ul class="shop-grid">
      <li><img src="img/o1-t.jpg" alt="Interiér galerie Impala s obrazy a řezbami" loading="lazy"></li>
      <li><img src="img/o5-t.jpg" alt="Obrazy a doplňky v galerii Impala" loading="lazy"></li>
      <li><img src="img/o6-t.jpg" alt="Pult s drobnostmi a obrazy v galerii" loading="lazy"></li>
      <li><img src="img/o4-t.jpg" alt="Africká chýše a obrazy v galerii" loading="lazy"></li>
    </ul>
  </div>
</section>

<section id="kontakt" class="sec">
  <div class="wrap visit">
    <div>
      <h2>Navštivte nás nebo zavolejte</h2>
      <p class="sec-lead">Zaparkujete zdarma přímo před galerií. Platí se všemi běžnými kartami i mobilem.</p>
      <dl class="info">
        <dt>Galerie</dt><dd>Francouzská 73/5<br>351 01 Františkovy Lázně</dd>
        <dt>Otevřeno</dt><dd>pondělí až pátek 14 až 17 hod.<br>Mezi 8. a 18. hodinou lze zavolat a domluvit individuální návštěvu.</dd>
        <dt>Telefon / WhatsApp</dt><dd><a href="tel:+${TEL_WA}">${TEL}</a></dd>
        <dt>E-mail</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd>
      </dl>
      <p class="hero-btns"><a class="btn" href="https://wa.me/${TEL_WA}" rel="noopener">Napsat na WhatsApp</a>
      <a class="btn ghost" href="https://mapy.cz/zakladni?q=${encodeURIComponent('Francouzská 73/5, Františkovy Lázně')}" rel="noopener" target="_blank">Otevřít na mapě</a></p>
    </div>
    <div class="form-card">
      <h3>Napište nám</h3>
      <p class="small">Ozveme se vám zpět, obvykle ještě týž den.</p>
      <form class="enq" data-ctx="obecný dotaz" novalidate>
        <label>Jméno<input name="Jméno" autocomplete="name" required></label>
        <label>E-mail nebo telefon<input name="Kontakt" autocomplete="email" required></label>
        <label>Zpráva<textarea name="Zpráva" rows="4" placeholder="Co vás zajímá?"></textarea></label>
        <input class="hp" name="_hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="small">Odesláním beru na vědomí, jak galerie zpracovává mé <a href="ochrana-osobnich-udaju.html">osobní údaje</a> pro vyřízení dotazu.</p>
        <button class="btn" type="submit">Odeslat</button>
        <p class="msg" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>
</main>

<footer class="foot">
  <div class="dots" aria-hidden="true"></div>
  <div class="wrap foot-in">
    <p><b>Galerie Impala</b>, Ing. Miroslav Širš, IČO 61827151<br>Sídlo: Karla Čapka 39/8, 351 01 Františkovy Lázně<br>Provozovna: Francouzská 73/5, 351 01 Františkovy Lázně</p>
    <p><a href="ochrana-osobnich-udaju.html">Ochrana osobních údajů</a> · <a href="reklamace.html">Reklamace a odstoupení</a></p>
    <p class="credit">Web vytvořil <a href="https://patrikfanta.cz" rel="noopener">Patrik Fanta</a></p>
  </div>
</footer>

<dialog id="dlg" aria-labelledby="dlg-title">
  <button class="dlg-x" type="button" aria-label="Zavřít">×</button>
  <div class="dlg-in">
    <div class="dlg-img"><img id="dlg-img" alt=""></div>
    <div class="dlg-body">
      <p class="eyebrow" id="dlg-author"></p>
      <h2 id="dlg-title"></h2>
      <p class="badge">Jedinečný kus, nyní k dispozici</p>
      <p id="dlg-text"></p>
      <dl class="spec" id="dlg-spec"></dl>
      <div class="about-author">
        <h3>O autorovi</h3>
        <p><b id="dlg-aname"></b> <span id="dlg-ayears" class="muted"></span></p>
        <p id="dlg-atext"></p>
        <p><a id="dlg-alink" href="#autori">Celý profil autora</a></p>
      </div>
      <div class="buy">
        <h3>Chcete tento obraz?</h3>
        <p class="small">Cena na dotaz. Pošlete nám kontakt a ozveme se. Platba je až po vybrání obrazu: QR kódem nebo fakturou, doručení zdarma.</p>
        <form class="enq" id="dlg-form" novalidate>
          <fieldset class="kind"><legend class="sr">Co chcete</legend>
            <label><input type="radio" name="Typ" value="Mám zájem" checked> Mám zájem</label>
            <label><input type="radio" name="Typ" value="Chci rezervovat"> Chci rezervovat</label>
          </fieldset>
          <label>Jméno<input name="Jméno" autocomplete="name" required></label>
          <label>E-mail nebo telefon<input name="Kontakt" autocomplete="email" required></label>
          <label>Zpráva (nepovinné)<textarea name="Zpráva" rows="2"></textarea></label>
          <input class="hp" name="_hp" tabindex="-1" autocomplete="off" aria-hidden="true">
          <p class="small">Odesláním beru na vědomí, jak galerie zpracovává mé <a href="ochrana-osobnich-udaju.html">osobní údaje</a> pro vyřízení poptávky.</p>
          <button class="btn" type="submit">Odeslat</button>
          <p class="msg" role="status" aria-live="polite"></p>
        </form>
        <p class="alt">Raději živě? <a id="dlg-wa" href="#" rel="noopener">Napsat na WhatsApp</a> nebo zavolat na <a href="tel:+${TEL_WA}">${TEL}</a>.</p>
      </div>
    </div>
  </div>
</dialog>

<script>window.IMPALA=${JSON.stringify(data).replace(/</g, '\\u003c')};</script>
<script src="js/app.js?v=1" defer></script>
</body>
</html>
`;
fs.writeFileSync(__dirname + '/index.html', html);
console.log('index.html', html.length, 'B');
