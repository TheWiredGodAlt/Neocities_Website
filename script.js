//The random banners JS code
(function () {
  'use strict';

  function $(selector) {
    return document.querySelector(selector);
  }
  var COLLAPSE_KEY = 'wiredgod:collapsedBoxes';

  function loadCollapsedState() {
    try {
      var raw = localStorage.getItem(COLLAPSE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
      return {};
    } catch (e) {
      return {};
    }
  }

  function saveCollapsedState(map) {
    try {
      localStorage.setItem(COLLAPSE_KEY, JSON.stringify(map));
    } catch (e) {
    }
  }

  function initCollapsibleBoxes() {
    var boxes = Array.prototype.slice.call(
      document.querySelectorAll('.box[data-box-id]')
    );
    if (!boxes.length) return;

    var state = loadCollapsedState();

    boxes.forEach(function (box) {
      var id = box.getAttribute('data-box-id');
      if (!id) return;

      var toggleBtn = box.querySelector('.hdr-arrows');
      var body = box.querySelector('.box-body');
      if (!toggleBtn || !body) return;

      var isCollapsed = !!state[id];
      if (isCollapsed) {
        box.classList.add('collapsed');
        toggleBtn.setAttribute('aria-expanded', 'false');
      } else {
        box.classList.remove('collapsed');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }

      toggleBtn.addEventListener('click', function () {
        var currentlyCollapsed = box.classList.toggle('collapsed');
        toggleBtn.setAttribute('aria-expanded', currentlyCollapsed ? 'false' : 'true');
        state[id] = currentlyCollapsed;
        saveCollapsedState(state);
      });
    });
  }

  function highlightCurrentPage() {
    var currentFile = window.location.pathname.split('/').pop() || 'index.html';

    var links = document.querySelectorAll('.nav-links a[href]');
    links.forEach(function (link) {
      if (link.getAttribute('href') === currentFile) {
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  initCollapsibleBoxes();
  initLastChecked();
  highlightCurrentPage();
  initReadingTime();
})();


