/* ==========================================================================
   Bright Way Capital International (Pvt) Ltd.
   Central Site Configuration (Public Company Details)
   Edit values here once — updates automatically across Navbar, Footer & Pages
   ========================================================================== */

window.BRIGHTWAY_CONFIG = {
  companyName: "Bright Way Capital International (Pvt) Ltd.",
  tagline: "For A Better Life",
  phone: "+94 11 234 5678",
  email: "info@brightwaycapital.lk",
  address: "No. 124, Main Street, Colombo 03, Sri Lanka",
  weekdayHours: "Mon – Fri: 8:30 AM – 5:00 PM",
  saturdayHours: "Sat: 9:00 AM – 1:00 PM",
  copyrightYear: "2026"
};

window.applyBrightwayConfig = function (scope) {
  const cfg = window.BRIGHTWAY_CONFIG;
  if (!cfg) return;

  const root = scope || document;
  const cleanPhone = cfg.phone.replace(/[^+\d]/g, "");

  root.querySelectorAll("[data-config]").forEach(function (el) {
    const key = el.getAttribute("data-config");

    if (key === "phone") {
      el.textContent = cfg.phone;
    } else if (key === "phoneLink") {
      el.setAttribute("href", "tel:" + cleanPhone);
      if (el.children.length === 0) {
        el.textContent = cfg.phone;
      }
    } else if (key === "email") {
      el.textContent = cfg.email;
    } else if (key === "emailLink") {
      el.setAttribute("href", "mailto:" + cfg.email);
      if (el.children.length === 0) {
        el.textContent = cfg.email;
      }
    } else if (key === "address") {
      el.textContent = cfg.address;
    } else if (key === "weekdayHours") {
      el.textContent = cfg.weekdayHours;
    } else if (key === "saturdayHours") {
      el.textContent = cfg.saturdayHours;
    } else if (key === "fullHours") {
      el.textContent = cfg.weekdayHours + " | " + cfg.saturdayHours;
    } else if (key === "companyName") {
      el.textContent = cfg.companyName;
    } else if (key === "tagline") {
      el.textContent = cfg.tagline.toUpperCase();
    } else if (key === "copyrightYear") {
      el.textContent = cfg.copyrightYear;
    }
  });
};

document.addEventListener("DOMContentLoaded", function () {
  window.applyBrightwayConfig(document);
});
