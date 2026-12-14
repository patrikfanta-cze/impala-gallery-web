// Sestaví podstránky ochrana-osobnich-udaju.html a reklamace.html. Spuštění: node legal.js
const fs = require('fs');
const head = (t, d) => `<!doctype html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t} | Galerie Impala</title><meta name="description" content="${d}"><meta name="robots" content="noindex, nofollow">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="css/style.css?v=1">
<style>.legal{padding:48px 0 72px}.legal .wrap{max-width:820px}.legal h1{margin-bottom:14px}.legal h2{font-size:24px;margin:30px 0 8px}.legal h3{font-size:19px;margin:18px 0 4px}.legal-lead{font-size:19px;color:var(--muted)}.legal-date{margin-top:34px;color:var(--muted);font-size:15px}.legal ul,.legal ol{padding-left:22px}</style></head>
<body><header class="top"><div class="wrap top-in"><a class="brand" href="index.html"><span class="brand-name">Galerie <em>Impala</em></span><span class="brand-sub">umění přírodních národů</span></a><nav class="nav" style="display:flex"><a href="index.html">Zpět na web</a></nav></div><div class="dots" aria-hidden="true"></div></header>
`;
const foot = `<footer class="foot"><div class="dots" aria-hidden="true"></div><div class="wrap foot-in"><p><b>Galerie Impala</b>, Ing. Miroslav Širš, IČO 61827151<br>Sídlo: Karla Čapka 39/8, 351 01 Františkovy Lázně<br>Provozovna: Francouzská 73/5, 351 01 Františkovy Lázně</p><p><a href="ochrana-osobnich-udaju.html">Ochrana osobních údajů</a> · <a href="reklamace.html">Reklamace a odstoupení</a></p><p class="credit">Web vytvořil <a href="https://patrikfanta.cz" rel="noopener">Patrik Fanta</a></p></div></footer></body></html>
`;
const priv = `<main class="legal"><div class="wrap">
<h1>Ochrana osobních údajů</h1>
<p class="legal-lead">Osobní údaje zpracováváme jen v rozsahu, který potřebujeme k vyřízení vašeho dotazu nebo objednávky. Neprodáváme je a nepoužíváme je k reklamě.</p>
<h2>Kdo údaje zpracovává</h2>
<p>Správcem osobních údajů je <strong>Ing. Miroslav Širš (Galerie Impala)</strong>, IČO 61827151, se sídlem Karla Čapka 39/8, 351 01 Františkovy Lázně.</p>
<p>Kontakt ve věcech osobních údajů: <a href="mailto:impala-gallery@email.cz">impala-gallery@email.cz</a>, <a href="tel:+420602255279">+420 602 255 279</a>.</p>
<h2>Jaké údaje a proč</h2>
<h3>Poptávky, rezervace a kontaktní formulář</h3>
<p>Když nám přes formulář napíšete nebo si obraz zarezervujete, zpracováváme jméno, e-mail nebo telefon, obsah zprávy a údaj, o jaký obraz máte zájem. Potřebujeme je, abychom vám mohli odpovědět, obraz zarezervovat a připravit koupi. Právním základem je jednání o smlouvě (čl. 6 odst. 1 písm. b) GDPR), u obecných dotazů náš oprávněný zájem odpovědět (čl. 6 odst. 1 písm. f) GDPR).</p>
<h3>Nákup a doručení</h3>
<p>Při koupi zpracováváme jméno, doručovací a fakturační údaje, kontakt a údaje o platbě v rozsahu nutném k vyřízení. Právním základem je plnění smlouvy (čl. 6 odst. 1 písm. b) GDPR).</p>
<h3>E-mail, telefon a WhatsApp</h3>
<p>Když nám napíšete nebo zavoláte, zpracováváme údaje, které nám sami sdělíte. U zpráv přes WhatsApp se na zpracování podílí také služba WhatsApp (Meta) podle vlastních podmínek.</p>
<h3>Účetnictví</h3>
<p>Údaje na dokladech uchováváme, protože nám to ukládají účetní a daňové předpisy (čl. 6 odst. 1 písm. c) GDPR).</p>
<h2>Jak dlouho údaje uchováváme</h2>
<ul><li>Poptávky a komunikaci, která nevedla ke koupi, nejdéle 1 rok.</li><li>Údaje o koupi po dobu vyřízení a poté nejdéle 3 roky kvůli případným reklamacím a nárokům.</li><li>Účetní doklady po dobu, kterou vyžaduje zákon (až 10 let).</li><li>Zprávy z formuláře se na serveru, který je doručuje, mažou nejpozději po 180 dnech.</li></ul>
<h2>Kdo další se k údajům dostane</h2>
<p>Údaje nikomu neprodáváme. Pro provoz webu využíváme tyto zpracovatele:</p>
<ul>
<li><strong>Patrik Fanta, IČO 29932106</strong> (správce webu): příjem a doručení poptávky z formuláře na e-mail galerie na serveru u WEDOS Internet, a.s., v České republice. Údaje se nepředávají mimo EU.</li>
<li><strong>GitHub, Inc.</strong>: hosting webu. Při návštěvě zpracovává technické údaje, například IP adresu, v záznamech serveru.</li>
</ul>
<p>Někteří poskytovatelé mohou údaje zpracovávat i mimo EU, zejména v USA. Předání je zajištěno rámcem EU–USA pro ochranu údajů (Data Privacy Framework) nebo standardními smluvními doložkami schválenými Evropskou komisí.</p>
<h2>Cookies</h2>
<p>Tento web nepoužívá cookies ani nástroje pro sledování návštěvníků. Písma jsou součástí webu, takže se kvůli nim nic neposílá třetím stranám. Odkazy na mapu a WhatsApp vedou na jiné weby s vlastními pravidly a otevřou se až po kliknutí.</p>
<h2>Vaše práva</h2>
<p>Kdykoli nás můžete požádat o informaci o zpracování a kopii údajů, jejich opravu, výmaz, omezení zpracování, přenos nebo můžete vznést námitku. Stačí napsat na <a href="mailto:impala-gallery@email.cz">impala-gallery@email.cz</a>. Odpovíme nejpozději do 30 dnů.</p>
<p>Pokud si myslíte, že s vašimi údaji nakládáme v rozporu s předpisy, můžete podat stížnost u <a href="https://uoou.gov.cz" target="_blank" rel="noopener">Úřadu pro ochranu osobních údajů</a>, Pplk. Sochora 27, 170 00 Praha 7.</p>
<p class="legal-date">Tyto zásady platí od data spuštění webu. Zpracování poptávek přes formulář zajišťuje správce webu (viz výše).</p>
</div></main>
`;
const rekl = `<main class="legal"><div class="wrap">
<h1>Reklamace a odstoupení od smlouvy</h1>
<p class="legal-lead">Když s obrazem nebudete spokojeni nebo se s ním něco stane, ozvěte se a společně to vyřešíme.</p>
<h2>Prodávající</h2>
<p><strong>Ing. Miroslav Širš (Galerie Impala)</strong>, IČO 61827151, se sídlem Karla Čapka 39/8, 351 01 Františkovy Lázně. Provozovna: Francouzská 73/5, 351 01 Františkovy Lázně.</p>
<p>Práva spotřebitele z vadného plnění vyplývají z občanského zákoníku a tyto informace je nemohou omezit.</p>
<h2>Záruka a reklamace</h2>
<p>U nového zboží odpovídáme za vady, které se projeví do 24 měsíců od převzetí. Vadu nám oznamte bez zbytečného odkladu po jejím zjištění telefonicky na <a href="tel:+420602255279">+420 602 255 279</a> nebo e-mailem na <a href="mailto:impala-gallery@email.cz">impala-gallery@email.cz</a>. Reklamaci vyřídíme nejpozději do 30 dnů od jejího uplatnění, pokud se nedohodneme na delší lhůtě. O přijetí reklamace vám vydáme potvrzení.</p>
<h2>Odstoupení od smlouvy uzavřené na dálku</h2>
<p>Obraz koupený na dálku (přes web, e-mail, telefon nebo WhatsApp) můžete vrátit bez udání důvodu do 14 dnů od převzetí. Stačí nám to oznámit e-mailem nebo telefonem. Peníze vrátíme nejpozději do 14 dnů od odstoupení, nejdříve však po vrácení obrazu nebo po prokázání, že byl odeslán zpět. Obraz vraťte nepoškozený.</p>
<h2>Doprava a platba</h2>
<p>Doprava po České republice a osobní doručení jsou zdarma. Platit můžete až po vybrání obrazu, a to QR kódem, fakturou, nebo v galerii kartou či mobilem.</p>
<h2>Mimosoudní řešení sporů</h2>
<p>Pokud se s námi nedohodnete, můžete se obrátit na Českou obchodní inspekci (<a href="https://adr.coi.cz" target="_blank" rel="noopener">adr.coi.cz</a>), která řeší spotřebitelské spory mimosoudně.</p>
<p class="legal-date">Zpracování osobních údajů popisují <a href="ochrana-osobnich-udaju.html">zásady ochrany osobních údajů</a>.</p>
</div></main>
`;
fs.writeFileSync(__dirname + '/ochrana-osobnich-udaju.html', head('Ochrana osobních údajů', 'Jak Galerie Impala zpracovává osobní údaje.') + priv + foot);
fs.writeFileSync(__dirname + '/reklamace.html', head('Reklamace a odstoupení', 'Záruka, reklamace a odstoupení od smlouvy v Galerii Impala.') + rekl + foot);
fs.writeFileSync(__dirname + '/404.html', head('Stránka nenalezena', 'Stránka nenalezena') + '<main class="legal"><div class="wrap"><h1>Tuto stránku jsme nenašli</h1><p class="legal-lead"><a href="index.html">Zpět na obrazy</a></p></div></main>' + foot);
fs.writeFileSync(__dirname + '/robots.txt', 'User-agent: *\nDisallow: /\n');
console.log('ok');
