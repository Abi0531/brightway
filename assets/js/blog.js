/* ==========================================================================
   Bright Way Capital International (Pvt) Ltd.
   Blog Category Filter & Article Reader Modal
   ========================================================================== */

(function initBlog() {
  const filterBtns = document.querySelectorAll(".blog-filter-btn");
  const cards = document.querySelectorAll(".blog-card");
  const readButtons = document.querySelectorAll("[data-article-id]");

  // Category Filtering
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const category = btn.getAttribute("data-category") || "all";

      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      cards.forEach(function (card) {
        const cardCat = card.getAttribute("data-category") || "";
        const match = category === "all" || cardCat === category;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Full Article Content Store
  const articles = {
    "working-capital": {
      category: "SME Growth",
      date: "December 2026 • 4 min read",
      image: "../assets/images/hero-finance.jpg",
      title: "5 Smart Ways Small Businesses Can Manage Working Capital Effectively",
      paragraphs: [
        "For retail shops, traders, and growing small enterprises in Sri Lanka, steady cash flow is just as important as making sales. Even profitable businesses can face pressure when inventory costs, supplier bills, and customer credit cycles do not line up.",
        "Start by separating daily business cash from personal household expenses. Recording simple daily inflows and outflows in a notebook or phone makes it easy to spot slow-moving stock and peak sales periods.",
        "Second, align financing with your actual revenue rhythm. An SME Business Loan with flexible repayment terms lets you restock fast-moving items ahead of festive seasons without draining your emergency reserve.",
        "Finally, review your cash buffer monthly and keep a trusted relationship with your Bright Way branch officer so expansion capital is ready whenever a good business opportunity arrives."
      ]
    },
    "women-ventures": {
      category: "Women Entrepreneurs",
      date: "December 2026 • 3 min read",
      image: "../assets/images/loan-women.jpg",
      title: "How Women-Led Home Ventures Are Transforming Local Economies",
      paragraphs: [
        "Across Sri Lanka, women entrepreneurs are driving remarkable community progress — from handloom and tailoring studios to home bakeries, plant nurseries, and neighborhood retail shops.",
        "Access to respectful, approachable credit often marks the turning point between a small hobby and a thriving family enterprise. With modest initial funding for a sewing machine, raw fabrics, or packaging, women-led businesses rapidly multiply household income.",
        "Bright Way Capital's Women's Empowerment Loans are structured around manageable installments and supportive field officer visits so women can grow with confidence and independence."
      ]
    },
    "gold-loan-guide": {
      category: "Gold Loans",
      date: "November 2026 • 4 min read",
      image: "../assets/images/loan-gold.jpg",
      title: "Everything You Should Know Before Taking a Gold Loan",
      paragraphs: [
        "A Gold Loan is one of the fastest and most practical ways to access instant cash during urgent personal or business moments without selling cherished family jewellery.",
        "Before choosing a provider, always verify three essentials: accurate karat valuation per sovereign, transparent interest terms with clear redemption rules, and secure, insured vault custody.",
        "At Bright Way Capital, our branch counters evaluate your 18K–24K gold articles transparently right in front of you, disburse cash on the spot, and offer convenient renewal or partial payment options whenever you are ready."
      ]
    },
    "weekly-budget": {
      category: "Financial Tips",
      date: "November 2026 • 3 min read",
      image: "../assets/images/about-community.jpg",
      title: "Building a Simple Weekly Budget for Micro-Entrepreneurs",
      paragraphs: [
        "When income arrives daily or weekly — as it does for market vendors, farmers, and self-employed tradespeople — monthly budgeting can feel difficult. Switching to a simple weekly budget makes money management far easier.",
        "Divide each week's earnings into four clear buckets: restocking business supplies, household essentials, scheduled loan installment, and a small emergency savings reserve.",
        "Setting aside your loan installment little by little each day removes end-of-week stress and steadily builds a strong, reliable credit track record."
      ]
    },
    "field-advisory": {
      category: "Company News",
      date: "October 2026 • 2 min read",
      image: "../assets/images/hero-building.jpg",
      title: "Bright Way Capital Expands Doorstep Field Advisory Services",
      paragraphs: [
        "To make financial services even more convenient for busy shop owners, farmers, and community groups, Bright Way Capital International (Pvt) Ltd. is strengthening its doorstep field officer network across our regional branches.",
        "Customers can now schedule friendly consultations right at their business premises or community centers — saving valuable travel time while receiving transparent explanations of our Microfinance, Gold, SME, and Women's Empowerment Loan options.",
        "Contact your nearest Bright Way branch to arrange a visit with an officer in your area."
      ]
    },
    "repayment-schedule": {
      category: "SME Growth",
      date: "October 2026 • 3 min read",
      image: "../assets/images/services-banner.jpg",
      title: "Weekly vs. Monthly Installments: Choosing Your Best Repayment Plan",
      paragraphs: [
        "Selecting the right repayment frequency can make a big difference in how comfortably your business handles a loan. There is no single plan that fits everyone — the best option matches how often your business earns cash.",
        "Weekly installments work wonderfully for daily-cash businesses like groceries, produce stalls, and tailoring services, because smaller frequent payments keep balances light and disciplined.",
        "Monthly installments often suit established SMEs, salaried individuals, or invoice-based suppliers whose major collections arrive once or twice a month. Speak with a Bright Way officer to tailor your schedule."
      ]
    },
    "credit-history": {
      category: "Financial Tips",
      date: "September 2026 • 3 min read",
      image: "../assets/images/about-banner.jpg",
      title: "How a Healthy Repayment Track Record Unlocks Bigger Opportunities",
      paragraphs: [
        "Consistent, on-time loan repayments are one of the strongest assets any micro-entrepreneur or SME owner can build. Every completed loan cycle demonstrates reliability and financial discipline.",
        "As your repayment history grows stronger with Bright Way Capital, you become eligible for faster repeat approvals and progressive loan limits — helping you move smoothly from micro-credit to larger SME expansion financing.",
        "If an unexpected challenge ever affects your cash flow, communicate early with your branch officer so we can guide you responsibly."
      ]
    }
  };

  const modal = document.getElementById("article-modal");
  const modalImg = document.getElementById("modal-image");
  const modalCat = document.getElementById("modal-category");
  const modalDate = document.getElementById("modal-date");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close");

  function openArticle(id) {
    const item = articles[id];
    if (!item || !modal) return;

    modalImg.src = item.image;
    modalImg.alt = item.title;
    modalCat.textContent = item.category;
    modalDate.textContent = item.date;
    modalTitle.textContent = item.title;
    modalBody.innerHTML = item.paragraphs
      .map(function (p) {
        return "<p>" + p + "</p>";
      })
      .join("");

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  readButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openArticle(btn.getAttribute("data-article-id"));
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
    }
  });
})();
