// Page shell: tabs, topic pages, the front page, search, and saved commands.

import { tabs } from "./tabs.js";
import { cards as baseCards, tables as baseTables } from "./lessons.js";
import { ezaCards, ezaTables } from "./eza.js";
import { exampleCards, exampleTables } from "./examples.js";
import { helpCards, helpTables } from "./help.js";
import { builders, builderWords } from "./builders.js";
import { h, icon, rich, plain, terminalWindow, meaning, glossary, toast } from "./ui.js";

const cards = { ...baseCards, ...ezaCards, ...exampleCards, ...helpCards };
const tables = { ...baseTables, ...ezaTables, ...exampleTables, ...helpTables };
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
let topic = null; // the open topic, or null on the front page and in Look it up
let query = "";
let savedOnly = false;

const topicHome = new Map(tabs.flatMap((t) => t.topics.map((s) => [s.id, t])));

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
    button.setAttribute("aria-label", `${on ? "Remove from Saved" : "Save"}: ${cards[button.dataset.save].title.replaceAll("`", "")}`);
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
    h("div", { class: "task-head" }, h("h3", null, rich(cards[id].title)), saveButton(id)),
    cardBody(cards[id]),
  );

// Warnings keep their example folded so they stay short.
function watch(id) {
  const { title, description, command, sample } = cards[id];
  return h(
    "aside",
    { class: "watch" },
    h("div", { class: "task-head" }, icon("warn"), h("h3", null, rich(title)), saveButton(id)),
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

const more = (ids, label) =>
  h(
    "div",
    { class: "more" },
    label && h("h3", null, label),
    h(
      "div",
      { class: "more-list" },
      ids.map((id) =>
        h(
          "details",
          null,
          h("summary", null, h("span", null, rich(cards[id].title)), icon("down")),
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

// ---- a topic: what it means, examples, builder, and what goes wrong --------

function explainer(b) {
  if (typeof b === "string") return h("p", null, rich(b));
  if (b.do) return task(b.do);
  if (b.table) return tableBlock(tables[b.table], b.title);
  if (b.tree) return treeBlock(b.tree, b.title);
}

// Optional files to follow along with. Folded, because most readers will use their own.
const setup = (id) =>
  h(
    "details",
    { class: "setup" },
    h("summary", null, h("span", null, "Want your screen to match? Make the practice files first"), icon("down")),
    h("div", { class: "more-body" }, task(id)),
  );

const PARTS = [
  ["means", "What it means", (t) => t.means && t.means.map(explainer)],
  [
    "examples",
    "Examples",
    (t) =>
      (t.examples || t.more) && [
        t.setup && setup(t.setup),
        t.examples?.map(task),
        t.more && more(t.more, t.examples && "More examples"),
      ],
  ],
  ["build", "Build your own", (t) => t.build && t.build.map((name) => builders[name]())],
  ["wrong", "When it goes wrong", (t) => t.wrong && t.wrong.map(watch)],
];

// Every card a topic shows, for search and Saved.
const topicCards = (t) =>
  [
    ...(t.means ?? []).map((b) => b.do),
    t.setup,
    ...(t.examples ?? []),
    ...(t.more ?? []),
    ...(t.wrong ?? []),
  ].filter(Boolean);
const topicTables = (t) => (t.means ?? []).map((b) => b.table).filter(Boolean);

function topicPage(t) {
  const parts = PARTS.map(([key, label, make]) => [key, label, make(t)]).filter(([, , body]) => body);
  const alone = parts.length === 1;
  return h(
    "article",
    { class: "content topic" },
    h("header", { class: "intro" }, h("h1", null, rich(t.title)), h("p", null, rich(t.why))),
    !alone &&
      h(
        "div",
        { class: "jump", role: "group", "aria-label": "On this page" },
        parts.map(([key, label]) =>
          h("button", { type: "button", class: "btn btn-tonal", onclick: () => goTo($(`part-${key}`)) }, label),
        ),
      ),
    parts.map(([key, label, body]) =>
      h("section", { class: "part", id: `part-${key}` }, h("h2", { class: alone && "sr" }, label), body),
    ),
  );
}

// ---- scrolling -----------------------------------------------------------

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const goTo = (el) => el?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });

// The topic list stays open beside the page, and folds above it on a small screen.
const wide = matchMedia("(min-width: 961px)");
const foldTopics = () => {
  const list = document.querySelector(".steps details");
  if (list) list.open = wide.matches;
};
wide.addEventListener("change", foldTopics);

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
  if (active) row.scrollTo({ behavior: "auto", left: active.offsetLeft - row.clientWidth / 2 + active.clientWidth / 2 });
}

const topicNav = () =>
  h(
    "nav",
    { class: "steps", "aria-label": `${tab.label} topics` },
    h(
      "details",
      { open: wide.matches },
      h("summary", null, `All ${tab.topics.length} topics in ${tab.label}`, icon("down")),
      h(
        "ul",
        null,
        tab.topics.map((t) =>
          h(
            "li",
            null,
            h("a", { href: `#${t.id}`, "aria-current": t === topic ? "page" : null }, h("span", null, rich(t.title))),
          ),
        ),
      ),
    ),
  );

// The front page: explain a command, pick a job, or match an error.
function frontPage() {
  const [explain, fix] = tab.topics;
  const jobs = tabs.filter((t) => t.topics.length && t !== tab);
  const section = (id, title, why, body) =>
    h("section", { class: "part", id }, h("h2", null, title), why && h("p", { class: "why" }, rich(why)), body);
  return [
    h("header", { class: "intro" }, h("h1", null, tab.title), h("p", null, tab.lead)),
    h(
      "div",
      { class: "content" },
      h(
        "div",
        { class: "jump", role: "group", "aria-label": "On this page" },
        [
          ["jobs", "Pick a job"],
          [explain.id, explain.title],
          [fix.id, fix.title],
        ].map(([id, label]) =>
          h("button", { type: "button", class: "btn btn-tonal", onclick: () => goTo($(id)) }, label),
        ),
      ),
      section(
        "jobs",
        "Pick a job",
        null,
        h(
          "div",
          { class: "jobs" },
          jobs.map((t) =>
            h(
              "div",
              { class: "job-group" },
              h("h3", null, icon(t.icon), h("a", { href: `#${t.id}` }, t.label)),
              h("p", { class: "quiet" }, t.lead),
              h(
                "ul",
                null,
                t.topics.map((x) =>
                  h(
                    "li",
                    null,
                    h("a", { href: `#${x.id}` }, rich(x.title)),
                    x.build && h("span", { class: "tag" }, "Builder"),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      section(explain.id, explain.title, explain.why, explain.build.map((name) => builders[name]())),
      section(fix.id, fix.title, fix.why, fix.means.map(explainer)),
    ),
  ];
}

function renderTab() {
  document.title = `${(topic?.title ?? tab.label).replaceAll("`", "")} · Ghostty & Zsh Field Guide`;
  $("main").className = topic ? "guided" : "single";
  if (topic)
    $("main").replaceChildren(
      topicNav(),
      topicPage(topic),
      ...(tab.sources
        ? [
            h(
              "p",
              { class: "sources" },
              "Checked against: ",
              tab.sources.flatMap(([name, url], i) => [
                i ? ", " : "",
                h("a", { href: url, target: "_blank", rel: "noopener" }, name),
              ]),
            ),
          ]
        : []),
    );
  else if (tab.id === "help") $("main").replaceChildren(...frontPage());
  else
    $("main").replaceChildren(
      h("header", { class: "intro" }, h("h1", null, tab.title), h("p", null, tab.lead)),
      lookup(),
    );
  renderTabs();
  syncSaved();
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

const SMALL = new Set("a an the i my me you do does did how what why when to in on of for is are can it this that and with from".split(" "));

function renderSearch() {
  const all = query.toLowerCase().split(/\s+/).filter(Boolean);
  // Let people type a question. Small words are dropped unless they are all there is.
  const named = all.map((w) => w.replace(/[?!.,]+$/, "") || w).filter((w) => !SMALL.has(w));
  const words = all.length > 1 && named.length ? named : all;
  const hit = (text) => words.every((w) => plain(text).includes(w));
  const seen = new Set();
  let count = 0;
  const groups = tabs.map((t) => {
    const found = [];
    const add = (id, text) => {
      const c = cards[id];
      if (seen.has(id) || (savedOnly && !saved.has(id)) || !hit(text(c))) return;
      seen.add(id);
      found.push(task(id));
    };
    const pages = savedOnly
      ? []
      : t.topics.filter((s) =>
          hit(
            [s.title, s.why, ...(s.means ?? []).filter((b) => typeof b === "string"), ...(s.build ?? []).map((b) => builderWords[b])].join(" "),
          ),
        );
    for (const s of pages)
      found.push(
        h(
          "a",
          { class: "result-step", href: `#${s.id}` },
          h("strong", null, rich(s.title)),
          h("span", null, s.build ? "Open, with a builder" : "Open"),
        ),
      );
    for (const s of t.topics) {
      for (const id of topicCards(s))
        add(id, (c) => `${c.title} ${c.tags} ${c.command} ${c.description} ${c.note ?? ""}`);
      if (savedOnly) continue;
      for (const name of topicTables(s)) {
        const rows = tables[name].rows.filter((r) => hit(`${r.tags} ${r.cells.join(" ")}`));
        if (rows.length) found.push(tableBlock(tables[name], null, rows));
      }
    }
    if (t.id === "index" && !savedOnly)
      found.push(...glossary.filter((e) => hit(`${e.label} ${e.means}`)).map(glossaryCard));
    count += found.length;
    return found.length ? h("section", { class: "part" }, h("h2", null, t.label), found) : null;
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

// ---- routing: #tab, #topic, or #ix-entry --------------------------------------

function route() {
  const hash = decodeURIComponent(location.hash.slice(1));
  const wasSearching = searching();
  const first = !$("main").childElementCount;
  const entry = hash.startsWith("ix-");
  const nextTab = entry
    ? tabs.find((t) => t.id === "index")
    : (tabs.find((t) => t.id === hash) ?? topicHome.get(hash) ?? tabs[0]);
  const paged = nextTab.id !== "help" && nextTab.topics.length;
  const nextTopic = paged ? (nextTab.topics.find((t) => t.id === hash) ?? nextTab.topics[0]) : null;
  const same = nextTab === tab && nextTopic === topic && !wasSearching && !first;
  clearSearch();
  tab = nextTab;
  topic = nextTopic;
  if (!same || entry) renderTab();
  foldTopics();
  // The front page and Look it up hold several places on one page. A topic is a page of its own.
  const target = !paged && hash !== tab.id ? $(hash) : null;
  for (const el of document.querySelectorAll(".entry.target")) el.classList.remove("target");
  if (!same && !first) $("main").focus({ preventScroll: true });
  if (!target || !$("main").contains(target)) return scrollTo({ top: 0, behavior: "auto" });
  if (entry) target.classList.add("target");
  same ? goTo(target) : target.scrollIntoView({ block: "start" });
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
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
route();
