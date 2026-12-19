// Enhancements for the Introduction. Like the rest of the site scripts, this
// only adds behaviour in the browser: the README text is never rewritten and
// the page reads the same without JavaScript.
//
// - callouts for the TL;DR quotes and the closing quote
// - number badges and side figures for the numbered points
// - collapsible bullets (Data Drift, Graceful Degradation, ...)
// - an incident gallery, built from the incident table, with a detail panel
// - industry filters shared by the incident and use case tables
// - a lightbox for the images
// - a reading progress bar and a stepper for the sidebar
// - a fade-in for the points as they scroll into view

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (value === false || value == null) continue;
    if (key === "class") node.className = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children);
  return node;
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// The Introduction is everything between its heading and the next H2.
function region(root) {
  const start = root.querySelector("a#introduction")?.closest("h2");
  if (!start) return null;
  const items = [];
  let end = null;
  for (let node = start.nextElementSibling; node; node = node.nextElementSibling) {
    if (node.tagName === "H2") {
      end = node;
      break;
    }
    items.push(node);
  }
  return { start, end, items };
}

function tablesWith(root, header) {
  const found = [];
  for (const table of root.querySelectorAll("table")) {
    const head = table.tHead?.rows[0];
    if (!head || !table.tBodies[0]) continue;
    const headers = [...head.cells].map((cell) => cell.textContent.trim());
    const column = headers.findIndex((text) => header.test(text));
    if (column >= 0) found.push({ table, headers, column, rows: [...table.tBodies[0].rows] });
  }
  return found;
}

function writeParam(name, value) {
  const params = new URLSearchParams(location.search);
  if (value) params.set(name, value);
  else params.delete(name);
  const query = params.toString().replace(/%2C/g, ",");
  history.replaceState(null, "", (query ? `?${query}` : location.pathname) + location.hash);
}

// ------------------------------------------------------------- callouts

function setUpCallouts(intro) {
  for (const quote of intro.items) {
    if (quote.tagName !== "BLOCKQUOTE") continue;
    const paragraphs = [...quote.querySelectorAll(":scope > p")];
    if (/^\s*TL;DR\b/i.test(quote.textContent)) {
      quote.classList.add("callout");
      const first = paragraphs[0];
      const text = first?.firstChild;
      if (text?.nodeType === Node.TEXT_NODE) {
        const match = text.nodeValue.match(/^\s*TL;DR/i);
        if (match) {
          text.nodeValue = text.nodeValue.slice(match[0].length);
          first.prepend(el("span", { class: "callout-label" }, "TL;DR"));
        }
      }
    } else if (paragraphs.length > 1 && /^\s*[―—]/.test(paragraphs[paragraphs.length - 1].textContent)) {
      quote.classList.add("pullquote");
    }
  }
}

// --------------------------------------------------------------- points

// "1. Models can..." gets a number badge. The text stays as it was: the dot
// is hidden from the eye but not from screen readers or search.
function setUpPoints(intro) {
  for (const heading of intro.items) {
    if (heading.tagName !== "H4") continue;
    if (!heading.id) heading.id = slug(heading.textContent);
    const text = heading.firstChild;
    const match = text?.nodeType === Node.TEXT_NODE ? text.nodeValue.match(/^\s*(\d+)\./) : null;
    if (match) {
      text.nodeValue = text.nodeValue.slice(match[0].length);
      heading.prepend(el("span", { class: "point-badge" }, match[1], el("span", { class: "sr-only" }, ".")));
      heading.classList.add("point");
    } else {
      heading.classList.add("point-final");
    }
  }
  // A lone image just under a heading sits beside the text; any other lone
  // image is centred on a line of its own.
  for (const paragraph of intro.items) {
    if (paragraph.tagName !== "P" || paragraph.children.length !== 1 || paragraph.firstElementChild.tagName !== "IMG") continue;
    if (paragraph.textContent.trim()) continue;
    const beside = paragraph.previousElementSibling?.tagName === "H4";
    paragraph.classList.add(beside ? "point-figure" : "figure-wide");
  }
}

// ---------------------------------------------------------------- folds

// A list whose items all open with a bold lead-in ("**Data Drift:** ...")
// folds into a summary line per item.
function setUpFolds(intro) {
  const lists = [];
  for (const list of intro.items) {
    if (list.tagName !== "UL") continue;
    const items = [...list.children].filter((child) => child.tagName === "LI");
    const lead = (item) => {
      const block = item.firstElementChild?.tagName === "P" ? item.firstElementChild : item;
      const strong = block.firstElementChild;
      return strong?.tagName === "STRONG" && block.firstChild === strong ? strong : null;
    };
    if (items.length < 2 || !items.every(lead)) continue;
    for (const item of items) {
      const strong = lead(item);
      const summary = el("summary", {}, ...strong.childNodes);
      strong.remove();
      const details = el("details", { class: "fold" }, summary, ...item.childNodes);
      item.append(details);
    }
    list.classList.add("folds");
    const toggle = el("button", { type: "button", class: "link-button fold-toggle" }, "Expand all");
    const folds = [...list.querySelectorAll(":scope > li > details")];
    const sync = () => (toggle.textContent = folds.every((d) => d.open) ? "Collapse all" : "Expand all");
    toggle.addEventListener("click", () => {
      const open = !folds.every((d) => d.open);
      for (const d of folds) d.open = open;
      sync();
    });
    for (const d of folds) d.addEventListener("toggle", sync);
    list.before(el("div", { class: "fold-bar" }, toggle));
    lists.push(folds);
  }
  // Closed folds would print as bare summaries.
  let wasOpen = [];
  addEventListener("beforeprint", () => {
    wasOpen = lists.flat().filter((d) => d.open);
    for (const d of lists.flat()) d.open = true;
  });
  addEventListener("afterprint", () => {
    for (const d of lists.flat()) d.open = wasOpen.includes(d);
  });
}

// ------------------------------------------------------------ industries

const DOMAINS = [
  { key: "healthcare", label: "🏥 Healthcare", re: /health/i },
  { key: "aerospace", label: "✈️ Aerospace & aviation", re: /aerospace|aviation/i },
  { key: "space", label: "🚀 Space", re: /\bspace\b/i },
  { key: "defence", label: "🛡️ Defence", re: /defen[cs]e/i },
  { key: "energy", label: "⚡ Energy", re: /energy/i },
  { key: "finance", label: "🏦 Finance", re: /financ/i },
  { key: "transport", label: "🚗 Transportation", re: /transport|automotive/i },
  { key: "manufacturing", label: "🏭 Manufacturing", re: /manufactur/i },
  { key: "environment", label: "🌱 Environment", re: /environment/i },
  { key: "it", label: "💻 IT & telecom", re: /cyber|\bIT\b|telecom|cloud/i },
];

// One filter, shared by every table with an industry column: pick Healthcare
// above the incidents and the use cases follow.
function setUpDomainFilters(root) {
  const tables = tablesWith(root, /^Industry (Vertical|Domain)$/i);
  const selected = new Set((new URLSearchParams(location.search).get("d") || "").split(",").filter((key) => DOMAINS.some((d) => d.key === key)));
  const bars = [];

  for (const entry of tables) {
    for (const row of entry.rows) {
      const text = row.cells[entry.column]?.textContent ?? "";
      row.domains = new Set(DOMAINS.filter((d) => d.re.test(text)).map((d) => d.key));
    }
    const present = DOMAINS.filter((d) => entry.rows.some((row) => row.domains.has(d.key)));
    // Short tables, like the one with a single row per industry, have nothing to filter.
    if (entry.rows.length < 8 || present.length < 2) continue;
    const chips = present.map((domain) => {
      const count = entry.rows.filter((row) => row.domains.has(domain.key)).length;
      const chip = el("button", { type: "button", class: "chip", "aria-pressed": "false" }, domain.label, el("span", { class: "n" }, String(count)));
      chip.addEventListener("click", () => {
        if (selected.has(domain.key)) selected.delete(domain.key);
        else selected.add(domain.key);
        apply(true);
      });
      return { domain, chip };
    });
    const status = el("span", { class: "domain-status", role: "status", "aria-live": "polite" });
    const clear = el("button", { type: "button", class: "link-button", hidden: true }, "Show all");
    clear.addEventListener("click", () => {
      selected.clear();
      apply(true);
    });
    const bar = el("div", { class: "domain-bar", role: "group", "aria-label": "Filter by industry" }, el("span", { class: "domain-label" }, "Industry"), ...chips.map((c) => c.chip), status, clear);
    entry.table.before(bar);
    bars.push({ entry, chips, status, clear });
  }

  function apply(write) {
    for (const { entry, chips, status, clear } of bars) {
      let shown = 0;
      for (const row of entry.rows) {
        const hide = selected.size > 0 && ![...selected].some((key) => row.domains.has(key));
        row.classList.toggle("is-filtered-out", hide);
        if (!hide) shown++;
      }
      for (const { domain, chip } of chips) chip.setAttribute("aria-pressed", String(selected.has(domain.key)));
      status.textContent = selected.size ? `${shown} of ${entry.rows.length}` : "";
      clear.hidden = selected.size === 0;
    }
    if (write) writeParam("d", [...selected].join(","));
    root.dispatchEvent(new CustomEvent("domainschange"));
  }
  apply(false);
}

// ------------------------------------------------------------- incidents

// Pictures for the incidents that have one. The README keeps them in a strip
// above the table; the gallery reuses them.
const INCIDENT_IMAGES = {
  therac25: /therac/i,
  lufthansa2904: /lufthansa/i,
  mars_climate_orbiter: /mars climate/i,
  patriot_missile_failure: /patriot/i,
  knight_capital_loss: /knight/i,
  toyota_unintended_acceleration: /toyota/i,
  t_mobile_sidekick_data_loss: /t-mobile/i,
  ariane_501_explosion: /ariane/i,
  f22_hickam_2007: /f-22/i,
  heartbleed_xkcd: /heartbleed/i,
};

function media(incident) {
  return incident.image ? el("img", { src: incident.image, alt: "", loading: "lazy" }) : null;
}

// The incident table becomes a gallery of cards in date order. A card opens a
// panel with the details, and the panel steps through the incidents. The
// table stays in the page for those who prefer it, and for readers without
// JavaScript.
function setUpIncidents(root) {
  const [found] = tablesWith(root, /^Incident$/);
  if (!found) return;
  const { table, headers, rows } = found;
  const column = (re) => headers.findIndex((text) => re.test(text));
  const cols = { year: column(/^Year$/), description: column(/^Description$/), cause: column(/^Root Cause$/), vertical: column(/^Industry/), links: column(/^References$/) };
  const strip = [...root.querySelectorAll("p")].find((p) => p.querySelector('img[src*="therac25"]'));
  const pictures = strip ? [...strip.querySelectorAll("img")] : [];
  const text = (row, index) => (index >= 0 ? row.cells[index]?.textContent.trim() : "") || "";

  const incidents = rows
    .map((row, index) => {
      const name = row.cells[0].textContent.trim();
      const picture = pictures.find((img) => INCIDENT_IMAGES[(img.getAttribute("src") || "").split("/").pop().replace(/\.\w+$/, "")]?.test(name));
      const year = text(row, cols.year);
      return {
        row,
        index,
        name,
        year,
        sort: Number(year.match(/\d{4}/)?.[0]) || 0,
        vertical: text(row, cols.vertical),
        description: text(row, cols.description),
        cause: text(row, cols.cause),
        links: cols.links >= 0 ? [...row.cells[cols.links].querySelectorAll("a")] : [],
        image: picture?.getAttribute("src") || null,
      };
    })
    .sort((a, b) => a.sort - b.sort || a.index - b.index);

  const gallery = el("div", { class: "incident-gallery", role: "list", "aria-label": "Incidents, oldest first" });
  for (const incident of incidents) {
    const card = el(
      "button",
      { type: "button", class: "incident-card", role: "listitem", "aria-label": `${incident.name}, ${incident.year}` },
      el("div", { class: "incident-media" }, media(incident), el("span", { class: "incident-year" }, incident.year)),
      el("div", { class: "incident-body" }, el("strong", { class: "incident-name" }, incident.name), el("span", { class: "incident-vertical" }, incident.vertical), el("span", { class: "incident-summary" }, incident.description))
    );
    incident.card = card;
    card.addEventListener("click", () => open(incident));
    gallery.append(card);
  }

  const toggle = el("button", { type: "button", class: "link-button incident-view", "aria-pressed": "false" }, "View as table");
  table.before(el("div", { class: "incident-tools" }, toggle), gallery);
  table.classList.add("is-collapsed");
  if (strip) strip.hidden = true;
  toggle.addEventListener("click", () => {
    const asTable = table.classList.toggle("is-collapsed") === false;
    gallery.hidden = asTable;
    toggle.textContent = asTable ? "View as cards" : "View as table";
    toggle.setAttribute("aria-pressed", String(asTable));
  });

  // The industry filter works on the table rows; the cards follow.
  const follow = () => {
    for (const incident of incidents) incident.card.classList.toggle("is-filtered-out", incident.row.classList.contains("is-filtered-out"));
  };
  root.addEventListener("domainschange", follow);
  follow();

  // ---- the panel
  const dialog = el("dialog", { class: "incident-dialog", "aria-labelledby": "incident-dialog-title" });
  if (typeof dialog.showModal !== "function") return;
  const mediaBox = el("div", { class: "incident-dialog-media" });
  const kicker = el("p", { class: "incident-kicker" });
  const title = el("h3", { id: "incident-dialog-title" });
  const facts = el("dl", { class: "incident-facts" });
  const refs = el("p", { class: "incident-refs" });
  const count = el("span", { class: "incident-count" });
  const previous = el("button", { type: "button", class: "incident-step", "aria-label": "Previous incident" }, "←");
  const next = el("button", { type: "button", class: "incident-step", "aria-label": "Next incident" }, "→");
  const close = el("button", { type: "button", class: "incident-close", "aria-label": "Close" }, "✕");
  dialog.append(close, mediaBox, el("div", { class: "incident-dialog-body" }, kicker, title, facts, refs, el("div", { class: "incident-nav" }, previous, count, next)));
  document.body.append(dialog);

  let current = null;
  const shown = () => incidents.filter((i) => !i.row.classList.contains("is-filtered-out"));

  function show(incident) {
    current = incident;
    const picture = media(incident);
    mediaBox.replaceChildren(...(picture ? [picture] : []));
    dialog.classList.toggle("no-media", !picture);
    kicker.textContent = `${incident.year} · ${incident.vertical}`;
    title.textContent = incident.name;
    facts.replaceChildren(
      el("dt", {}, headers[cols.description]),
      el("dd", {}, incident.description),
      el("dt", {}, headers[cols.cause]),
      el("dd", {}, incident.cause)
    );
    refs.replaceChildren(el("strong", {}, `${headers[cols.links] || "References"}: `));
    incident.links.forEach((link, i) => {
      if (i) refs.append(", ");
      refs.append(el("a", { href: link.href, target: "_blank", rel: "noopener noreferrer" }, link.textContent));
    });
    const list = shown();
    count.textContent = `${list.indexOf(incident) + 1} / ${list.length}`;
    previous.disabled = next.disabled = list.length < 2;
  }

  function step(by) {
    const list = shown();
    if (list.length < 2) return;
    show(list[(list.indexOf(current) + by + list.length) % list.length]);
  }

  function open(incident) {
    show(incident);
    dialog.showModal();
  }

  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "ArrowRight") step(1);
  });
}

// -------------------------------------------------------------- lightbox

function setUpLightbox(root) {
  const dialog = el("dialog", { class: "lightbox", "aria-label": "Image viewer" });
  if (typeof dialog.showModal !== "function") return;
  const image = el("img");
  const caption = el("p", { class: "lightbox-caption" });
  dialog.append(el("button", { type: "button", class: "lightbox-close", "aria-label": "Close" }, "✕"), image, caption);
  dialog.addEventListener("click", () => dialog.close());
  document.body.append(dialog);

  for (const picture of root.querySelectorAll("img")) {
    if (!/(^|\/)assets\/images\//.test(picture.getAttribute("src") || "")) continue;
    if (picture.closest("a, button")) continue;
    const label = picture.getAttribute("alt") || "";
    const button = el("button", { type: "button", class: "zoom", "aria-label": label ? `Enlarge: ${label}` : "Enlarge image" });
    picture.replaceWith(button);
    button.append(picture);
    button.addEventListener("click", () => {
      image.src = picture.currentSrc || picture.src;
      image.alt = label;
      caption.textContent = label;
      caption.hidden = !label;
      dialog.showModal();
    });
  }
}

// -------------------------------------------------------------- progress

function setUpProgress(intro) {
  const fill = el("div", { class: "read-progress-fill" });
  const bar = el("div", { class: "read-progress", role: "progressbar", "aria-label": "Reading progress through the Introduction", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "0" }, fill);
  document.body.append(bar);
  const last = intro.items[intro.items.length - 1];
  let ticking = false;
  const update = () => {
    ticking = false;
    if (intro.start.classList.contains("is-filtered-out")) {
      bar.classList.remove("is-active");
      return;
    }
    const top = intro.start.getBoundingClientRect().top + scrollY;
    const bottom = (intro.end || last).getBoundingClientRect()[intro.end ? "top" : "bottom"] + scrollY;
    // Halfway down the screen counts as "reading here".
    const done = Math.min(1, Math.max(0, (scrollY + innerHeight / 2 - top) / (bottom - top)));
    fill.style.transform = `scaleX(${done})`;
    bar.setAttribute("aria-valuenow", String(Math.round(done * 100)));
    bar.classList.toggle("is-active", done > 0 && done < 1);
  };
  const schedule = () => {
    if (!ticking) requestAnimationFrame(update);
    ticking = true;
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  update();
}

// ---------------------------------------------------------------- reveal

function setUpReveal(intro) {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  const targets = [];
  let started = false;
  for (let node = intro.start.nextElementSibling; node && node.tagName !== "H2"; node = node.nextElementSibling) {
    if (node.tagName === "H4") started = true;
    if (started) targets.push(node);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  for (const target of targets) {
    target.classList.add("reveal");
    observer.observe(target);
  }
}

// --------------------------------------------------------------- stepper

// The numbered points join the sidebar contents as a stepper under their
// section: a dot per point that fills in as you read past it.
export function addSteps(root, links) {
  const points = [...root.querySelectorAll("h4.point")];
  if (!points.length) return;
  let section = points[0].previousElementSibling;
  while (section && section.tagName !== "H3") section = section.previousElementSibling;
  const parent = section && links.get(section)?.closest("li");
  if (!parent) return;
  const list = el("ol", { class: "steps" });
  for (const heading of points) {
    const match = heading.textContent.match(/^\s*(\d+)\.\s*([\s\S]*)$/);
    if (!match) continue;
    const label = match[2].trim();
    const link = el("a", { class: "step", href: `#${heading.id}`, title: label }, el("span", { class: "step-n" }, match[1]), el("span", { class: "label" }, label));
    list.append(el("li", {}, link));
    links.set(heading, link);
  }
  parent.append(list);
}

// ----------------------------------------------------------------- start

export function enhanceIntro(root) {
  const intro = region(root);
  if (!intro) return;
  const steps = [
    () => setUpCallouts(intro),
    () => setUpPoints(intro),
    () => setUpFolds(intro),
    () => setUpDomainFilters(root),
    () => setUpIncidents(root),
    () => setUpLightbox(root),
    () => setUpProgress(intro),
    () => setUpReveal(intro),
  ];
  // One step failing must not take the others, or the rest of the page, down.
  for (const step of steps) {
    try {
      step();
    } catch (error) {
      console.error(error);
    }
  }
}
