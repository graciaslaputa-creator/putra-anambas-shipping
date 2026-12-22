(() => {
  "use strict";
  const dictionaries = window.translations;
  const defaultPageTitle = document.title;
  const languageSelect = document.getElementById("language-select");
  const navigation = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const languageControl = languageSelect.closest(".language-control");
  const desktopLanguageSlot = document.getElementById("header-actions");
  const mobileLanguageSlot = document.getElementById("mobile-language-slot");
  const desktopViewport = window.matchMedia("(min-width: 1024px)");
  function placeLanguageControl() {
    if (desktopViewport.matches) {
      desktopLanguageSlot.prepend(languageControl);
    } else {
      mobileLanguageSlot.append(languageControl);
    }
  }
  placeLanguageControl();
  desktopViewport.addEventListener("change", placeLanguageControl);

  const form = document.getElementById("inquiry-form");
  const status = document.getElementById("form-status");
  const preview = document.getElementById("email-preview");
  const photoDialog = document.getElementById("photo-dialog");
  const privacyDialog = document.getElementById("privacy-dialog");
  const currentPage = document.body.dataset.page || "home";
  let language = "en";
  let selectedPhoto = null;
  let draft = null;
  let statusKey = "";
  let menuOpen = false;
  form?.removeAttribute("inert");
  const translate = (key) =>
    dictionaries[language][key] || dictionaries.en[key] || key;
  const photos = {
    "jaya-defender": {
      src: "./assets/images/gallery/jaya-defender.webp",
      alt: "gallery_jaya_defender",
      caption: "gallery_jaya_defender",
    },
    "mermaid": {
      src: "./assets/images/gallery/mermaid.webp",
      alt: "gallery_mermaid",
      caption: "gallery_mermaid",
    },
    "polar-duchess": {
      src: "./assets/images/gallery/polar-duchess.webp",
      alt: "gallery_polar_duchess",
      caption: "gallery_polar_duchess",
    },
    "mma-privilege": {
      src: "./assets/images/gallery/mma-privilege.webp",
      alt: "gallery_mma_privilege",
      caption: "gallery_mma_privilege",
    },
    "vallianz-95": {
      src: "./assets/images/gallery/vallianz-95.webp",
      alt: "gallery_vallianz_95",
      caption: "gallery_vallianz_95",
    },
    "crest-imperial": {
      src: "./assets/images/gallery/crest-imperial.webp",
      alt: "gallery_crest_imperial",
      caption: "gallery_crest_imperial",
    },
    "mma-prestige": {
      src: "./assets/images/gallery/mma-prestige.webp",
      alt: "gallery_mma_prestige",
      caption: "gallery_mma_prestige",
    },
    "sumber-strong": {
      src: "./assets/images/gallery/sumber-strong.webp",
      alt: "gallery_sumber_strong",
      caption: "gallery_sumber_strong",
    },
    "fos-virgo": {
      src: "./assets/images/gallery/fos-virgo.webp",
      alt: "gallery_fos_virgo",
      caption: "gallery_fos_virgo",
    },
    "adinda-azula": {
      src: "./assets/images/gallery/adinda-azula.webp",
      alt: "gallery_adinda_azula",
      caption: "gallery_adinda_azula",
    },
    "caribbean-harmony": {
      src: "./assets/images/gallery/caribbean-harmony.webp",
      alt: "gallery_caribbean_harmony",
      caption: "gallery_caribbean_harmony",
    },
    "crest-argus-1": {
      src: "./assets/images/gallery/crest-argus-1.webp",
      alt: "gallery_crest_argus_1",
      caption: "gallery_crest_argus_1",
    },
    "crest-odyssey-2": {
      src: "./assets/images/gallery/crest-odyssey-2.webp",
      alt: "gallery_crest_odyssey_2",
      caption: "gallery_crest_odyssey_2",
    },
    "crystal-procyon": {
      src: "./assets/images/gallery/crystal-procyon.webp",
      alt: "gallery_crystal_procyon",
      caption: "gallery_crystal_procyon",
    },
    "logindo-stout": {
      src: "./assets/images/gallery/logindo-stout.webp",
      alt: "gallery_logindo_stout",
      caption: "gallery_logindo_stout",
    },
    "sea-vega": {
      src: "./assets/images/gallery/sea-vega.webp",
      alt: "gallery_sea_vega",
      caption: "gallery_sea_vega",
    },
    "timas-1201": {
      src: "./assets/images/gallery/timas-1201.webp",
      alt: "gallery_timas_1201",
      caption: "gallery_timas_1201",
    },
  };
  // Translations are fixed, authored strings. Only the explicit <br> token is supported.
  function translatedContent(element, value) {
    if (element.dataset.i18n === "hero_title") {
      element.replaceChildren();
      const services = value.split(" | ");
      services.forEach((service, index) => {
        const phrase = document.createElement("span");
        phrase.className = "hero-service";
        phrase.textContent =
          service + (index < services.length - 1 ? " |" : "");
        element.append(phrase);
        if (index < services.length - 1)
          element.append(document.createTextNode(" "));
      });
      return;
    }
    const lines = value.split("<br>");
    element.replaceChildren();
    lines.forEach((line, index) => {
      if (index) element.appendChild(document.createElement("br"));
      element.appendChild(document.createTextNode(line));
    });
  }
  function updatePhoto() {
    if (!selectedPhoto) return;
    const photo = photos[selectedPhoto];
    const image = document.getElementById("lightbox-image");
    image.src = photo.src;
    image.alt = translate(photo.alt);
    document.getElementById("lightbox-caption").textContent =
      translate(photo.caption);
    document.getElementById("lightbox-description").textContent =
      translate(`${photo.caption}_description`);
  }
  function setMenu(open, returnFocus = false) {
    menuOpen = open;
    navigation.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      translate(open ? "menu_close" : "menu_open"),
    );
    menuToggle
      .querySelector("use")
      .setAttribute("href", open ? "#icon-close" : "#icon-menu");
    if (returnFocus) menuToggle.focus();
  }
  // Native scrolling preserves touch, wheel, and keyboard behavior.
  const header = document.getElementById("header");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  function syncHeaderOffset() {
    document.documentElement.style.setProperty(
      "--header-height",
      `${header.offsetHeight}px`,
    );
  }
  syncHeaderOffset();
  if ("ResizeObserver" in window)
    new ResizeObserver(syncHeaderOffset).observe(header);
  else window.addEventListener("resize", syncHeaderOffset, { passive: true });
  function navigateToSection(target, updateHistory = true) {
    setMenu(false);
    syncHeaderOffset();
    if (updateHistory && location.hash !== `#${target.id}`) {
      try {
        history.pushState(null, "", `#${target.id}`);
      } catch {}
    }
    const focusTarget = target.querySelector("h1,h2,h3") || target;
    if (!focusTarget.hasAttribute("tabindex")) {
      focusTarget.setAttribute("tabindex", "-1");
      focusTarget.addEventListener(
        "blur",
        () => focusTarget.removeAttribute("tabindex"),
        { once: true },
      );
    }
    focusTarget.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: reducedMotion.matches ? "instant" : "smooth",
      block: "start",
    });
  }
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const target = document.getElementById(link.getAttribute("href").slice(1));
    if (!target) return;
    event.preventDefault();
    navigateToSection(target);
  });
  function setLanguage(next, updateUrl = true) {
    language = Object.hasOwn(dictionaries, next) ? next : "en";
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    languageSelect.value = language;
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    document
      .querySelectorAll("[data-i18n]")
      .forEach((el) => translatedContent(el, translate(el.dataset.i18n)));
    for (const [attribute, dataKey] of [
      ["alt", "i18nAlt"],
      ["aria-label", "i18nAria"],
      ["placeholder", "i18nPlaceholder"],
    ]) {
      document
        .querySelectorAll(
          `[data-${dataKey.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}]`,
        )
        .forEach((el) =>
          el.setAttribute(attribute, translate(el.dataset[dataKey])),
        );
    }
    navigation.setAttribute(
      "aria-label",
      { en: "Main navigation", id: "Navigasi utama", zh: "主导航" }[language],
    );
    document
      .getElementById("gallery-filters")
      ?.setAttribute(
        "aria-label",
        { en: "Gallery filters", id: "Filter galeri", zh: "图库筛选" }[
          language
        ],
      );
    const pageTitle = `${translate(`nav_${currentPage}`)} | PT Putra Anambas Shipping`;
    document.title = language === "en" ? defaultPageTitle : pageTitle;
    document.querySelectorAll('a[href*=".html"]').forEach(link => {
      const url = new URL(link.getAttribute("href"), location.href);
      url.searchParams.set("lang", language);
      link.href = url.href;
    });
    setMenu(menuOpen);
    updatePhoto();
    if (draft) renderDraft();
    if (statusKey) status.textContent = translate(statusKey);
    form
      ?.querySelectorAll("input,textarea")
      .forEach((el) => el.setCustomValidity(""));
    try {
      localStorage.setItem("pas-language", language);
    } catch {
      /* Storage can be unavailable in private mode. */
    }
    if (updateUrl) {
      try {
        const url = new URL(location.href);
        url.searchParams.set("lang", language);
        history.replaceState(null, "", url);
      } catch {
        /* file:// remains usable without history changes. */
      }
    }
  }
  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem("pas-language");
  } catch {}
  const urlLanguage = new URLSearchParams(location.search).get("lang");
  setLanguage(urlLanguage || savedLanguage || "en", false);
  languageSelect.addEventListener("change", (event) =>
    setLanguage(event.target.value),
  );
  document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  });
  menuToggle.addEventListener("click", () => setMenu(!menuOpen));
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("click", (event) => {
    if (menuOpen && !event.target.closest("header")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) setMenu(false, true);
  });
  matchMedia("(min-width:1024px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
  document.getElementById("copyright-year").textContent =
    new Date().getFullYear();
  const sections = [...document.querySelectorAll("main section[id]")];
  let scrollFrame = 0;
  function updateActiveSection() {
    scrollFrame = 0;
    navigation.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === currentPage) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }
  function scheduleActiveSection() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActiveSection);
  }
  window.addEventListener("scroll", scheduleActiveSection, { passive: true });
  window.addEventListener("resize", scheduleActiveSection, { passive: true });
  window.addEventListener("load", scheduleActiveSection, { once: true });
  updateActiveSection();
  document.querySelectorAll("[data-service]").forEach((button) =>
    button.addEventListener("click", () => {
      if (!form) {
        location.href = `./contact.html?lang=${language}&service=${encodeURIComponent(button.dataset.service)}`;
        return;
      }
      document.getElementById("service").value = button.dataset.service;
      document.getElementById("service").dispatchEvent(new Event("input"));
      navigateToSection(document.getElementById("contact"));
      document.getElementById("name").focus({ preventScroll: true });
    }),
  );
  document.querySelectorAll("[data-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      document
        .querySelectorAll("[data-filter]")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      document.querySelectorAll("[data-category]").forEach((card) => {
        card.hidden =
          button.dataset.filter !== "all" &&
          card.dataset.category !== button.dataset.filter;
      });
    }),
  );
  function openDialog(dialog) {
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  for (const dialog of [photoDialog, privacyDialog]) {
    dialog
      .querySelector("[data-close-dialog]")
      .addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      if (
        event.target === dialog &&
        (event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom)
      )
        dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
    });
  }
  document.querySelectorAll("[data-photo]").forEach((button) =>
    button.addEventListener("click", () => {
      selectedPhoto = button.dataset.photo;
      updatePhoto();
      openDialog(photoDialog);
    }),
  );
  document
    .querySelectorAll("[data-open-privacy]")
    .forEach((button) =>
      button.addEventListener("click", () => openDialog(privacyDialog)),
    );
  const serviceLabel = (value) =>
    translate(value === "other" ? "other_service" : `service_${value}`);
  const locationLabel = (value) =>
    ({ batam: "Batam", matak: "Anambas / Matak", natuna: "Natuna" })[value] ||
    translate("other_location");
  function renderDraft() {
    const body = [
      `${translate("field_name")}: ${draft.name}`,
      `${translate("field_company")}: ${draft.company}`,
      `${translate("field_email")}: ${draft.email}`,
      `${translate("field_phone")}: ${draft.phone || "—"}`,
      `${translate("field_service")}: ${serviceLabel(draft.service)}`,
      `${translate("field_location")}: ${locationLabel(draft.location)}`,
      "",
      draft.message,
    ].join("\n");
    const subject = `${translate("email_subject")} — ${serviceLabel(draft.service)} — ${locationLabel(draft.location)}`;
    document.getElementById("email-draft").textContent = body;
    document.getElementById("open-email").href =
      `mailto:info@putra-anambas.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    preview.classList.remove("hidden");
  }
  form?.querySelectorAll("input,textarea,select").forEach((field) =>
    field.addEventListener("input", () => {
      if (field.setCustomValidity) field.setCustomValidity("");
      if (draft) {
        draft = null;
        preview.classList.add("hidden");
        statusKey = "";
        status.textContent = "";
      }
    }),
  );
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    for (const field of form.querySelectorAll(
      'input[required]:not([type="checkbox"]),textarea[required]',
    )) {
      if (!field.value.trim()) {
        field.setCustomValidity(translate("form_blank"));
        field.reportValidity();
        return;
      }
    }
    if (!form.reportValidity()) return;
    draft = Object.fromEntries(new FormData(form));
    for (const key of ["name", "company", "email", "phone", "message"])
      draft[key] = draft[key].trim();
    renderDraft();
    statusKey = "form_ready";
    status.textContent = translate(statusKey);
  });
  document.getElementById("copy-email")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(
        document.getElementById("email-draft").textContent,
      );
      statusKey = "copied";
    } catch {
      statusKey = "copy_failed";
    }
    status.textContent = translate(statusKey);
  });
  if (form) {
    const requestedService = new URLSearchParams(location.search).get("service");
    if (["agency", "chandler", "bunker", "other"].includes(requestedService)) {
      document.getElementById("service").value = requestedService;
    }
  }
  const clientsTrack = document.getElementById("clients-track");
  const clientsPause = document.getElementById("clients-pause");
  clientsPause?.addEventListener("click", () => {
    const paused = clientsPause.getAttribute("aria-pressed") !== "true";
    clientsPause.setAttribute("aria-pressed", String(paused));
    clientsTrack.classList.toggle("is-paused", paused);
    clientsPause.dataset.i18n = paused ? "clients_resume" : "clients_pause";
    clientsPause.textContent = translate(clientsPause.dataset.i18n);
  });
})();
