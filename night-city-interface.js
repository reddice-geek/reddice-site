(() => {
  "use strict";

  const ROUTES = [
    { label: "Accueil", href: "index.html", key: "index.html", icon: "⌂", detail: "Point de départ", group: "PERSONAL DATA" },
    { label: "Mon parcours", href: "bio.html", key: "bio.html", icon: "◎", detail: "Identité & histoire", group: "PERSONAL DATA" },
    { label: "Mon setup", href: "setup.html", key: "setup.html", icon: "▣", detail: "Matériel & cockpit", group: "PERSONAL DATA" },
    { label: "Bibliothèque", href: "jeux.html", key: "jeux.html", icon: "▤", detail: "Mes jeux", group: "DISCOVER" },
    { label: "Planning live", href: "planning.html", key: "planning.html", icon: "◷", detail: "Prochains rendez-vous", group: "DISCOVER" },
    { label: "Livre d’or", href: "livre-or.html", key: "livre-or.html", icon: "✳", detail: "Messages de la communauté", group: "COMMUNITY" },
    { label: "Contact", href: "contact.html", key: "contact.html", icon: "↗", detail: "Collaborations & conventions", group: "COMMUNITY" },
    { label: "Plan du site", href: "sitemap.html", key: "sitemap.html", icon: "⌘", detail: "Tous les accès", group: "COMMUNITY" },
    { label: "Furioz Compagnie", href: "https://furioz-compagnie.com", key: "external-furioz", icon: "✦", detail: "Le collectif", group: "COMMUNITY", external: true }
  ];

  const PAGE_NAMES = {
    "index.html": ["HOME NODE", "Accueil"],
    "bio.html": ["IDENTITY FILE", "Mon parcours"],
    "setup.html": ["HARDWARE BAY", "Mon setup"],
    "jeux.html": ["GAME ARCHIVE", "Bibliothèque de jeux"],
    "planning.html": ["LIVE SCHEDULE", "Planning des lives"],
    "livre-or.html": ["COMMUNITY FEED", "Livre d’or"],
    "contact.html": ["OPEN CHANNEL", "Contact"],
    "sitemap.html": ["NETWORK MAP", "Plan du site"],
    "404.html": ["SIGNAL LOST", "Page introuvable"],
    "admin.html": ["PRIVATE ACCESS", "Administration"],
    "admin-tools.html": ["CONTROL ROOM", "Console de gestion"]
  };

  const currentFile = () => {
    const name = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return name.includes(".") ? name : `${name || "index"}.html`;
  };

  const make = (tag, className, html) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  };

  function buildSidebar(file) {
    let header = document.querySelector(".rd-header");
    if (!header) {
      header = make("header", "rd-header");
      document.body.insertBefore(header, document.body.firstChild);
    }
    header.className = "rd-header rd-night-city-sidebar";
    header.innerHTML = `
      <div class="rd-sidebar-sheen" aria-hidden="true"></div>
      <div class="rd-sidebar-head">
        <a class="rd-brand" href="./" aria-label="RedDice — accueil">
          <span class="rd-brand-mark"><img src="assets/icon-r.png" alt="" width="84" height="84"></span>
          <span class="rd-brand-copy"><span class="rd-brand-name">RED<span>DICE</span><i>_</i></span><span class="rd-brand-sub">NETRUNNER // STREAM HUB</span></span>
        </a>
        <button class="rd-sidebar-collapse" type="button" aria-label="Réduire le menu" title="Réduire le menu"><span>‹</span></button>
        <button class="rd-menu-toggle" type="button" aria-expanded="false" aria-controls="rd-main-nav" aria-label="Ouvrir le menu"><span></span><span></span><span></span></button>
      </div>
      <div class="rd-sidebar-profile">
        <span class="rd-profile-avatar"><img src="assets/bio-photo.png" alt="" width="72" height="72"></span>
        <span class="rd-profile-copy"><b>CÉDRIC // REDDICE</b><small>STREAMER DEPUIS 2016</small></span>
        <span class="rd-profile-led" aria-label="Profil actif"></span>
      </div>
      <nav class="rd-nav" id="rd-main-nav" aria-label="Navigation principale">
        <div class="rd-nav-group"><span class="rd-nav-group-label">01 / PERSONAL DATA</span><div class="rd-nav-links"></div></div>
        <div class="rd-nav-group"><span class="rd-nav-group-label">02 / DISCOVER</span><div class="rd-nav-links rd-nav-discover"></div></div>
        <div class="rd-nav-group"><span class="rd-nav-group-label">03 / COMMUNITY</span><div class="rd-nav-links rd-nav-community"></div></div>
      </nav>
      <div class="rd-sidebar-bottom">
        <a class="rd-sidebar-live" href="https://twitch.tv/reddice_stream" target="_blank" rel="noopener noreferrer"><span class="rd-live-emblem">▶</span><span><b>REJOINDRE LE LIVE</b><small>TWITCH.TV/REDDICE_STREAM</small></span><i>↗</i></a>
        <button class="rd-command-trigger" type="button"><span>⌕</span><span>RECHERCHE RAPIDE</span><kbd>CTRL K</kbd></button>
        <div class="rd-sidebar-foot"><span>NC / 2026</span><span class="rd-sidebar-foot-signal"><i></i> LINK STABLE</span></div>
      </div>`;

    const groupTargets = {
      "PERSONAL DATA": header.querySelector(".rd-nav-group:first-child .rd-nav-links"),
      "DISCOVER": header.querySelector(".rd-nav-discover"),
      "COMMUNITY": header.querySelector(".rd-nav-community")
    };

    ROUTES.forEach((route, index) => {
      const link = document.createElement("a");
      link.className = "rd-nav-link";
      link.href = route.href;
      link.dataset.route = route.key;
      link.innerHTML = `<span class="rd-nav-icon" aria-hidden="true">${route.icon}</span><span class="rd-nav-label"><b>${route.label}</b><small>${route.detail}</small></span><span class="rd-nav-index">${String(index + 1).padStart(2, "0")}</span>`;
      if (route.key === file) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
      if (route.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.classList.add("rd-nav-external");
      }
      groupTargets[route.group]?.appendChild(link);
    });

    const toggle = header.querySelector(".rd-menu-toggle");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      document.body.classList.toggle("rd-mobile-nav-open", open);
    });
    header.querySelector(".rd-sidebar-collapse").addEventListener("click", () => {
      document.body.classList.toggle("rd-sidebar-collapsed");
      const collapsed = document.body.classList.contains("rd-sidebar-collapsed");
      header.querySelector(".rd-sidebar-collapse").setAttribute("aria-label", collapsed ? "Agrandir le menu" : "Réduire le menu");
      header.querySelector(".rd-sidebar-collapse").title = collapsed ? "Agrandir le menu" : "Réduire le menu";
    });
  }

  function buildTopbar(file) {
    if (document.querySelector(".rd-topbar")) return;
    const [code, title] = PAGE_NAMES[file] || ["NETWORK NODE", "RedDice"];
    const topbar = make("div", "rd-topbar");
    topbar.innerHTML = `
      <div class="rd-topbar-left"><span class="rd-topbar-breadcrumb">NIGHT CITY <i>/</i> REDDICE <i>/</i></span><strong>${title}</strong></div>
      <div class="rd-topbar-right"><span class="rd-topbar-code">${code}</span><span class="rd-topbar-divider"></span><span class="rd-topbar-clock" aria-label="Heure locale">--:--:--</span><button class="rd-topbar-search" type="button" aria-label="Ouvrir la recherche">⌕ <span>COMMAND</span><kbd>⌘ K</kbd></button></div>`;
    const header = document.querySelector(".rd-header");
    if (header?.parentNode) header.parentNode.insertBefore(topbar, header.nextSibling);
    const clock = topbar.querySelector(".rd-topbar-clock");
    const updateClock = () => {
      if (!clock) return;
      clock.textContent = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  function buildMobileDock(file) {
    if (document.querySelector(".rd-mobile-dock")) return;
    const mobileRoutes = [
      ROUTES[0], ROUTES[3], ROUTES[4], ROUTES[6]
    ];
    const dock = make("nav", "rd-mobile-dock");
    dock.setAttribute("aria-label", "Accès rapides");
    mobileRoutes.forEach((route) => {
      const link = document.createElement("a");
      link.href = route.href;
      link.className = "rd-dock-link";
      link.innerHTML = `<span>${route.icon}</span><small>${route.label}</small>`;
      if (route.key === file) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
      dock.appendChild(link);
    });
    const menu = document.createElement("button");
    menu.className = "rd-dock-link rd-dock-menu";
    menu.type = "button";
    menu.innerHTML = "<span>☷</span><small>Menu</small>";
    menu.addEventListener("click", () => {
      const toggle = document.querySelector(".rd-menu-toggle");
      toggle?.click();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    dock.appendChild(menu);
    document.body.appendChild(dock);
  }

  function buildCommandPalette() {
    if (document.querySelector(".rd-command-overlay")) return;
    const overlay = make("div", "rd-command-overlay");
    overlay.innerHTML = `
      <section class="rd-command-panel" role="dialog" aria-modal="true" aria-labelledby="rd-command-title">
        <div class="rd-command-heading"><span class="rd-command-mark">⌕</span><div><span class="rd-command-kicker">NETRUNNER QUICK ACCESS</span><h2 id="rd-command-title">Où veux-tu aller ?</h2></div><button class="rd-command-close" type="button" aria-label="Fermer">ESC</button></div>
        <label class="rd-command-input-wrap"><span>⌕</span><input class="rd-command-input" type="search" placeholder="Rechercher une page, un espace…" autocomplete="off"><kbd>ENTER</kbd></label>
        <div class="rd-command-results" role="listbox" aria-label="Pages disponibles"></div>
        <div class="rd-command-footer"><span>↑ ↓ NAVIGUER</span><span>ENTER OUVRIR</span><span>ESC FERMER</span></div>
      </section>`;
    document.body.appendChild(overlay);

    const input = overlay.querySelector(".rd-command-input");
    const results = overlay.querySelector(".rd-command-results");
    let activeIndex = 0;
    let visibleRoutes = [];

    const render = (query = "") => {
      const normalized = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      visibleRoutes = ROUTES.filter((route) => `${route.label} ${route.detail} ${route.group}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(normalized));
      activeIndex = 0;
      results.innerHTML = "";
      if (!visibleRoutes.length) {
        results.innerHTML = '<div class="rd-command-empty">AUCUN SIGNAL TROUVÉ // MODIFIE TA RECHERCHE</div>';
        return;
      }
      visibleRoutes.forEach((route, index) => {
        const link = document.createElement("a");
        link.href = route.href;
        link.className = `rd-command-result${index === 0 ? " is-selected" : ""}`;
        link.setAttribute("role", "option");
        link.setAttribute("aria-selected", index === 0 ? "true" : "false");
        if (route.external) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
        link.innerHTML = `<span class="rd-command-result-icon">${route.icon}</span><span class="rd-command-result-copy"><b>${route.label}</b><small>${route.detail}</small></span><span class="rd-command-result-group">${route.group}</span><span class="rd-command-result-arrow">↗</span>`;
        link.addEventListener("mouseenter", () => setActive(index));
        results.appendChild(link);
      });
    };

    const setActive = (index) => {
      if (!visibleRoutes.length) return;
      activeIndex = (index + visibleRoutes.length) % visibleRoutes.length;
      [...results.querySelectorAll(".rd-command-result")].forEach((item, i) => {
        item.classList.toggle("is-selected", i === activeIndex);
        item.setAttribute("aria-selected", i === activeIndex ? "true" : "false");
      });
    };

    const open = () => {
      overlay.classList.add("is-open");
      document.body.classList.add("rd-command-open");
      input.value = "";
      render();
      window.setTimeout(() => input.focus(), 30);
    };
    const close = () => {
      overlay.classList.remove("is-open");
      document.body.classList.remove("rd-command-open");
    };

    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") { event.preventDefault(); setActive(activeIndex + 1); }
      if (event.key === "ArrowUp") { event.preventDefault(); setActive(activeIndex - 1); }
      if (event.key === "Enter" && visibleRoutes[activeIndex]) {
        const route = visibleRoutes[activeIndex];
        if (route.external) window.open(route.href, "_blank", "noopener,noreferrer");
        else location.href = route.href;
      }
    });
    overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
    overlay.querySelector(".rd-command-close").addEventListener("click", close);
    document.querySelectorAll(".rd-command-trigger, .rd-topbar-search").forEach((button) => button.addEventListener("click", open));
    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); open(); }
      if (event.key === "Escape" && overlay.classList.contains("is-open")) close();
    });
  }

  function restyleHero() {
    const hero = document.querySelector(".rd-page-hero");
    if (!hero) return;
    hero.classList.add("rd-night-city-hero");
    const code = hero.querySelector(".rd-page-hero-code");
    if (code && !code.querySelector(".rd-hero-code-bracket")) {
      code.innerHTML = `<span class="rd-hero-code-bracket">[</span><span class="rd-page-hero-led"></span>${code.textContent.trim()}<span class="rd-hero-code-bracket">]</span>`;
    }
    const aside = hero.querySelector(".rd-page-hero-aside");
    if (aside && !aside.querySelector(".rd-hero-aside-system")) {
      const panel = make("div", "rd-hero-aside-system", `
        <div class="rd-aside-system-head"><span>PLAYER STATUS</span><i>●</i></div>
        <div class="rd-aside-player"><span class="rd-aside-player-icon">RD</span><span><b>REDDICE_STREAM</b><small>NIGHT CITY CITIZEN</small></span></div>
        <div class="rd-aside-meter"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <div class="rd-aside-system-foot"><span>CONTENT CREATOR</span><b>EST. 2016</b></div>`);
      aside.appendChild(panel);
    }
  }

  function init() {
    if (document.body.dataset.rdNightCityReady === "1") return;
    document.body.dataset.rdNightCityReady = "1";
    document.body.classList.add("rd-night-city");
    const file = currentFile();
    buildSidebar(file);
    buildTopbar(file);
    buildMobileDock(file);
    buildCommandPalette();
    restyleHero();

    document.addEventListener("click", (event) => {
      const link = event.target.closest?.(".rd-nav-link, .rd-dock-link");
      if (link && !link.target && link.href && new URL(link.href, location.href).origin === location.origin) {
        document.body.classList.add("rd-navigation-leave");
      }
      if (event.target.closest?.(".rd-nav-link") && document.body.classList.contains("rd-mobile-nav-open")) {
        document.body.classList.remove("rd-mobile-nav-open");
        const toggle = document.querySelector(".rd-menu-toggle");
        toggle?.setAttribute("aria-expanded", "false");
      }
      if (document.body.classList.contains("rd-mobile-nav-open") &&
          !event.target.closest?.(".rd-header") && !event.target.closest?.(".rd-mobile-dock")) {
        document.body.classList.remove("rd-mobile-nav-open");
        document.querySelector(".rd-menu-toggle")?.setAttribute("aria-expanded", "false");
      }
    }, true);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && document.body.classList.contains("rd-mobile-nav-open")) {
        document.body.classList.remove("rd-mobile-nav-open");
        document.querySelector(".rd-menu-toggle")?.setAttribute("aria-expanded", "false");
      }
    });

    const pageTitle = document.querySelector(".rd-topbar-left strong");
    if (pageTitle) pageTitle.textContent = document.querySelector(".rd-page-hero h1")?.textContent?.replace(/\s+/g, " ").trim() || pageTitle.textContent;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
