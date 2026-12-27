/* ==========================================================================
   Bright Way Capital International (Pvt) Ltd.
   Branches Region Filter & Search
   ========================================================================== */

(function initBranchFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("branch-search-input");
  const branchCards = document.querySelectorAll(".branch-card");
  const emptyState = document.getElementById("branches-empty");

  if (!branchCards.length) return;

  let activeRegion = "all";

  function applyFilters() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;

    branchCards.forEach(function (card) {
      const region = card.getAttribute("data-region") || "";
      const text = card.textContent.toLowerCase();

      const matchesRegion = activeRegion === "all" || region === activeRegion;
      const matchesQuery = !query || text.indexOf(query) !== -1;

      if (matchesRegion && matchesQuery) {
        card.classList.remove("is-hidden");
        visibleCount++;
      } else {
        card.classList.add("is-hidden");
      }
    });

    if (emptyState) {
      emptyState.classList.toggle("is-visible", visibleCount === 0);
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      activeRegion = btn.getAttribute("data-filter") || "all";
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
})();
