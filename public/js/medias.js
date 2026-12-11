/* benn · photos et vidéos pilotées par medias.json. Mode d'emploi : LISEZMOI-MEDIAS.md.
   Le HTML publié contient déjà les médias de medias.json. Ce script lit medias.json, compare son empreinte à celle
   de la publication (attribut data-sig) et ne touche à rien tant que le fichier n'a pas changé. Dès qu'un développeur
   modifie medias.json (ajout, retrait, ordre, textes), les listes de réalisations et les images des pages suivent,
   sans reconstruire le site. Si medias.json est illisible (virgule oubliée...), le site garde ses médias d'origine
   et un avertissement s'affiche dans la console. */
(function () {
  'use strict';
  var me = document.currentScript, SIG = me && me.getAttribute('data-sig');
  if (!window.fetch || !window.TextDecoder) return;

  function fnv(bytes) {
    var h = 0x811c9dc5;
    for (var i = 0; i < bytes.length; i++) { h ^= bytes[i]; h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function each(sel, root, fn) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn); }

  /* Une tuile de réalisation : même balisage que la publication (agrandissement au toucher, vidéo en visionneuse). */
  function tuile(it, cls) {
    var video = it.type === 'video', t = it.titre || '', cat = it.categorie || '';
    var img = 'realisations/' + (video ? (it.affiche || '') : it.fichier);
    var data = video ? 'data-lb="video" data-src="realisations/' + esc(it.fichier) + '" data-poster="' + esc(img) + '"'
                     : 'data-lb="photo" data-src="' + esc(img) + '"';
    return '<figure class="' + cls + '" data-cat="' + esc(cat) + '">'
      + '<img data-real src="' + esc(img) + '" alt="' + esc(it.alt || t) + '" loading="lazy" decoding="async">'
      + (video ? '<span class="play">Lire la vidéo</span>' : '')
      + '<span class="badge">' + (video ? 'Vidéo' : 'Photo') + ' benn</span>'
      + '<figcaption>' + esc(t) + '<small>' + esc(cat) + '</small></figcaption>'
      + '<button type="button" ' + data + ' data-title="' + esc(t) + '" data-text="' + esc(it.texte) + '">'
      + '<span class="sr">' + (video ? 'Voir la vidéo' : 'Agrandir') + ' : ' + esc(t) + '</span></button></figure>';
  }

  /* Filtres de la page Réalisations, reconstruits à partir des catégories. */
  function filtres(grid, L) {
    var bar = document.querySelector('.rchips');
    if (!bar) return;
    var cats = [];
    L.forEach(function (it) { if (it.categorie && cats.indexOf(it.categorie) < 0) cats.push(it.categorie); });
    bar.innerHTML = '<button class="chip" type="button" data-rf="all" aria-pressed="true">Toutes <b>' + L.length + '</b></button>'
      + cats.map(function (c) {
        var n = L.filter(function (it) { return it.categorie === c; }).length;
        return '<button class="chip" type="button" data-rf="' + esc(c) + '" aria-pressed="false">' + esc(c) + ' <b>' + n + '</b></button>';
      }).join('');
    each('[data-rf]', bar, function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-rf');
        each('[data-rf]', bar, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        each('.rt', grid, function (el) { el.hidden = !(f === 'all' || el.getAttribute('data-cat') === f); });
      });
    });
  }

  /* Listes : data-media-liste="accueil" (réalisations avec "accueil", dans cet ordre) ou "toutes" (ordre du fichier),
     data-media-max limite le nombre, data-media-tuile donne la classe des tuiles. */
  function listes(M) {
    var R = (M.realisations || []).filter(function (it) { return it && it.fichier && it.masquer !== true; });
    each('[data-media-liste]', null, function (box) {
      var cls = box.getAttribute('data-media-tuile') || 'rt', max = +box.getAttribute('data-media-max') || 0, L;
      if (box.getAttribute('data-media-liste') === 'accueil') {
        L = R.filter(function (it) { return +it.accueil > 0; }).sort(function (a, b) { return a.accueil - b.accueil; });
      } else {
        L = R.slice();
      }
      if (max) L = L.slice(0, max);
      box.innerHTML = L.map(function (it) { return tuile(it, cls); }).join('');
      var car = box.closest('.car');
      if (car) car.dispatchEvent(new Event('scroll'));
      if (box.id === 'rgrid') filtres(box, L);
    });
  }

  /* Images des pages : <img data-media="identifiant"> prend le fichier et le texte alternatif de "emplacements". */
  function emplacements(M) {
    var E = M.emplacements || {};
    each('img[data-media]', null, function (im) {
      var s = E[im.getAttribute('data-media')];
      if (!s || !s.fichier) return;
      if (im.getAttribute('src') !== s.fichier) { im.removeAttribute('srcset'); im.setAttribute('src', s.fichier); }
      if (typeof s.alt === 'string') im.setAttribute('alt', s.alt);
    });
  }

  fetch('medias.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
    .then(function (buf) {
      if (!buf) return;
      var bytes = new Uint8Array(buf);
      if (SIG && fnv(bytes) === SIG) return;
      var M = JSON.parse(new TextDecoder('utf-8').decode(bytes));
      listes(M);
      emplacements(M);
    })
    .catch(function (e) { if (window.console) console.warn('benn · medias.json ignoré :', e); });
})();
