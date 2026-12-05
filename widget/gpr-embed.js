/**
 * Global Property Radar — Lightweight Embeddable Widget
 * Usage:
 *   <div id="gpr-widget" data-budget="250000" data-theme="dark"></div>
 *   <script src="gpr-embed.js" defer></script>
 * Live Terminal: https://www.godubai.estate/global-roi-calculator/
 */
(function () {
  const container = document.getElementById("gpr-widget");
  if (!container) return;

  const budget = Number(container.getAttribute("data-budget")) || 250000;
  const theme = container.getAttribute("data-theme") === "light" ? "light" : "dark";
  const targetUrl = "https://www.godubai.estate/global-roi-calculator/";

  const colors =
    theme === "light"
      ? { bg: "#FFFFFF", border: "#E2E8F0", title: "#0F172A", sub: "#475569", accent: "#B08D57" }
      : { bg: "#0B0F19", border: "#1E293B", title: "#F8FAFC", sub: "#94A3B8", accent: "#C8A96E" };

  container.innerHTML = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:${colors.bg};border:1px solid ${colors.border};border-radius:14px;padding:20px;max-width:440px;box-sizing:border-box;">
      <div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:${colors.accent};font-weight:700;margin-bottom:6px;">
        Global Property Radar • 62 Countries
      </div>
      <div style="font-size:18px;font-weight:700;color:${colors.title};margin-bottom:8px;">
        Compare Real Estate ROI &amp; Golden Visas
      </div>
      <div style="font-size:13px;line-height:1.5;color:${colors.sub};margin-bottom:16px;">
        Simulate net rental yields, Airbnb income, taxes, and 5-year wealth for a
        <strong style="color:${colors.title};">$${budget.toLocaleString()}</strong> budget across 2,265+ districts.
      </div>
      <a href="${targetUrl}" target="_blank" rel="noopener"
         style="display:inline-block;background:${colors.accent};color:#0B0F19;font-weight:700;font-size:13px;padding:10px 16px;border-radius:8px;text-decoration:none;">
        Launch Interactive Calculator &rarr;
      </a>
    </div>
  `;
})();
