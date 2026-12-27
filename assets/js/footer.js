/* ==========================================================================
   Bright Way Capital International (Pvt) Ltd.
   Reusable Footer Loader (works from root & pages/ subfolder)
   ========================================================================== */

(function loadFooter() {
  const placeholder = document.getElementById("footer-placeholder");
  if (!placeholder) return;

  const root = placeholder.getAttribute("data-root") || "./";

  fetch(root + "components/footer.html")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Failed to load footer (" + response.status + ")");
      }
      return response.text();
    })
    .then(function (html) {
      const temp = document.createElement("div");
      temp.innerHTML = html;

      if (root !== "./") {
        temp.querySelectorAll("a[href]").forEach(function (link) {
          const href = link.getAttribute("href");
          if (
            href &&
            !href.startsWith("http") &&
            !href.startsWith("mailto:") &&
            !href.startsWith("tel:") &&
            !href.startsWith("#")
          ) {
            link.setAttribute("href", root + href);
          }
        });

        temp.querySelectorAll("img[src]").forEach(function (img) {
          const src = img.getAttribute("src");
          if (src && !src.startsWith("http") && !src.startsWith("data:")) {
            img.setAttribute("src", root + src);
          }
        });
      }

      // Apply centralized company config if available
      if (typeof window.applyBrightwayConfig === "function") {
        window.applyBrightwayConfig(temp);
      }

      placeholder.replaceWith.apply(placeholder, Array.from(temp.childNodes));
    })
    .catch(function (error) {
      console.error("Footer load error:", error);
    });
})();
