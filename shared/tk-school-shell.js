(function(){
  'use strict';
  var script = document.currentScript;
  var gameHome = script && script.dataset.home ? script.dataset.home : './';
  var schoolHome = 'https://tkislambinataqwa123.vercel.app/';
  var logo = 'https://tkislambinataqwa123.vercel.app/logo.png';
  var isLanding = gameHome === './';
  document.body.classList.toggle('tk-shell-home', isLanding);

  var top = document.createElement('div');
  top.className = 'tk-school-topline';
  top.textContent = 'Belajar dengan gembira, tumbuh menjadi generasi berakhlak mulia';

  var header = document.createElement('header');
  header.className = 'tk-school-header';
  header.innerHTML =
    '<a class="tk-school-brand" href="' + schoolHome + '" aria-label="Beranda TK Islam Bina Taqwa">' +
      '<img src="' + logo + '" alt="Logo TK Islam Bina Taqwa" width="48" height="48">' +
      '<span class="tk-school-brand-copy"><span>TK ISLAM</span><strong>BINA TAQWA</strong><small>Tumbuh Ceria • Berakhlak Mulia</small></span>' +
    '</a>' +
    '<nav class="tk-school-nav" aria-label="Navigasi sekolah">' +
      '<a href="' + schoolHome + '">Beranda Sekolah</a>' +
      '<a class="tk-school-primary" href="' + gameHome + '">Semua Permainan</a>' +
    '</nav>';

  var footer = document.createElement('footer');
  footer.className = 'tk-school-footer';
  footer.innerHTML =
    '<div class="tk-school-footer-brand"><img src="' + logo + '" alt="" width="42" height="42">' +
      '<span><strong>TK ISLAM BINA TAQWA</strong><small>Tumbuh Ceria • Berakhlak Mulia</small></span></div>' +
    '<p class="tk-school-footer-note">Belajar • Bermain • Berakhlak Mulia<br>© ' + new Date().getFullYear() + ' TK ISLAM BINA TAQWA</p>';

  document.body.insertBefore(header, document.body.firstChild);
  document.body.insertBefore(top, header);
  document.body.appendChild(footer);
})();