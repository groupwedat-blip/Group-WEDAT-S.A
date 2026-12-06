(function () {
  'use strict';
  var ACCENT = '#CC9932';

  /* Menu móvel */
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu-mob');
  if (btn && menu) {
    var setMenu = function (open) { menu.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    btn.addEventListener('click', function () { setMenu(menu.hidden); });
    Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1120) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); } });
  }

  /* Organograma */
  var GOV = {
    "ag": {
      "title": "Assembleia Geral de Acionistas",
      "desc": "Órgão máximo da sociedade, constituído pelo acionista único, Walcyr Emanuel de Almeida Tunguno, que o preside. Aprova as contas, elege os membros dos órgãos sociais e delibera sobre as matérias que a lei e os estatutos lhe reservam."
    },
    "cf": {
      "title": "Conselho Fiscal",
      "desc": "Fiscaliza a administração da sociedade, verifica a regularidade das contas e assegura o cumprimento da lei e dos estatutos."
    },
    "ca": {
      "title": "Conselho de Administração",
      "desc": "Define a orientação estratégica, aprova decisões de investimento e supervisiona a gestão das empresas."
    },
    "co": {
      "title": "Comités de apoio",
      "desc": "Órgãos consultivos do Conselho de Administração: Investimentos (análise de novas oportunidades e alocação de capital), Auditoria e Risco (controlo interno e gestão de riscos) e Governação e Pessoas (boas práticas, nomeações e remuneração)."
    },
    "ce": {
      "title": "Comissão Executiva",
      "desc": "Conduz a gestão corrente e executa a estratégia aprovada pelo Conselho de Administração, dentro das competências que lhe estão atribuídas."
    },
    "ep": {
      "title": "Empresas participadas",
      "desc": "A YAW Media Agency, a StreamOut, a ChatUs e a Origami Pagamentos são detidas a 100% pelo Group WEDAT S.A. e gerem a sua operação com autonomia, de acordo com a orientação estratégica da WEDAT."
    }
  };
  var nodes = document.querySelectorAll('[data-gov]');
  var title = document.getElementById('gov-title');
  var desc = document.getElementById('gov-desc');
  if (nodes.length && title && desc) {
    var pick = function (k) {
      Array.prototype.forEach.call(nodes, function (n) {
        var on = n.getAttribute('data-gov') === k;
        n.setAttribute('aria-pressed', on ? 'true' : 'false');
        n.style.borderColor = on ? ACCENT : 'transparent';
      });
      title.textContent = GOV[k].title;
      desc.textContent = GOV[k].desc;
    };
    Array.prototype.forEach.call(nodes, function (n) { n.addEventListener('click', function () { pick(n.getAttribute('data-gov')); }); });
  }

  /* Filtro de notícias */
  var chips = document.querySelectorAll('[data-filter]');
  var items = document.querySelectorAll('[data-cat]');
  var empty = document.querySelector('[data-news-empty]');
  if (chips.length) {
    var filter = function (c) {
      var shown = 0;
      Array.prototype.forEach.call(chips, function (ch) {
        var on = ch.getAttribute('data-filter') === c;
        ch.setAttribute('aria-pressed', on ? 'true' : 'false');
        ch.style.background = on ? '#0A0A0A' : '#FFFFFF';
        ch.style.color = on ? '#FFFFFF' : '#111111';
        ch.style.borderColor = on ? '#0A0A0A' : '#C9C9C2';
      });
      Array.prototype.forEach.call(items, function (it) {
        var match = c === 'all' || it.getAttribute('data-cat') === c;
        it.hidden = !match;
        /* cartões com data-preencher ainda não estão publicados */
        if (match && !it.querySelector('[data-preencher].card, .card[data-preencher]')) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    };
    Array.prototype.forEach.call(chips, function (ch) { ch.addEventListener('click', function () { filter(ch.getAttribute('data-filter')); }); });
  }
})();

/* Formulário de contacto — Netlify Forms */
(function () {
  var form = document.querySelector('form[data-netlify]');
  if (!form || !window.fetch) return;
  var status = form.querySelector('[data-form-status]');
  var button = form.querySelector('button[type="submit"]');
  var show = function (text, error) {
    status.textContent = text;
    status.style.color = error ? '#B42318' : '#0A0A0A';
    status.hidden = false;
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (button) button.disabled = true;
    var body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        form.reset();
        show('Mensagem enviada. Obrigado pelo seu contacto.', false);
      })
      .catch(function () { show('Não foi possível enviar a mensagem. Tente novamente dentro de alguns minutos.', true); })
      .then(function () { if (button) button.disabled = false; });
  });
})();
