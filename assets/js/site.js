// Enhancements for the rendered README: search and filters, a sidebar with the
// table of contents, sortable tables and copy buttons. The README stays plain
// Markdown; everything here is added in the browser, and the page still works
// without it.
//
// There is no data file. Entries are read from the page itself: every leaf
// list item below the table of contents is an entry, its year comes from the
// "(Author, 2024)" prefix, and its topics come from keywords in its text.

import { addSteps, enhanceIntro } from "./intro.js";

const main = document.querySelector("main.markdown-body");
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------------------------------------------------------------- tables

function numberIn(text) {
  const match = text.match(/^\s*(\d[\d,]*(?:\.\d+)?)\s*([KkMm](?![a-z]))?/);
  if (!match) return null;
  const value = parseFloat(match[1].replace(/,/g, ""));
  return match[2] ? value * (/k/i.test(match[2]) ? 1e3 : 1e6) : value;
}

function makeTablesSortable(root) {
  for (const table of root.querySelectorAll("table")) {
    const body = table.tBodies[0];
    if (!table.tHead || !body || body.rows.length < 5) continue;
    [...body.rows].forEach((row, i) => (row.dataset.order = i));
    [...table.tHead.rows[0].cells].forEach((th, column) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sort";
      button.append(...th.childNodes);
      th.append(button);
      th.setAttribute("aria-sort", "none");
      button.addEventListener("click", () => sortTable(table, column, th));
    });
  }
}

function sortTable(table, column, th) {
  const direction = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
  for (const cell of th.parentElement.cells) cell.setAttribute("aria-sort", "none");
  th.setAttribute("aria-sort", direction);
  const body = table.tBodies[0];
  const rows = [...body.rows].map((row) => {
    const text = row.cells[column]?.textContent.trim() ?? "";
    return { row, text, number: numberIn(text), order: Number(row.dataset.order) };
  });
  // Sort by number when most cells start with one ("1985–1987", "2012");
  // cells without a number then go last in either direction.
  const numeric = rows.filter((r) => r.number !== null).length >= rows.length / 2;
  const sign = direction === "ascending" ? 1 : -1;
  rows.sort((a, b) => {
    if (numeric && (a.number === null) !== (b.number === null)) return a.number === null ? 1 : -1;
    const order = numeric && a.number !== null ? a.number - b.number : collator.compare(a.text, b.text);
    return order * sign || a.order - b.order;
  });
  body.append(...rows.map((r) => r.row));
}

// ------------------------------------------------------------------ home

// Sections whose lists are prose, not entries.
const NOT_ENTRIES = new Set(["toc", "introduction", "tldr", "contributions", "citation"]);

function sectionKey(heading) {
  return heading.querySelector("a[id]")?.id || heading.id;
}

// Text of a list item without its nested list.
function ownText(item) {
  const clone = item.cloneNode(true);
  for (const nested of clone.querySelectorAll("ul, ol")) nested.remove();
  return clone.textContent.replace(/\s+/g, " ").trim();
}

// "(Adedjouma et al., 2024)" and "(European Union, 2024)" both lead with the year.
function yearOf(item) {
  const lead = item.textContent.trim().match(/^\(([^)]*)\)/);
  const years = lead ? lead[1].match(/\b(?:19|20)\d{2}\b/g) : null;
  return years ? Number(years[years.length - 1]) : null;
}

// Split the page into sections and find every entry, in document order.
function index(root, contentsList) {
  const sections = [];
  const blocks = [];
  const entries = [];
  const groups = [];
  let h2 = null;
  let current = null;
  let previous = null;

  for (const element of root.children) {
    const tag = element.tagName;
    if (tag === "H2" || tag === "H3") {
      current = { heading: element, key: sectionKey(element), level: tag === "H2" ? 2 : 3, parent: tag === "H3" ? h2 : null, entries: [] };
      if (tag === "H2") h2 = current;
      sections.push(current);
      blocks.push({ element, kind: "heading", section: current });
    } else if (tag === "BLOCKQUOTE" && previous && /^H[23]$/.test(previous.tagName)) {
      blocks.push({ element, kind: "tagline", section: current });
    } else if (element === contentsList) {
      blocks.push({ element, kind: "contents" });
    } else if (tag === "UL" && current && !NOT_ENTRIES.has((current.parent || current).key)) {
      const found = [];
      for (const item of element.querySelectorAll("li")) {
        if (item.querySelector("li")) continue;
        const group = item.parentElement.closest("li");
        found.push({ element: item, group, section: current, year: yearOf(item) });
      }
      if (found.length) {
        entries.push(...found);
        current.entries.push(...found);
        if (current.parent) current.parent.entries.push(...found);
        for (const entry of found) {
          for (let group = entry.group; group; group = group.parentElement.closest("li")) {
            let known = groups.find((g) => g.element === group);
            if (!known) groups.push((known = { element: group, entries: [], text: ownText(group) }));
            known.entries.push(entry);
          }
        }
        blocks.push({ element, kind: "entries", entries: found });
      } else {
        blocks.push({ element, kind: "other" });
      }
    } else {
      blocks.push({ element, kind: tag === "H1" ? "title" : "other" });
    }
    previous = element;
  }
  return { sections, blocks, entries, groups };
}

// Topics are keyword matches on an entry's text, its parent item and its
// section heading. They are a way in, not a taxonomy, so they run wide.
const TOPICS = [
  { key: "automotive", label: "🚗 Automotive", re: /automotive|vehicle|self-driving|autonomous driving|\bdriving\b|\bcars?\b|\badas\b|autosar|26262|sotif|ul 4600|unece|pedestrian|traffic sign/i },
  { key: "aviation", label: "✈️ Aviation", re: /aviation|aircraft|airborne|airspace|\bflights?\b|\bfaa\b|\beasa\b|do-178|avionics|runway|aerospace|\bsae g-34\b|air traffic/i },
  { key: "space", label: "🚀 Space", re: /\bspace\b|\bnasa\b|\besa\b|\becss\b|\bjpl\b|satellite|\bmars\b|rocket/i },
  { key: "medical", label: "🏥 Medical", re: /medical|health|clinical|\bfda\b|patient|diagnos|62304|\bsamd\b|hospital|radiolog|\bdrug\b/i },
  { key: "rail", label: "🚆 Rail", re: /\brail\b|railway|\btrains?\b|\ben 5012|62279/i },
  { key: "energy", label: "⚡ Energy", re: /energy|power grid|\bgrid\b|nuclear|infrastructure|utilit(?:y|ies)/i },
  { key: "finance", label: "🏦 Finance", re: /financ|\bbank|trading|insurance|credit|fintech/i },
  { key: "defence", label: "🛡️ Defence", re: /defen[cs]e|military|weapon|warfare|\bdarpa\b|\bnato\b|\bdod\b/i },
  { key: "maritime", label: "⚓ Maritime", re: /maritime|\bships?\b|vessel|\bimo\b|\bmarine\b/i },
  { key: "security", label: "🔐 Security", re: /secur|adversarial|attack|red.?team|jailbreak|injection|owasp|\bcwe\b|vulnerab|robust/i },
  { key: "formal", label: "🧮 Formal methods", re: /formal|verif|\bproofs?\b|theorem|\bsmt\b|model checking|certif/i },
  { key: "testing", label: "🧪 Testing", re: /\btest|benchmark|evaluat|fuzz|simulat|coverage|validation/i },
  { key: "assurance", label: "📐 Assurance", re: /assurance|safety case|\bgsn\b|hazard|\bstpa\b|\bfmea\b|risk|assess/i },
  { key: "llm", label: "🤖 LLMs & agents", re: /\bllms?\b|language model|generative|\bagents?\b|\bgpt|prompt|\brag\b|chatbot|foundation model/i },
];

function readState() {
  const params = new URLSearchParams(location.search);
  const list = (name) => (params.get(name) || "").split(",").filter(Boolean);
  return {
    q: params.get("q") || "",
    topics: new Set(list("t").filter((key) => TOPICS.some((t) => t.key === key))),
    since: Number(params.get("since")) || null,
  };
}

function writeState(state) {
  // Keep the parameters that belong to other parts of the page, such as the
  // industry filter of the Introduction.
  const params = new URLSearchParams(location.search);
  for (const name of ["q", "t", "since"]) params.delete(name);
  if (state.q) params.set("q", state.q);
  if (state.topics.size) params.set("t", [...state.topics].join(","));
  if (state.since) params.set("since", state.since);
  const query = params.toString().replace(/%2C/g, ",");
  history.replaceState(null, "", (query ? `?${query}` : location.pathname) + location.hash);
}

function element(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (value === false || value == null) continue;
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children);
  return node;
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function setUpHome(root, contents, contentsList) {
  const model = index(root, contentsList);
  const known = new Map(model.blocks.filter((b) => b.kind !== "other").map((b) => [b.element, b]));
  const groupText = new Map(model.groups.map((g) => [g.element, g.text]));
  for (const entry of model.entries) {
    const context = [];
    for (let group = entry.group; group; group = group.parentElement.closest("li")) context.push(groupText.get(group));
    context.push(entry.section.heading.textContent);
    entry.text = `${entry.element.textContent} ${context.join(" ")}`.replace(/\s+/g, " ").toLowerCase();
    entry.topics = new Set(TOPICS.filter((t) => t.re.test(entry.text)).map((t) => t.key));
    entry.visible = true;
  }

  const state = readState();
  const finder = buildFinder(state, model.entries);
  const empty = element("p", { class: "finder-empty", hidden: true }, "No entries match. ", element("button", { type: "button", class: "link-button", onclick: () => reset() }, "Clear the filters"));
  contents.before(finder.root, empty);

  const sidebar = buildSidebar(root, contents, contentsList);
  // The stylesheet decides when the sidebar shows; the search box follows it.
  let inSidebar = null;
  const place = () => {
    const wide = Boolean(sidebar) && getComputedStyle(sidebar.aside).display !== "none";
    if (wide === inSidebar) return;
    inSidebar = wide;
    if (wide) sidebar.finderSlot.append(finder.root);
    else empty.before(finder.root);
    finder.root.classList.toggle("in-sidebar", wide);
  };
  addEventListener("resize", () => requestAnimationFrame(place));
  place();

  const total = model.entries.length;
  const sectionCount = model.sections.filter((s) => s.level === 2 && s.entries.length).length;

  function reset() {
    state.q = "";
    state.topics.clear();
    state.since = null;
    finder.sync(state);
    apply();
  }

  function matches(entry, terms) {
    if (!terms.every((term) => entry.text.includes(term))) return false;
    if (state.topics.size && ![...state.topics].some((key) => entry.topics.has(key))) return false;
    if (state.since && !(entry.year && entry.year >= state.since)) return false;
    return true;
  }

  function apply() {
    const terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const active = terms.length > 0 || state.topics.size > 0 || state.since !== null;
    let shown = 0;
    for (const entry of model.entries) {
      entry.visible = !active || matches(entry, terms);
      entry.element.classList.toggle("is-filtered-out", !entry.visible);
      if (entry.visible) shown++;
    }
    for (const group of model.groups) group.element.classList.toggle("is-filtered-out", !group.entries.some((e) => e.visible));
    for (const section of model.sections) section.visible = !active || section.entries.some((e) => e.visible);
    // Prose and the inline contents list hide while filtering; the title stays.
    for (const child of root.children) {
      if (child === finder.root || child === empty) continue;
      const block = known.get(child);
      let hide = active;
      if (block?.kind === "heading" || block?.kind === "tagline") hide = !block.section.visible;
      else if (block?.kind === "entries") hide = !block.entries.some((e) => e.visible);
      else if (block?.kind === "title") hide = false;
      child.classList.toggle("is-filtered-out", hide);
    }
    empty.hidden = !active || shown > 0;
    const summary = active
      ? `${shown} ${shown === 1 ? "match" : "matches"}`
      : `${total} resources in ${sectionCount} sections`;
    finder.count(summary, active);
    highlight(model.entries, terms);
    if (sidebar) sidebar.counts(model.sections, active);
    finder.topicCounts(model.entries, state);
    writeState(state);
  }

  finder.onChange((change) => {
    Object.assign(state, change);
    apply();
  });
  finder.onReset(reset);

  // 🎲 Pick something from whatever is on screen.
  let pickedTimer;
  finder.onSurprise(() => {
    const pool = model.entries.filter((e) => e.visible);
    if (!pool.length) return;
    const entry = pool[Math.floor(Math.random() * pool.length)];
    for (const old of root.querySelectorAll(".is-picked")) old.classList.remove("is-picked");
    entry.element.classList.remove("is-picked");
    void entry.element.offsetWidth;
    entry.element.classList.add("is-picked");
    entry.element.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    const where = entry.section.heading.textContent.trim();
    finder.note(`🎲 ${where}`);
    clearTimeout(pickedTimer);
    pickedTimer = setTimeout(() => {
      entry.element.classList.remove("is-picked");
      apply();
    }, 4000);
  });

  addEventListener("keydown", (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      finder.focus();
    }
  });

  apply();
}

function highlight(entries, terms) {
  for (const mark of main.querySelectorAll("mark.hit")) {
    const parent = mark.parentNode;
    mark.replaceWith(mark.textContent);
    parent.normalize();
  }
  const words = terms.filter((term) => term.length > 1);
  if (!words.length) return;
  const pattern = new RegExp(words.map(escapeRegExp).join("|"), "gi");
  for (const entry of entries) {
    if (!entry.visible) continue;
    const walker = document.createTreeWalker(entry.element, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const text = node.nodeValue;
      const found = [...text.matchAll(pattern)];
      if (!found.length) continue;
      const fragment = document.createDocumentFragment();
      let last = 0;
      for (const match of found) {
        fragment.append(text.slice(last, match.index), element("mark", { class: "hit" }, match[0]));
        last = match.index + match[0].length;
      }
      fragment.append(text.slice(last));
      node.replaceWith(fragment);
    }
  }
}

function buildFinder(state, entries) {
  let listener = () => {};
  let resetListener = () => {};
  let surpriseListener = () => {};
  const input = element("input", {
    type: "search",
    placeholder: "Search the list",
    "aria-label": "Search entries",
    autocomplete: "off",
    spellcheck: "false",
    value: state.q,
  });
  const icon = element("span", { class: "finder-icon", "aria-hidden": "true" });
  icon.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M10.68 11.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06l-3.04-3.04ZM11.5 7a4.5 4.5 0 1 0-9 0 4.5 4.5 0 0 0 9 0Z"/></svg>';
  const count = element("span", { class: "finder-count", role: "status", "aria-live": "polite" });
  const toggle = element("button", { type: "button", class: "finder-toggle", "aria-expanded": "false", "aria-controls": "finder-panel" }, "Filters");
  const dice = element("button", { type: "button", class: "finder-dice", title: "Show me something random from what's on screen", "aria-label": "Surprise me" }, "🎲");

  const topicButtons = TOPICS.map((topic) => {
    const n = element("span", { class: "n" });
    const button = element("button", { type: "button", class: "chip", "data-topic": topic.key, "aria-pressed": String(state.topics.has(topic.key)) }, topic.label, n);
    button.addEventListener("click", () => {
      const topics = new Set(state.topics);
      if (topics.has(topic.key)) topics.delete(topic.key);
      else topics.add(topic.key);
      button.setAttribute("aria-pressed", String(topics.has(topic.key)));
      listener({ topics });
    });
    return button;
  });
  const topicRow = element("div", { class: "finder-group" }, element("div", { class: "finder-label" }, "Topic"), element("div", { class: "chips", role: "group", "aria-label": "Topic" }, ...topicButtons));

  const years = entries.map((e) => e.year).filter(Boolean);
  const latest = years.length ? Math.max(...years) : null;
  const year = element("select", { "aria-label": "Year" }, element("option", { value: "" }, "Any year"));
  if (latest) {
    for (const y of new Set([latest, latest - 1, latest - 2, 2020])) {
      if (y <= latest) year.append(element("option", { value: String(y) }, `Since ${y}`));
    }
  }
  // A shared link may ask for a year the menu does not offer.
  if (state.since && !year.querySelector(`option[value="${state.since}"]`)) {
    year.append(element("option", { value: String(state.since) }, `Since ${state.since}`));
  }
  year.value = state.since ? String(state.since) : "";
  const yearRow = element("div", { class: "finder-group" }, element("div", { class: "finder-label" }, "Year"), element("div", { class: "chips" }, year));
  const clear = element("button", { type: "button", class: "link-button finder-clear", hidden: true }, "Clear all");
  const panel = element("div", { class: "finder-panel", id: "finder-panel" }, topicRow, yearRow, clear);
  const root = element(
    "section",
    { class: "finder", "aria-label": "Search and filter the list" },
    element("div", { class: "finder-row" }, element("label", { class: "finder-search" }, icon, input, element("kbd", { title: "Press / to search" }, "/")), dice, toggle),
    count,
    panel
  );

  // A shared link with filters opens the panel so they can be seen.
  if (state.topics.size || state.since) {
    root.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
  }

  let timer;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => listener({ q: input.value.trim() }), 80);
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      input.value = "";
      listener({ q: "" });
    }
  });
  toggle.addEventListener("click", () => {
    const open = !root.classList.contains("open");
    root.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  year.addEventListener("change", () => listener({ since: Number(year.value) || null }));
  clear.addEventListener("click", () => resetListener());
  dice.addEventListener("click", () => surpriseListener());

  let summary = "";
  return {
    root,
    focus() {
      input.focus();
      input.select();
      root.scrollIntoView({ block: "nearest" });
    },
    onChange(fn) {
      listener = fn;
    },
    onReset(fn) {
      resetListener = fn;
    },
    onSurprise(fn) {
      surpriseListener = fn;
    },
    count(text, active) {
      summary = text;
      count.textContent = text;
      clear.hidden = !active;
      const filters = state.topics.size + (state.since ? 1 : 0);
      toggle.textContent = filters ? `Filters (${filters})` : "Filters";
    },
    // A one-off message in place of the count, until the next change.
    note(text) {
      count.textContent = text;
      setTimeout(() => {
        if (count.textContent === text) count.textContent = summary;
      }, 4000);
    },
    sync(next) {
      input.value = next.q;
      for (const button of topicButtons) button.setAttribute("aria-pressed", String(next.topics.has(button.dataset.topic)));
      year.value = next.since ? String(next.since) : "";
    },
    // Each chip shows how many entries it would match with the text search and
    // year filter applied, so a chip is never a dead end.
    topicCounts(all, current) {
      const terms = current.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (const button of topicButtons) {
        const n = all.filter(
          (e) => e.topics.has(button.dataset.topic) && terms.every((t) => e.text.includes(t)) && (!current.since || (e.year && e.year >= current.since))
        ).length;
        button.querySelector(".n").textContent = String(n);
        button.disabled = n === 0 && button.getAttribute("aria-pressed") !== "true";
      }
    },
  };
}

function buildSidebar(root, contents, list) {
  if (!list || list.tagName !== "UL") return null;
  const toc = list.cloneNode(true);
  toc.removeAttribute("id");
  // A link's heading is the heading that holds its target: `## <a id="tools"></a>Tools`.
  const links = new Map();
  for (const link of toc.querySelectorAll("a[href^='#']")) {
    const target = document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1)));
    const heading = target?.closest("h2, h3, h4");
    if (!heading) continue;
    const label = element("span", { class: "label" }, ...link.childNodes);
    link.append(label, element("span", { class: "n" }));
    links.set(heading, link);
  }
  addSteps(root, links);
  const finderSlot = element("div", { class: "sidebar-finder" });
  const github = main.dataset.repo;
  const sidebar = element(
    "aside",
    { class: "sidebar", "aria-label": "Search and contents" },
    element("a", { class: "sidebar-title", href: "#" }, document.title),
    finderSlot,
    element("nav", { class: "toc", "aria-label": "Contents" }, toc),
    github
      ? element(
          "div",
          { class: "sidebar-links" },
          element("a", { href: `https://github.com/${github}` }, "★ GitHub"),
          element("a", { href: `https://github.com/${github}/blob/main/CONTRIBUTING` }, "Contribute")
        )
      : ""
  );
  root.parentElement.prepend(sidebar);
  root.parentElement.classList.add("has-sidebar");

  // Highlight the section being read.
  const headings = [...root.querySelectorAll("h2, h3, h4")].filter((h) => links.has(h));
  let ticking = false;
  const spy = () => {
    ticking = false;
    let current = null;
    for (const heading of headings) {
      if (heading.classList.contains("is-filtered-out")) continue;
      if (heading.getBoundingClientRect().top < 120) current = heading;
      else break;
    }
    const at = headings.indexOf(current);
    for (const [heading, link] of links) {
      if (heading === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
      // A step is done once the reader is past it.
      if (link.classList.contains("step")) link.toggleAttribute("data-done", at > -1 && headings.indexOf(heading) < at);
    }
    const active = current && links.get(current);
    if (active && getComputedStyle(sidebar).display !== "none") {
      const box = sidebar.getBoundingClientRect();
      const item = active.getBoundingClientRect();
      if (item.top < box.top + 40 || item.bottom > box.bottom - 40) active.scrollIntoView({ block: "nearest" });
    }
  };
  addEventListener("scroll", () => {
    if (!ticking) requestAnimationFrame(spy);
    ticking = true;
  }, { passive: true });
  spy();

  return {
    aside: sidebar,
    finderSlot,
    counts(sections, active) {
      for (const section of sections) {
        const link = links.get(section.heading);
        if (!link) continue;
        const shown = section.entries.filter((e) => e.visible).length;
        link.querySelector(".n").textContent = active && section.entries.length ? String(shown) : "";
        link.classList.toggle("empty", active && section.entries.length > 0 && shown === 0);
      }
    },
  };
}

// ------------------------------------------------------------- copy boxes

// Code blocks, such as the BibTeX at the end, get a Copy button.
function setUpCopyBoxes(root) {
  for (const code of root.querySelectorAll("pre > code")) {
    const pre = code.parentElement;
    const button = element("button", { type: "button", "aria-label": "Copy to clipboard" }, "Copy");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Select and copy";
      }
      setTimeout(() => (button.textContent = "Copy"), 1500);
    });
    const box = element("div", { class: "copybox" });
    pre.replaceWith(box);
    box.append(pre, button);
  }
}

// ------------------------------------------------------------------ start

if (main) {
  setUpCopyBoxes(main);
  makeTablesSortable(main);
  enhanceIntro(main);
  const toc = main.querySelector("a#toc");
  const contents = toc?.closest("h2");
  if (contents) setUpHome(main, contents, contents.nextElementSibling);
}
