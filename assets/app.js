// Page shell: tabs, sections, search, and saved commands.

import { tabs } from "./tabs.js";
import { cards as baseCards, tables as baseTables } from "./lessons.js";
import { ezaCards, ezaTables } from "./eza.js";
import { exampleCards, exampleTables } from "./examples.js";
import { builders, builderWords } from "./builders.js";
import { h, icon, rich, plain, terminalWindow, meaning, glossary, toast } from "./ui.js";

const cards = { ...baseCards, ...ezaCards, ...exampleCards };
const tables = { ...baseTables, ...ezaTables, ...exampleTables };
const $ = (id) => document.getElementById(id);

// ---- saved in this browser ----------------------------------------------

const KEYS = {
  theme: "ghostty_zsh_guide_theme_v1",
  saved: "ghostty_zsh_guide_favs_v1",
};

function readSet(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? "[]");
    return new Set(Array.isArray(list) ? list.filter((x) => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}
function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
const writeSet = (key, set) => store(key, JSON.stringify([...set]));

// Two duplicate cards were merged. Keep a star someone already gave them.
const MERGED = { "cd-prev": "trick-cd-dash", "ls-detail": "ls-here" };
const saved = new Set([...readSet(KEYS.saved)].map((id) => MERGED[id] ?? id).filter((id) => cards[id]));

// ---- state ---------------------------------------------------------------

let tab = tabs[0];
let query = "";
let savedOnly = false;

const stepHome = new Map(tabs.flatMap((t) => t.steps.map((s) => [s.id, t])));

// ---- pieces --------------------------------------------------------------

function saveButton(id) {
  const button = h(
    "button",
    {
      type: "button",
      class: "icon-btn",
      "data-save": id,
      onclick: () => {
        const on = !saved.has(id);
        on ? saved.add(id) : saved.delete(id);
        writeSet(KEYS.saved, saved);
        toast(on ? "Saved" : "Removed from Saved");
        syncSaved();
        if (savedOnly && !on) renderSearch();
      },
    },
    icon("star"),
  );
  return button;
}

function syncSaved() {
  for (const button of document.querySelectorAll("[data-save]")) {
    const on = saved.has(button.dataset.save);
    button.setAttribute("aria-pressed", String(on));
    button.setAttribute("aria-label", `${on ? "Remove from Saved" : "Save"}: ${cards[button.dataset.save].title}`);
  }
  $("saved-count").textContent = saved.size;
  $("saved").setAttribute("aria-pressed", String(savedOnly));
}

// What each piece of a longer command does, in the order you read it.
const partsList = (parts) =>
  h(
    "div",
    { class: "parts" },
    h("h4", null, "How it fits together"),
    h(
      "dl",
      null,
      parts.map(([piece, does]) => h("div", null, h("dt", null, h("code", null, piece)), h("dd", null, rich(does)))),
    ),
  );

function cardBody(card) {
  return [
    h("p", null, rich(card.description)),
    terminalWindow(card.command, card.sample, card.file),
    card.parts && partsList(card.parts),
    card.note && h("p", { class: "quiet" }, rich(card.note)),
    meaning(card.sample),
  ];
}

const task = (id) =>
  h(
    "article",
    { class: "task" },
    h("div", { class: "task-head" }, h("h3", null, cards[id].title), saveButton(id)),
    cardBody(cards[id]),
  );

// Warnings keep their example folded so they stay short.
function watch(id) {
  const { title, description, command, sample } = cards[id];
  return h(
    "aside",
    { class: "watch" },
    h("div", { class: "task-head" }, icon("warn"), h("h3", null, title), saveButton(id)),
    h("p", null, rich(description)),
    command.trim() && terminalWindow(command),
    sample &&
      h(
        "details",
        { class: "explain" },
        h("summary", null, "See an example", icon("down")),
        sample.output.trim() && terminalWindow("", sample),
        h("p", null, rich(sample.read)),
      ),
  );
}

const more = (ids, label = "More, when you need it") =>
  h(
    "div",
    { class: "more" },
    h("h3", null, label),
    h(
      "div",
      { class: "more-list" },
      ids.map((id) =>
        h(
          "details",
          null,
          h("summary", null, h("span", null, cards[id].title), icon("down")),
          h("div", { class: "more-body" }, cardBody(cards[id]), h("div", { class: "row end" }, saveButton(id))),
        ),
      ),
    ),
  );

function tableBlock(table, title, rows = table.rows) {
  return h(
    "div",
    { class: "table" },
    title && h("h3", null, title),
    h(
      "table",
      null,
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          table.headers.map((t) => h("th", { scope: "col" }, t)),
        ),
      ),
      h(
        "tbody",
        null,
        rows.map((r) =>
          h(
            "tr",
            null,
            r.cells.map((c, i) => h("td", { "data-label": table.headers[i] }, h("span", null, rich(c)))),
          ),
        ),
      ),
    ),
  );
}

const TONES = { exists: "Already there", make: "You make this", clone: "Clone makes this" };
const treeBlock = (rows, title) =>
  h(
    "figure",
    { class: "tree" },
    h("figcaption", null, title),
    h(
      "ul",
      null,
      rows.map((r) =>
        h(
          "li",
          { style: `--depth:${r.depth}` },
          h("code", null, r.name),
          h("span", { class: `tone tone-${r.tone}` }, TONES[r.tone]),
          h("span", { class: "quiet" }, rich(r.note)),
        ),
      ),
    ),
  );

function block(b) {
  if (b.do) return task(b.do);
  if (b.watch) return watch(b.watch);
  if (b.note) return h("p", { class: "note" }, rich(b.note));
  if (b.subhead) return h("h3", { class: "subhead" }, b.subhead);
  if (b.table) return tableBlock(tables[b.table], b.title);
  if (b.builder) return builders[b.builder]();
  if (b.tree) return treeBlock(b.tree, b.title);
  if (b.more) return more(b.more, b.label);
}

// ---- scrolling -----------------------------------------------------------

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const goTo = (el) => el?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });

// The section list stays open beside the page, and folds above it on a small screen.
const wide = matchMedia("(min-width: 961px)");
const foldSections = () => {
  const list = document.querySelector(".steps details");
  if (list) list.open = wide.matches;
};
wide.addEventListener("change", foldSections);

// ---- views ---------------------------------------------------------------

function renderTabs() {
  $("tabs").replaceChildren(
    ...tabs.map((t) =>
      h(
        "a",
        { class: "tab", href: `#${t.id}`, "aria-current": t === tab && !searching() ? "page" : null },
        icon(t.icon),
        h("span", null, t.label),
      ),
    ),
  );
  const row = $("tabs");
  const active = row.querySelector("[aria-current]");
  if (active) row.scrollTo({ left: active.offsetLeft - row.clientWidth / 2 + active.clientWidth / 2 });
}

function renderTab() {
  document.title = `${tab.label} · Ghostty & Zsh Field Guide`;
  const intro = h("header", { class: "intro" }, h("h1", null, rich(tab.title)), h("p", null, rich(tab.lead)));
  if (tab.id === "index") {
    $("main").className = "single";
    $("main").replaceChildren(intro, lookup());
  } else {
    $("main").className = "guided";
    $("main").replaceChildren(
      intro,
      h(
        "nav",
        { class: "steps", "aria-label": `Sections in ${tab.label}` },
        h(
          "details",
          { open: wide.matches },
          h("summary", null, `${tab.steps.length} sections in ${tab.label}`, icon("down")),
          h(
            "ul",
            null,
            tab.steps.map((s) =>
              h("li", null, h("a", { href: `#${s.id}`, "data-step": s.id }, h("span", null, rich(s.title)))),
            ),
          ),
        ),
      ),
      h(
        "div",
        { class: "content" },
        tab.steps.map((s) =>
          h(
            "section",
            { class: "step", id: s.id, "aria-labelledby": `${s.id}-title` },
            h("h2", { id: `${s.id}-title` }, rich(s.title)),
            h("p", { class: "why" }, rich(s.why)),
            s.blocks.map(block),
          ),
        ),
        tab.sources &&
          h(
            "p",
            { class: "sources" },
            "Checked against: ",
            tab.sources.flatMap(([name, url], i) => [
              i ? ", " : "",
              h("a", { href: url, target: "_blank", rel: "noopener" }, name),
            ]),
          ),
      ),
    );
  }
  renderTabs();
  syncSaved();
  spy();
}

function glossaryCard(e) {
  return h(
    "article",
    { class: "entry", id: `ix-${e.id}` },
    h("h3", null, h("code", null, e.label)),
    h("p", null, e.means),
    h("p", { class: "quiet" }, e.when),
  );
}

function lookup() {
  const commands = glossary.filter((e) => e.kind === "command").sort((a, b) => a.label.localeCompare(b.label));
  const list = h("div", { class: "lookup" });
  const draw = (text) => {
    const words = text.toLowerCase();
    const groups = commands
      .map((c) => ({ c, flags: glossary.filter((e) => e.kind === "flag" && e.label.split(" ")[0] === c.label) }))
      .map(({ c, flags }) => {
        const hit = (e) => `${e.label} ${e.means} ${e.when}`.toLowerCase().includes(words);
        const some = flags.filter(hit);
        return { c, flags: words && some.length ? some : flags, show: !words || hit(c) || some.length };
      })
      .filter((g) => g.show);
    list.replaceChildren(
      ...(groups.length
        ? groups.map((g) =>
            h(
              "section",
              { class: "group" },
              glossaryCard(g.c),
              g.flags.length ? h("div", { class: "flags" }, g.flags.map(glossaryCard)) : null,
            ),
          )
        : [h("p", null, "Nothing here matches that. Try a shorter word.")]),
    );
  };
  draw("");
  return h(
    "div",
    { class: "content" },
    h(
      "label",
      { class: "field" },
      h("span", null, "Find a command or a flag"),
      h("input", {
        type: "search",
        placeholder: "cat, eza -T, grep -n",
        spellcheck: "false",
        autocomplete: "off",
        autocapitalize: "off",
        oninput: (e) => draw(e.target.value.trim()),
      }),
    ),
    list,
  );
}

const searching = () => query.length > 0 || savedOnly;

function renderSearch() {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (text) => words.every((w) => plain(text).includes(w));
  const seen = new Set();
  let count = 0;
  const groups = tabs.map((t) => {
    const found = [];
    for (const s of t.steps) {
      if (!savedOnly && hit(`${s.title} ${s.why} ${s.blocks.map((b) => builderWords[b.builder] ?? "").join(" ")}`))
        found.push(
          h(
            "a",
            { class: "result-step", href: `#${s.id}` },
            h("strong", null, rich(s.title)),
            h("span", null, "Go to this section"),
          ),
        );
      for (const b of s.blocks) {
        for (const id of [b.do, b.watch, ...(b.more ?? [])]) {
          if (!id || seen.has(id)) continue;
          const c = cards[id];
          if (
            (savedOnly && !saved.has(id)) ||
            !hit(`${c.title} ${c.tags} ${c.command} ${c.description} ${c.note ?? ""}`)
          )
            continue;
          seen.add(id);
          found.push(task(id));
        }
        if (b.table && !savedOnly) {
          const rows = tables[b.table].rows.filter((r) => hit(`${r.tags} ${r.cells.join(" ")}`));
          if (rows.length) found.push(tableBlock(tables[b.table], null, rows));
        }
      }
    }
    if (t.id === "index" && !savedOnly)
      found.push(...glossary.filter((e) => hit(`${e.label} ${e.means}`)).map(glossaryCard));
    count += found.length;
    return found.length ? h("section", { class: "step" }, h("h2", null, t.label), found) : null;
  });
  document.title = "Search · Ghostty & Zsh Field Guide";
  $("main").className = "single";
  $("main").replaceChildren(
    h(
      "div",
      { class: "content" },
      h(
        "div",
        { class: "search-head" },
        h("h1", null, savedOnly ? "Saved commands" : `Results for “${query}”`),
        h("button", { type: "button", class: "btn btn-tonal", onclick: leaveSearch }, "Back to the guide"),
      ),
      count
        ? groups.filter(Boolean)
        : h(
            "p",
            null,
            savedOnly && !saved.size
              ? "Nothing saved yet. Tap the star on any command to keep it here."
              : "Nothing matches that. Try a shorter word, such as copy, tree, or undo.",
          ),
    ),
  );
  renderTabs();
  syncSaved();
}

function clearSearch() {
  query = "";
  savedOnly = false;
  $("search").value = "";
}
function leaveSearch() {
  clearSearch();
  renderTab();
  scrollTo(0, 0);
}
function refresh() {
  if (searching()) {
    renderSearch();
    scrollTo(0, 0);
  } else renderTab();
}

// ---- routing: #tab, #section, or #ix-entry ------------------------------------

function route() {
  const hash = decodeURIComponent(location.hash.slice(1));
  const wasSearching = searching();
  const entry = hash.startsWith("ix-");
  const next = entry
    ? tabs.find((t) => t.id === "index")
    : (tabs.find((t) => t.id === hash) ?? stepHome.get(hash) ?? tabs[0]);
  const same = next === tab && !wasSearching && $("main").childElementCount;
  clearSearch();
  tab = next;
  if (!same || entry) renderTab();
  foldSections();
  const target = entry || stepHome.has(hash) ? $(hash) : null;
  for (const el of document.querySelectorAll(".entry.target")) el.classList.remove("target");
  if (!target) return scrollTo({ top: 0, behavior: "auto" });
  if (entry) target.classList.add("target");
  same ? goTo(target) : target.scrollIntoView({ block: "start" });
}

// Highlight the section you are reading.
function spy() {
  let current = tab.steps[0]?.id;
  for (const s of tab.steps) {
    const el = $(s.id);
    if (el && el.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  }
  for (const a of document.querySelectorAll("[data-step]")) {
    a.dataset.step === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  }
}

// ---- theme ---------------------------------------------------------------

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("theme").replaceChildren(icon(theme === "dark" ? "sun" : "moon"));
  $("theme").setAttribute("aria-label", theme === "dark" ? "Use the light theme" : "Use the dark theme");
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#080e1b" : "#faf9ff";
}

// ---- start ---------------------------------------------------------------

$("saved").prepend(icon("star"));
$("search-icon").append(icon("search"));
setTheme(document.documentElement.dataset.theme);

$("theme").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  store(KEYS.theme, theme);
});
$("saved").addEventListener("click", () => {
  savedOnly = !savedOnly;
  refresh();
});
$("search").addEventListener("input", (e) => {
  query = e.target.value.trim();
  refresh();
});
$("sheet").addEventListener("click", (e) => {
  if (e.target === $("sheet")) $("sheet").close();
});
document.addEventListener("keydown", (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    $("search").focus();
    $("search").select();
  } else if (e.key === "Escape" && e.target === $("search")) {
    $("search").blur();
    if (searching()) leaveSearch();
  }
});
// Clicking a link to the place you are already at should still take you there.
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (link && link.getAttribute("href") === location.hash) {
    e.preventDefault();
    route();
  }
});
addEventListener("hashchange", route);
addEventListener("scroll", spy, { passive: true });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
route();
