/* Shared site footer: one file, used by every page.
   Each page has <div id="site-footer"></div> and loads this script. */
(function () {
  var REPO_COMMITS = "https://api.github.com/repos/nastiabiriukova/portfolio2.0/commits?per_page=1";
  var LAST_UPDATED_FALLBACK = "2026-12-21T12:00:00Z";

  var css = `
  .sf { background: #0F0F0F; color: #fff; font-family: 'Inter Tight', sans-serif; padding: 48px 40px 0;
        -webkit-font-smoothing: antialiased; }
  .sf a { color: inherit; text-decoration: none; }
  .sf-top { display: flex; align-items: flex-start; padding-bottom: 104px; }
  .sf-top > * { flex: 1; min-width: 0; }
  .sf-flower { display: inline-flex; color: #fff; }
  .sf-flower svg { display: block; width: 34px; height: 34px; transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1); }
  .sf-flower:hover svg { transform: rotate(72deg); }
  .sf-flower:focus-visible { outline: 2px solid #fff; outline-offset: 4px; border-radius: 50%; }
  .sf-statement { margin: 0; max-width: 600px; font-weight: 500; font-size: 40px; line-height: 1.32; letter-spacing: -0.8px; }
  .sf-links { display: flex; gap: 36px; align-items: center; margin-top: 56px; }
  .sf-links a { display: inline-flex; opacity: 0.85; transition: opacity 0.2s; }
  .sf-links a:hover, .sf-links a:focus-visible { opacity: 1; }
  .sf-links a:focus-visible { outline: 2px solid #fff; outline-offset: 4px; border-radius: 4px; }
  .sf-links svg { width: 34px; height: 34px; }
  .sf-bottom { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;
               border-top: 1px solid rgba(255,255,255,0.12); padding: 40px 0;
               font-size: 20px; color: #9F9F9F; font-variant-numeric: tabular-nums; }
  .sf-time { display: flex; align-items: center; gap: 10px; margin: 0; }
  .sf-time svg { width: 24px; height: 24px; flex-shrink: 0; }
  .sf-time .sf-city { margin-left: 4px; }
  .sf-updated { margin: 0; }
  @media (max-width: 1024px) { .sf { padding: 40px 30px 0; } .sf-statement { font-size: 32px; } }
  @media (max-width: 768px) {
    .sf { padding: 40px 20px 0; }
    .sf-top { flex-direction: column; gap: 40px; padding-bottom: 56px; }
    .sf-flower svg { width: 28px; height: 28px; }
    .sf-statement { font-size: 26px; letter-spacing: -0.5px; }
    .sf-links { margin-top: 32px; gap: 28px; }
    .sf-links svg { width: 30px; height: 30px; }
    .sf-bottom { flex-direction: column; align-items: flex-start; padding: 24px 0; font-size: 16px; }
    .sf-time svg { width: 20px; height: 20px; }
  }
  @media (prefers-reduced-motion: reduce) { .sf-flower svg { transition: none; } .sf-flower:hover svg { transform: none; } }
  `;

  var FLOWER = '<svg viewBox="56 56 400 400" aria-hidden="true"><defs><mask id="sf-flower-hole"><rect width="512" height="512" fill="#fff"/><ellipse cx="260" cy="259" rx="46" ry="51.52" transform="rotate(-20 260 259)" fill="#000"/></mask></defs><g fill="currentColor" mask="url(#sf-flower-hole)"><ellipse cx="248.7" cy="152.3" rx="92" ry="86.5" transform="rotate(-4 248.7 152.3)"/><ellipse cx="348.6" cy="218.6" rx="95.7" ry="83" transform="rotate(68 348.6 218.6)"/><ellipse cx="324.9" cy="338.1" rx="89.2" ry="89.1" transform="rotate(140 324.9 338.1)"/><ellipse cx="202" cy="342.4" rx="93.8" ry="84.8" transform="rotate(212 202 342.4)"/><ellipse cx="153.1" cy="230.3" rx="91.1" ry="88.2" transform="rotate(284 153.1 230.3)"/><circle cx="256" cy="256" r="94"/></g></svg>';
  var AT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>';
  var LINKEDIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="currentColor"/><path fill="#0F0F0F" d="M6.6 9.6h2.5V17.5H6.6zM7.85 5.7a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9zM10.7 9.6h2.4v1.1c.35-.65 1.2-1.3 2.5-1.3 2.6 0 3.1 1.7 3.1 3.9v4.2h-2.5v-3.7c0-.9 0-2.1-1.3-2.1s-1.6 1-1.6 2v3.8h-2.6z"/></svg>';
  var DRIBBBLE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="M8.4 3.4c3.2 4.4 5.5 9.3 6.9 15.8M2.9 10.3c5.3.5 10.6-.6 15.5-4.5M5.5 18.6c3.4-4.1 8.2-5.5 15.6-3.9"/></svg>';
  var RAIN_CLOUD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 15.5h10.2a4 4 0 0 0 .55-7.96A5.5 5.5 0 0 0 7.1 8.6 3.45 3.45 0 0 0 7 15.5z"/><path d="M8.5 18.2l-.6 1.6M12 18.2l-.6 1.6M15.5 18.2l-.6 1.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 14.6A8.2 8.2 0 0 1 9.4 4.4a8.2 8.2 0 1 0 10.2 10.2z"/></svg>';

  function berlinNow() {
    var d = new Date();
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Berlin", hour: "numeric", minute: "2-digit", hour12: true }).formatToParts(d);
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ""; };
    var h24 = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", hourCycle: "h23" }).format(d));
    return { text: get("hour") + ":" + get("minute") + " " + get("dayPeriod").toLowerCase(), day: h24 >= 6 && h24 < 18 };
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "Europe/Berlin" });
  }

  function mount() {
    var host = document.getElementById("site-footer");
    if (!host) return;

    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    host.innerHTML =
      '<footer class="sf" id="contact">' +
        '<div class="sf-top">' +
          '<div><a class="sf-flower" href="/" aria-label="Ana Biriukova, home">' + FLOWER + '</a></div>' +
          '<div>' +
            '<p class="sf-statement">Open to product design roles in Berlin or remote.</p>' +
            '<nav class="sf-links" aria-label="Contact links">' +
              '<a href="mailto:nastia.biriukova@gmail.com" aria-label="Email" title="Email">' + AT + '</a>' +
              '<a href="https://www.linkedin.com/in/ana-biriukova/" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">' + LINKEDIN + '</a>' +
              '<a href="https://dribbble.com/Biriukova77" target="_blank" rel="noopener" aria-label="Dribbble" title="Dribbble">' + DRIBBBLE + '</a>' +
            '</nav>' +
          '</div>' +
        '</div>' +
        '<div class="sf-bottom">' +
          '<p class="sf-time"><span class="sf-icon"></span><span class="sf-clock"></span><span class="sf-city">Berlin, Germany</span></p>' +
          '<p class="sf-updated">Last updated <span class="sf-date"></span></p>' +
        '</div>' +
      '</footer>';

    var icon = host.querySelector(".sf-icon"), clock = host.querySelector(".sf-clock"), timeRow = host.querySelector(".sf-time");
    var lastDay = null;
    function tick() {
      var now = berlinNow();
      clock.textContent = now.text;
      timeRow.setAttribute("aria-label", "Local time in Berlin: " + now.text);
      if (now.day !== lastDay) { icon.innerHTML = now.day ? RAIN_CLOUD : MOON; icon.style.display = "inline-flex"; lastDay = now.day; }
    }
    tick();
    setInterval(tick, 10000);

    var dateEl = host.querySelector(".sf-date");
    dateEl.textContent = formatDate(LAST_UPDATED_FALLBACK);
    fetch(REPO_COMMITS)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var d = j && j[0] && j[0].commit && j[0].commit.committer && j[0].commit.committer.date;
        if (d) dateEl.textContent = formatDate(d);
      })
      .catch(function () {});

    // On React pages, keep the footer hidden until the page content has rendered above it.
    var app = document.getElementById("root");
    if (app && !app.firstChild) {
      host.style.visibility = "hidden";
      var mo = new MutationObserver(function () {
        if (app.firstChild) { host.style.visibility = ""; mo.disconnect(); }
      });
      mo.observe(app, { childList: true });
      setTimeout(function () { host.style.visibility = ""; mo.disconnect(); }, 6000);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
