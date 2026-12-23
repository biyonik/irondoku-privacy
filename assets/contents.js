// Optional. The page works without this file.
// 1. Marks the section being read in the contents list and keeps it in view.
// 2. Keeps the reader's section when they switch language.
(function () {
  'use strict';

  var langLinks = document.querySelectorAll('.langs a:not([aria-current])');
  function carryHash() {
    langLinks.forEach(function (a) {
      a.hash = location.hash === '#top' || location.hash === '#policy' ? '' : location.hash;
    });
  }
  carryHash();
  addEventListener('hashchange', carryHash);

  var links = document.querySelectorAll('.toc a');
  var heads = Array.prototype.map.call(links, function (a) {
    return document.getElementById(a.hash.slice(1));
  });
  var queued = false;
  var last = -1;
  // Scrolls only the list, so that the marked entry is in view on short screens.
  function reveal(a) {
    var list = a.closest('.toc');
    var item = a.getBoundingClientRect();
    var box = list.getBoundingClientRect();
    if (item.top < box.top + 8 || item.bottom > box.bottom - 8) {
      list.scrollTop += item.top - box.top - box.height / 2;
    }
  }
  function mark() {
    queued = false;
    var now = -1;
    heads.forEach(function (h, i) {
      if (h.getBoundingClientRect().top < innerHeight * 0.35) now = i;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) now = heads.length - 1;
    links.forEach(function (a, i) {
      if (i === now) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (now !== last && now >= 0) reveal(links[now]);
    last = now;
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(mark); }
  }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  mark();
})();
