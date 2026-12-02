import { siteConfig, areaIcons, socialIcons } from "./config.js";
import { initializeNavigation } from "./navigation.js";
import { initializeInteractions } from "./interactions.js";

const arrowSvg = '<svg class="button-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const renderMetadata = () => {
  if (siteConfig.professional.pageTitle) {
    document.title = siteConfig.professional.pageTitle;
  }
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && siteConfig.professional.metaDescription) {
    metaDescription.setAttribute("content", siteConfig.professional.metaDescription);
  }
};

const renderCopy = () => {
  document.querySelectorAll("[data-copy]").forEach((element) => {
    const value = element.dataset.copy.split(".").reduce((source, key) => source?.[key], siteConfig);
    if (typeof value !== "string") return;
    if (element.matches("h1")) element.innerHTML = value;
    else element.textContent = value;
  });

  document.querySelectorAll("[data-image]").forEach((image) => {
    const imageConfig = siteConfig.images[image.dataset.image];
    if (!imageConfig) return;
    image.src = imageConfig.src;
    image.alt = imageConfig.alt;
  });

  document.querySelectorAll('[data-contact="email"]').forEach((link) => {
    link.href = `mailto:${siteConfig.professional.email}`;
  });
  document.querySelectorAll('[data-contact="phone"]').forEach((link) => {
    link.href = `tel:${siteConfig.professional.phone.replace(/[^\d+]/g, "")}`;
  });
  document.querySelectorAll("[data-directions], [data-contact='address']").forEach((link) => {
    link.href = siteConfig.professional.mapLink;
  });

  const copyright = document.querySelector('[data-copy="footer.copyright"]');
  if (copyright) {
    copyright.textContent = siteConfig.footer.copyright.replace("{year}", new Date().getFullYear());
  }
};

const renderNavigation = () => {
  const nav = document.querySelector("[data-navigation-links]");
  siteConfig.navigation.forEach(({ label, href }) => {
    const navItem = document.createElement("li");
    const navLink = document.createElement("a");
    navLink.href = href;
    navLink.textContent = label;
    navItem.append(navLink);
    nav.append(navItem);
  });
};

const renderSocialLinks = () => {
  const container = document.querySelector("[data-footer-social]");
  if (!container || !Array.isArray(siteConfig.social)) return;

  siteConfig.social.forEach(({ label, href, icon, ariaLabel }) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.setAttribute("aria-label", `${ariaLabel || label} (abre em nova aba)`);

    const iconWrap = document.createElement("span");
    iconWrap.className = "social-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.innerHTML = socialIcons[icon] || "";

    const text = document.createElement("span");
    text.textContent = label;

    link.append(iconWrap, text);
    item.append(link);
    container.append(item);
  });
};

const renderHeroPillars = () => {
  const container = document.querySelector("[data-hero-pillars]");
  if (!container || !Array.isArray(siteConfig.hero.pillars)) return;

  siteConfig.hero.pillars.forEach((pillar) => {
    const item = document.createElement("li");
    item.className = "hero-pillar";

    const icon = document.createElement("span");
    icon.className = "hero-pillar-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = areaIcons[pillar.icon] || areaIcons.scales;

    const textWrap = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = pillar.title;
    const description = document.createElement("p");
    description.textContent = pillar.description;

    textWrap.append(title, description);
    item.append(icon, textWrap);
    container.append(item);
  });
};

const createAreaCard = (area, index) => {
  const card = document.createElement("article");
  card.className = `area-card${area.highlightLabel ? " is-highlight" : ""}`;
  card.setAttribute("aria-label", area.title);

  const header = document.createElement("div");
  header.className = "area-card-header";

  const icon = document.createElement("span");
  icon.className = "area-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = areaIcons[area.icon] || areaIcons.scales;
  header.append(icon);

  if (area.highlightLabel) {
    const tag = document.createElement("span");
    tag.className = "area-tag";
    tag.textContent = area.highlightLabel;
    header.append(tag);
  }

  const title = document.createElement("h3");
  title.textContent = area.title;

  const description = document.createElement("p");
  description.textContent = area.description;

  card.append(header, title, description);

  if (Array.isArray(area.topics) && area.topics.length > 0) {
    const topicList = document.createElement("ul");
    topicList.className = "area-topics";
    topicList.setAttribute("aria-label", `Temas de ${area.title}`);
    area.topics.forEach((topic) => {
      const topicItem = document.createElement("li");
      topicItem.textContent = topic;
      topicList.append(topicItem);
    });
    card.append(topicList);
  }

  const footer = document.createElement("div");
  footer.className = "area-card-footer";

  const indexLabel = document.createElement("span");
  indexLabel.className = "area-card-index";
  indexLabel.setAttribute("aria-hidden", "true");
  indexLabel.textContent = String(index + 1).padStart(2, "0");

  footer.append(indexLabel);
  card.append(footer);

  return card;
};

const renderAreas = () => {
  const grid = document.querySelector("[data-area-grid]");
  const toolbar = document.querySelector("[data-areas-toolbar]");
  const filtersContainer = document.querySelector("[data-area-filters]");
  const countLabel = document.querySelector("[data-area-count]");
  const prevButton = document.querySelector("[data-slider-prev]");
  const nextButton = document.querySelector("[data-slider-next]");
  const dotsContainer = document.querySelector("[data-slider-dots]");
  const sliderControls = document.querySelector("[data-slider-controls]");
  const items = siteConfig.areas.items || [];
  const filters = siteConfig.areas.filters || [];
  let activeFilter = filters[0]?.id || "todas";
  let activeSlide = 0;
  let scrollTimer;

  const getCards = () => [...grid.children];

  const syncSliderState = () => {
    const cards = getCards();
    if (!sliderControls || !dotsContainer || !prevButton || !nextButton) return;
    sliderControls.hidden = cards.length <= 1;

    dotsContainer.querySelectorAll("button").forEach((dot, idx) => {
      const isCurrent = idx === activeSlide;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-current", isCurrent ? "true" : "false");
    });

    prevButton.disabled = activeSlide <= 0;
    nextButton.disabled = activeSlide >= cards.length - 1;
  };

  const goToSlide = (index) => {
    const cards = getCards();
    if (cards.length === 0) return;
    activeSlide = Math.max(0, Math.min(index, cards.length - 1));
    const targetCard = cards[activeSlide];
    if (targetCard) {
      grid.scrollTo({ left: targetCard.offsetLeft - grid.offsetLeft, behavior: "smooth" });
    }
    syncSliderState();
  };

  const buildDots = () => {
    if (!dotsContainer) return;
    const cards = getCards();
    dotsContainer.replaceChildren();
    cards.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slider-dot";
      dot.setAttribute("aria-label", `Ir para área ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer.append(dot);
    });
    syncSliderState();
  };

  const updateGrid = () => {
    const filtered = activeFilter === "todas"
      ? items
      : items.filter((item) => item.category === activeFilter);

    grid.replaceChildren(...filtered.map((area, idx) => createAreaCard(area, idx)));
    activeSlide = 0;
    grid.scrollLeft = 0;
    buildDots();

    if (countLabel) {
      const total = filtered.length;
      countLabel.textContent = total === 1 ? "1 área exibida" : `${total} áreas exibidas`;
    }
  };

  if (prevButton && nextButton) {
    prevButton.addEventListener("click", () => goToSlide(activeSlide - 1));
    nextButton.addEventListener("click", () => goToSlide(activeSlide + 1));
  }

  grid.addEventListener("scroll", () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      const cards = getCards();
      if (cards.length === 0) return;
      const scrollCenter = grid.scrollLeft + grid.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      cards.forEach((card, idx) => {
        const cardCenter = (card.offsetLeft - grid.offsetLeft) + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - scrollCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
      });
      activeSlide = closest;
      syncSliderState();
    }, 60);
  }, { passive: true });

  if (filters.length > 1 && filtersContainer && toolbar) {
    toolbar.hidden = false;
    filters.forEach((filter) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-button";
      button.textContent = filter.label;
      button.setAttribute("aria-pressed", String(filter.id === activeFilter));
      button.addEventListener("click", () => {
        activeFilter = filter.id;
        filtersContainer.querySelectorAll("button").forEach((btn, idx) => {
          btn.setAttribute("aria-pressed", String(filters[idx].id === activeFilter));
        });
        updateGrid();
      });
      filtersContainer.append(button);
    });
  }

  updateGrid();
};

const renderTimeline = () => {
  const timeline = document.querySelector("[data-timeline]");
  siteConfig.process.steps.forEach((step) => {
    const item = document.createElement("li");
    item.className = "timeline-step";

    const header = document.createElement("div");
    header.className = "timeline-step-header";

    const number = document.createElement("span");
    number.className = "timeline-number";
    number.textContent = step.number;

    const connector = document.createElement("span");
    connector.className = "timeline-connector";
    connector.setAttribute("aria-hidden", "true");

    header.append(number, connector);

    const title = document.createElement("h3");
    title.textContent = step.title;

    const description = document.createElement("p");
    description.textContent = step.description;

    item.append(header, title, description);
    timeline.append(item);
  });
};

const initializePrivacyDialog = () => {
  const dialog = document.querySelector("#privacy-policy");
  const openTrigger = document.querySelector("[data-privacy-open]");
  if (!dialog || !openTrigger) return;

  openTrigger.addEventListener("click", (event) => {
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector("[data-privacy-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
};

const initializeCtas = () => {
  const mobileQuery = window.matchMedia("(max-width: 820px)");
  const updateCtaLabels = () => {
    document.querySelectorAll("[data-cta]").forEach((element) => {
      const labelText = element.classList.contains("header-cta") && mobileQuery.matches
        ? siteConfig.labels.compactCta
        : siteConfig.labels.cta;

      const labelSpan = document.createElement("span");
      labelSpan.textContent = labelText;

      element.replaceChildren(labelSpan);
      element.insertAdjacentHTML("beforeend", arrowSvg);
      element.href = siteConfig.professional.meetingLink;
    });
  };
  updateCtaLabels();
  mobileQuery.addEventListener("change", updateCtaLabels);
};

renderMetadata();
renderCopy();
renderNavigation();
renderSocialLinks();
renderHeroPillars();
renderAreas();
renderTimeline();
initializeCtas();
initializeNavigation();
initializeInteractions();
initializePrivacyDialog();
