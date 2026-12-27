/* ==========================================================================
   Bright Way Capital International (Pvt) Ltd.
   Reusable Navbar Loader (works from root & pages/ subfolder)
   ========================================================================== */

(function loadNavbar() {
  const placeholder = document.getElementById("navbar-placeholder");
  if (!placeholder) return;

  // Root prefix: "./" for index.html, "../" for files inside pages/
  const root = placeholder.getAttribute("data-root") || "./";

  fetch(root + "components/navbar.html")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Failed to load navbar (" + response.status + ")");
      }
      return response.text();
    })
    .then(function (html) {
      const temp = document.createElement("div");
      temp.innerHTML = html;

      // Adjust relative href & src paths when loaded from subfolders (e.g. pages/)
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

      // Highlight the active page link automatically
      const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

      temp.querySelectorAll(".navbar__link[data-page]").forEach(function (link) {
        if (link.getAttribute("data-page") === currentPage) {
          link.classList.add("active");
        }
      });

      // Apply centralized company config if available
      if (typeof window.applyBrightwayConfig === "function") {
        window.applyBrightwayConfig(temp);
      }

      // Replace placeholder directly so sticky header stays a direct child of <body>
      placeholder.replaceWith.apply(placeholder, Array.from(temp.childNodes));
    })
    .catch(function (error) {
      console.error("Navbar load error:", error);
    });
})();
