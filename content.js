// Buyee lazy-loads via <img class="lazyLoadV2" src="spacer.gif" data-src="real.jpg">.
// Swap data-src into src right away, including images added later.
(function () {
  function load(img) {
    const real = img.getAttribute("data-src");
    if (real && img.getAttribute("src") !== real) {
      img.setAttribute("src", real);
    }
  }

  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.matches("img[data-src]")) load(root);
    root.querySelectorAll("img[data-src]").forEach(load);
  }

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes") load(m.target);
      else m.addedNodes.forEach(scan);
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-src"],
  });

  document.addEventListener("DOMContentLoaded", () => scan(document.documentElement));
  window.addEventListener("load", () => scan(document.documentElement));
})();
