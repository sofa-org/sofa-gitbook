// Behaviour for the SOFA docs pages. Loaded on every language page by scripts/ui.mjs.
// HonKit swaps page content without a full reload, so enhance() runs again on each "page.change".
(function () {
  'use strict';

  var THEME_KEY = 'sofa-theme';
  var ADDRESS = /^0x[0-9a-fA-F]{40}$/;
  var NUMBER = /^[-+~≈]?\$?\d[\d,]*(\.\d+)?%?$/;
  // Block explorers for developer/contracts, in the order of that page's chain sections (h2).
  var EXPLORERS = [
    'https://etherscan.io/address/',
    'https://arbiscan.io/address/',
    'https://bscscan.com/address/',
    'https://polygonscan.com/address/',
    'https://seitrace.com/address/',
  ];

  function copyButton(getText) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'sofa-copy';
    button.textContent = 'Copy';
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(getText()).then(function () {
        button.textContent = '✓';
        button.classList.add('is-copied');
        setTimeout(function () {
          button.textContent = 'Copy';
          button.classList.remove('is-copied');
        }, 1500);
      });
    });
    return button;
  }

  function enhanceCodeBlocks(section) {
    section.querySelectorAll('pre').forEach(function (pre) {
      if (pre.querySelector('.sofa-copy')) return;
      var code = pre.querySelector('code') || pre;
      pre.appendChild(copyButton(function () { return code.textContent; }));
    });
  }

  function explorerFor(element, section) {
    if (!/\/developer\/contracts(\.html)?$/.test(location.pathname)) return null;
    var chainIndex = -1;
    section.querySelectorAll('h2').forEach(function (heading) {
      if (heading.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) chainIndex += 1;
    });
    return EXPLORERS[chainIndex] || null;
  }

  function enhanceAddresses(section) {
    section.querySelectorAll('td, :not(pre) > code').forEach(function (element) {
      var address = element.textContent.trim();
      if (!ADDRESS.test(address) || element.querySelector('.sofa-address')) return;
      var wrapper = document.createElement('span');
      wrapper.className = 'sofa-address';
      var explorer = explorerFor(element, section);
      var label = document.createElement(explorer ? 'a' : 'span');
      label.textContent = address;
      if (explorer) {
        label.href = explorer + address;
        label.target = '_blank';
        label.rel = 'noopener';
      }
      wrapper.appendChild(label);
      wrapper.appendChild(copyButton(function () { return address; }));
      element.textContent = '';
      element.appendChild(wrapper);
    });
  }

  function markNumbers(section) {
    section.querySelectorAll('td').forEach(function (cell) {
      if (NUMBER.test(cell.textContent.trim())) cell.classList.add('sofa-number');
    });
  }

  // Replace the theme's side arrows with titled cards at the end of the page.
  function buildPager() {
    var inner = document.querySelector('.page-inner');
    if (!inner || inner.querySelector('.sofa-pager')) return;
    var pager = document.createElement('nav');
    pager.className = 'sofa-pager';
    [['.navigation-prev', 'is-prev', '←'], ['.navigation-next', 'is-next', '→']].forEach(function (item) {
      var source = document.querySelector('.book-body ' + item[0]);
      if (!source) return;
      var link = document.createElement('a');
      link.href = source.getAttribute('href');
      link.className = item[1];
      var arrow = document.createElement('small');
      arrow.textContent = item[2];
      link.appendChild(arrow);
      link.appendChild(document.createTextNode((source.getAttribute('aria-label') || '').replace(/^[^:]*:\s*/, '')));
      pager.appendChild(link);
    });
    if (pager.children.length > 0) inner.appendChild(pager);
  }

  function enhance() {
    var section = document.querySelector('.markdown-section');
    if (section) {
      enhanceCodeBlocks(section);
      enhanceAddresses(section);
      markNumbers(section);
    }
    buildPager();
  }

  function setUpTopbar() {
    var themeToggle = document.querySelector('.sofa-theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem(THEME_KEY, next); } catch (error) { /* storage unavailable */ }
      });
    }
    var language = document.querySelector('.sofa-language');
    if (language) {
      language.addEventListener('change', function () {
        // "/en/tokenomics/" -> "/zh/tokenomics/": the same page exists in every language.
        location.pathname = location.pathname.replace(/^\/[^/]+/, '/' + language.value);
      });
    }
    var menu = document.querySelector('.sofa-menu-toggle');
    if (menu) {
      menu.addEventListener('click', function () {
        var book = document.querySelector('.book');
        if (book) book.classList.toggle('with-summary');
      });
    }
  }

  setUpTopbar();
  enhance();
  if (typeof window.require === 'function') {
    window.require(['gitbook'], function (gitbook) {
      gitbook.events.bind('page.change', enhance);
    });
  }
})();
