(function () {
  var D = window.IMPALA, TEL_WA = '420602255279';
  var ENDPOINT = 'https://formulare.patrikfanta.cz/f/impala-gallery';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var work = function (id) { return D.works.filter(function (w) { return w.id === id; })[0]; };
  var author = function (id) { return D.authors.filter(function (a) { return a.id === id; })[0]; };
  var loaded = Date.now();

  // menu na mobilu
  var mb = $('.menu-btn'), nav = $('#nav');
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  all('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); }); });

  // filtr podle autora
  function filter(f) {
    all('.chip').forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-f') === f); });
    all('.work').forEach(function (w) { w.hidden = !(f === '*' || w.getAttribute('data-f') === f); });
  }
  all('.chip').forEach(function (c) { c.addEventListener('click', function () { filter(c.getAttribute('data-f')); }); });
  all('[data-show]').forEach(function (a) { a.addEventListener('click', function () { filter(a.getAttribute('data-show')); }); });

  // okno s obrazem
  var dlg = $('#dlg'), cur = null;
  function authorOf(w) {
    var a = author(w.author);
    if (a) return { name: a.name, years: a.years, text: a.text, link: '#autor-' + a.id };
    if (w.author === 'mzuguno') return { name: 'Rashid Mzuguno', years: '', text: 'Autor z odnože stylu Tingatinga, který vyniká bohatými květinovými kompozicemi.', link: '' };
    if (w.author === 'styl-mzuguno') return { name: 'Styl Mzuguno', years: '', text: 'Odnož stylu Tingatinga s bohatými květinovými kompozicemi. Autora tohoto obrazu vám rádi sdělíme na dotaz.', link: '' };
    return { name: 'Styl Tingatinga', years: '', text: 'Malba lesklým emailem na plátně v duchu stylu Tingatinga. Autora tohoto obrazu vám rádi sdělíme na dotaz.', link: '' };
  }
  function open(id) {
    var w = work(id); if (!w) return; cur = w;
    var a = authorOf(w);
    $('#dlg-img').src = 'img/' + w.id + '.jpg'; $('#dlg-img').alt = w.alt;
    $('#dlg-title').textContent = w.title;
    $('#dlg-author').textContent = a.name;
    $('#dlg-text').textContent = w.text;
    var spec = [['Technika', 'email na plátně']];
    if (w.size) spec.push(['Rozměr', w.size]); else spec.push(['Rozměr', 'sdělíme na dotaz']);
    if (w.frame) spec.push(['Rám', w.frame]);
    spec.push(['Certifikát', 'pravosti ke každému dílu']);
    $('#dlg-spec').innerHTML = spec.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('');
    $('#dlg-aname').textContent = a.name; $('#dlg-ayears').textContent = a.years;
    $('#dlg-atext').textContent = a.text;
    var l = $('#dlg-alink'); l.style.display = a.link ? '' : 'none'; l.setAttribute('href', a.link || '#');
    $('#dlg-wa').href = 'https://wa.me/' + TEL_WA + '?text=' + encodeURIComponent('Dobrý den, mám zájem o obraz „' + w.title + '“ (' + a.name + ').');
    var f = $('#dlg-form'); f.reset(); $('.msg', f).textContent = '';
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  all('.work-btn').forEach(function (b) { b.addEventListener('click', function () { open(b.getAttribute('data-id')); }); });
  $('.dlg-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('#dlg-alink').addEventListener('click', function () { dlg.close(); });

  // formuláře
  function send(form, ctx) {
    var msg = $('.msg', form), btn = $('button[type=submit]', form);
    msg.className = 'msg'; msg.textContent = '';
    var jm = form.elements['Jméno'].value.trim(), ko = form.elements['Kontakt'].value.trim();
    if (!jm || !ko) { msg.className = 'msg err'; msg.textContent = 'Vyplňte prosím jméno a e-mail nebo telefon.'; return; }
    var body = { _hp: form.elements['_hp'].value, _t: loaded, _stranka: location.href, 'Jméno': jm, 'Kontakt': ko, 'Zpráva': form.elements['Zpráva'].value.trim(), 'Téma': ctx };
    if (form.elements['Typ']) body['Typ'] = form.elements['Typ'].value;
    if (/@/.test(ko)) body.email = ko;
    btn.disabled = true;
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok) { msg.className = 'msg ok'; msg.textContent = 'Děkujeme, zpráva je odeslaná. Ozveme se vám.'; form.reset(); }
        else throw new Error((j && j.chyba) || 'chyba');
      })
      .catch(function () { msg.className = 'msg err'; msg.innerHTML = 'Zprávu se nepodařilo odeslat. Napište nám prosím na <a href="https://wa.me/' + TEL_WA + '">WhatsApp</a> nebo zavolejte na +420&nbsp;602&nbsp;255&nbsp;279.'; })
      .then(function () { btn.disabled = false; });
  }
  all('form.enq').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ctx = f.id === 'dlg-form' && cur ? 'Obraz: ' + cur.title + ' (' + authorOf(cur).name + ')' : 'Obecný dotaz';
      send(f, ctx);
    });
  });
})();
