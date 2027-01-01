(function () {
  'use strict';

  var RESET_DELAY_MS = 2200;

  function selectText(element) {
    if (!window.getSelection || !document.createRange) return;
    try {
      var range = document.createRange();
      range.selectNodeContents(element);
      var selection = window.getSelection();
      if (!selection) return;
      selection.removeAllRanges();
      selection.addRange(range);
    } catch (error) {
      // Ignore selection errors in restricted environments.
    }
  }

  function initCitations() {
    document.querySelectorAll('[data-copy]').forEach(function (button) {
      var defaultLabel = button.textContent.trim() || 'Copy BibTeX';
      var resetTimer = null;

      button.addEventListener('click', async function () {
        var container = button.closest('details, .cite-drawer');
        var parent = button.parentElement;
        var citation =
          (container && container.querySelector('pre')) ||
          (parent && parent.querySelector('pre'));
        var status =
          (container && container.querySelector('[role="status"]')) ||
          (parent && parent.querySelector('[role="status"]'));

        if (!citation) return;

        var text = citation.textContent.trim();
        if (resetTimer) {
          window.clearTimeout(resetTimer);
          resetTimer = null;
        }
        if (status) {
          status.textContent = '';
        }

        try {
          if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
            throw new Error('Clipboard unavailable');
          }
          await navigator.clipboard.writeText(text);
          button.dataset.copied = 'true';
          button.textContent = 'Copied';
          if (status) {
            status.textContent = 'BibTeX citation copied.';
          }
          if (resetTimer) {
            window.clearTimeout(resetTimer);
          }
          resetTimer = window.setTimeout(function () {
            delete button.dataset.copied;
            button.textContent = defaultLabel;
            if (status) {
              status.textContent = '';
            }
            resetTimer = null;
          }, RESET_DELAY_MS);
        } catch (error) {
          delete button.dataset.copied;
          button.textContent = defaultLabel;
          selectText(citation);
          if (status) {
            status.textContent = 'Could not copy automatically. Select and copy the BibTeX above.';
          }
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCitations);
  } else {
    initCitations();
  }
})();

