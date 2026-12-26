(function (window, document) {
  'use strict';

  function splitText(element, className, mode, stagger) {
    if (!element || element.getAttribute('data-motion-split')) return;

    var walker = document.createTreeWalker(element, document.defaultView.NodeFilter.SHOW_TEXT);
    var textNodes = [];
    var textNode;
    var index = 0;

    while ((textNode = walker.nextNode())) textNodes.push(textNode);

    textNodes.forEach(function (node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return;
      var fragment = document.createDocumentFragment();
      var tokens = mode === 'character'
        ? Array.from(node.nodeValue)
        : (node.nodeValue.match(/\s+|[^\s]+/g) || []);

      tokens.forEach(function (token) {
        if (/^\s+$/.test(token)) {
          fragment.appendChild(document.createTextNode(token));
          return;
        }
        var part = document.createElement('span');
        part.className = className;
        part.style.setProperty('--split-delay', (index * stagger) + 'ms');
        if (mode === 'character') part.setAttribute('aria-hidden', 'true');
        part.textContent = token;
        fragment.appendChild(part);
        index += 1;
      });

      node.parentNode.replaceChild(fragment, node);
    });

    element.setAttribute('data-motion-split', mode);
  }

  window.MEDInfraMotion = {
    splitWords: function (element, className, stagger) {
      splitText(element, className, 'word', stagger || 50);
    },
    splitCharacters: function (element, className, stagger) {
      splitText(element, className, 'character', stagger || 30);
    }
  };
}(window, document));
