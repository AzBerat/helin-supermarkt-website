
(function () {
  'use strict';
  // Weekpromo posters for 16–22 November 2026. Remove this block after the
  // campaign unless the shop confirms new offers.
  const end = Date.parse('2026-11-22T23:59:59+01:00');
  const products = [
    ['Granaatappels', '€ 1,99 per kg', 'promo-01-granaatappels.jpg'],
    ['Mis Anadolu rode linzen', '€ 1,99 per stuk · 1000 g', 'promo-02-rode-linzen.jpg'],
    ['Gesas Petitbeurre & Finger', '€ 1,99 per stuk · 700 g', 'promo-03-gesas-biscuits.jpg'],
    ['Eti Tutku', '€ 1,49 per stuk · 160 g', 'promo-03-gesas-biscuits.jpg'],
    ['Mr. Milk Böreklik & White Combi', '€ 1,99 per stuk · 800 g', 'promo-04-mr-milk-boreklik-white-combi.jpg'],
    ['Hocaoğlu Ayran & Ayran', '€ 3,99 per pak 10 × 250 ml · € 5,99 per pak 20 stuks', 'promo-05-hocaoglu-ayran.jpg'],
    ['Lamshals', '€ 11,99 per kg', 'promo-06-lamshals.jpg'],
    ['Gönül Dağı zwarte olijven', '€ 2,49 per pot · 1000 g', 'promo-07-zwarte-olijven.jpg'],
    ['Altad tomatenpuree', '€ 1,49 per stuk · 830 g', 'promo-08-altad-tomatenpuree.jpg'],
    ['Jonagold appels', '€ 0,99 per kg', 'promo-09-jonagold-appels.jpg'],
    ['Kaki’s', '€ 2,99 per kg', 'promo-10-kakis.jpg'],
    ['Ege witte bonen & kikkererwten', '€ 0,99 per pot', 'promo-11-ege-witte-bonen-kikkererwten.jpg'],
    ['Mango', '€ 0,49 per stuk', 'promo-12-mango.jpg'],
    ['Arabian Garden basmati rijst', '€ 10,99 per stuk · 4500 g', 'promo-13-basmati-rijst.jpg'],
    ['Mis zonnebloemolie', '€ 1,99 per stuk · 900 ml', 'promo-14-zonnebloemolie.jpg'],
    ['Lamsribben', '€ 11,99 per kg', 'promo-15-lamsribben.jpg'],
    ['Lamsschouder', '€ 12,99 per kg', 'promo-16-lamsschouder.jpg'],
    ['Lamsbout', '€ 13,99 per kg', 'promo-17-lamsbout.jpg'],
    ['Kippenvleugels', '€ 2,99 per kg', 'promo-18-kippenvleugels.jpg'],
    ['Verse kipfilet', '€ 5,49 per kg', 'promo-19-verse-kipfilet.jpg']
  ];
  function mount() {
    const ours = document.querySelector('[data-helin-acties]');
    if (Date.now() > end) {
      if (ours) ours.remove();
      const hidden = document.getElementById('promoties-catalogus');
      if (hidden) { hidden.id = 'promoties'; hidden.style.display = ''; }
      return;
    }
    if (ours) return;
    const anchor = document.getElementById('promoties');
    if (!anchor) return;
    // Hide the older generic promo grid; the weekpromo takes over #promoties.
    anchor.id = 'promoties-catalogus';
    anchor.style.display = 'none';
    const section = document.createElement('section');
    section.id = 'promoties';
    section.setAttribute('data-helin-acties', '');
    section.className = 'helin-acties';
    section.setAttribute('aria-labelledby', 'helin-acties-title');
    section.innerHTML =
      '<div class="helin-acties-inner">' +
        '<div class="helin-acties-head">' +
          '<div><p class="helin-acties-kicker">WEEKPROMO · 16–22 NOVEMBER 2026</p>' +
          '<h2 id="helin-acties-title">Onze weekpromo\u2019s</h2>' +
          '<p>Deze week in Mortsel. Zolang de voorraad strekt.</p></div>' +
          '<p class="helin-acties-place">Antwerpsestraat 11<br>2640 Mortsel</p>' +
        '</div>' +
        '<div class="helin-acties-grid">' +
          products.map(function (p) {
            return '<article class="helin-actie"><img src="/assets/images/acties/' + p[2] +
              '" alt="' + p[0] + ' — ' + p[1] + '" loading="lazy" decoding="async" width="900" height="1125"></article>';
          }).join('') +
        '</div>' +
      '</div>';
    anchor.parentNode.insertBefore(section, anchor);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(mount, 60000);
}());
