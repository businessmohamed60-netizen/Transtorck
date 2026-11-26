/* TRANSTORK – scripts du site public */
(function () {
  'use strict';

  // Menu mobile
  var burger = document.getElementById('burger');
  var nav = document.getElementById('mainNav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Changement de langue : recharge la page avec ?lang=xx en conservant l'URL
  var langSel = document.getElementById('langSel');
  if (langSel) {
    langSel.addEventListener('change', function () {
      var base = langSel.getAttribute('data-baseurl') || '/';
      var params = new URLSearchParams(window.location.search);
      params.set('lang', langSel.value);
      // Reconstruit l'URL : segment de page courant + paramètres
      var path = window.location.pathname;
      var page = path.substring(base.length).replace(/^\/+/, '').split('?')[0];
      window.location.href = base + page + (page ? '' : 'index.php') + '?' + params.toString();
    });
  }

  // Toast utilitaire
  window.ttToast = function (msg) {
    var box = document.getElementById('toast');
    if (!box) return;
    var t = document.createElement('div');
    t.className = 't';
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  };

  // Ajout au devis (AJAX vers /api/quote.php)
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-add-quote]');
    if (!btn) return;
    ev.preventDefault();
    var ref = btn.getAttribute('data-add-quote');
    var fd = new FormData();
    fd.append('ref', ref);
    fd.append('qty', '1');
    fetch(window.TT_BASE + 'api/quote.php', {
      method: 'POST',
      body: fd,
      credentials: 'same-origin'
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.ok) {
          var badge = document.getElementById('quoteBadge');
          if (badge) badge.textContent = data.count;
          btn.disabled = true;
          btn.classList.add('ghost');
          window.ttToast(btn.getAttribute('data-added') || 'Ajouté au devis');
        } else {
          window.ttToast(data.error || 'Erreur');
        }
      })
      .catch(function () { window.ttToast('Erreur réseau'); });
  });

  // Miniatures produit : cliquer change l'image principale
  var mainImg = document.querySelector('[data-main-img]');
  if (mainImg) {
    document.querySelectorAll('.thumbs img').forEach(function (th) {
      th.addEventListener('click', function () {
        mainImg.src = th.getAttribute('data-full') || th.src;
        document.querySelectorAll('.thumbs img').forEach(function (x) { x.classList.remove('on'); });
        th.classList.add('on');
      });
    });
  }
})();
