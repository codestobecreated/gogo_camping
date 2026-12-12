/**
 * Runs before the page's own scripts (rendered first in the body): remembers
 * any title the page's scripts set with `document.title = ...`.
 */
export const TITLE_HOOK = `(function () {
  try {
    var d = Object.getOwnPropertyDescriptor(Document.prototype, "title");
    Object.defineProperty(document, "title", {
      configurable: true,
      get: function () { return d.get.call(document); },
      set: function (v) { window.__gogoTitle = v; d.set.call(document, v); }
    });
  } catch (e) {}
})();`;
