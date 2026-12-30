// Small building blocks shared by app.js and builders.js.

import { glossary as baseGlossary } from "./glossary.js";
import { ezaGlossary } from "./eza.js";
import { exampleGlossary } from "./examples.js";
import { terminalOutput } from "./terminal.js";

// h("div", { class: "x", onclick: fn }, child, "text") -> element
export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
    else if (key === "value" || key === "checked") el[key] = value;
    else el.setAttribute(key, value === true ? "" : value);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

const ICONS = {
  terminal: "M4 6l6 6-6 6M12 19h8",
  tune: "M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5",
  tree: "M5 4v13a2 2 0 0 0 2 2h4M5 9h6M14 6.500h6v5h-6zM14 16.500h6v5h-6z",
  branch:
    "M7 8v8M7 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM7 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 8c0 5-5 4-9 7.5",
  cloud: "M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10a4 4 0 0 1 0 8zM12 21v-8M9 16l3-3 3 3",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  link: "M10 14a4 4 0 0 0 5.700 0l3.500-3.500a4 4 0 0 0-5.700-5.700L12 6.300M14 10a4 4 0 0 0-5.700 0l-3.500 3.500a4 4 0 0 0 5.700 5.700L12 17.700",
  asterisk: "M12 4v16M5 8l14 8M19 8L5 16",
  book: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11",
  star: "M12 3.500l2.6 5.4 5.9.8-4.3 4.1 1.05 5.900L12 16.900l-5.25 2.8 1.05-5.900L3.5 9.700l5.9-.8z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.900l1.4 1.400M17.7 17.700l1.4 1.400M4.9 19.100l1.4-1.400M17.7 6.300l1.4-1.4",
  moon: "M20 14.500A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.500z",
  copy: "M9 9h10v11H9zM5 15V4h10",
  check: "M5 12.500l4.5 4.500L19 7.5",
  help: "M9 9a3 3 0 1 1 4.200 2.750c-.8.4-1.200.9-1.200 1.750v.5M12 17.300v.2M12 21.500a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19z",
  close: "M6 6l12 12M18 6L6 18",
  down: "M6 9.500l6 6 6-6",
  warn: "M12 4L2.5 20h19zM12 10v4.500M12 17.300v.2",
};

export function icon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", `icon icon-${name}`);
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", ICONS[name]);
  svg.append(path);
  return svg;
}

// Inline markup used by the content files: **bold**, `code`, {{Key}}, [text](#place), and newlines.
const MARKUP = /(\*\*[^*]+\*\*|`[^`]+`|\{\{[^}]+\}\}|\[[^\]]+\]\(#[^)]+\))/g;

export function rich(text) {
  return text.split(MARKUP).flatMap((part) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
      return h("strong", null, rich(part.slice(2, -2)));
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return h("code", null, part.slice(1, -1));
    if (part.startsWith("{{")) return h("kbd", null, part.slice(2, -2));
    const link = part.match(/^\[([^\]]+)\]\((#[^)]+)\)$/);
    if (link) return h("a", { href: link[2] }, rich(link[1]));
    return part.split("\n").flatMap((line, i) => (i ? [h("br"), line] : [line]));
  });
}

export const plain = (text) => text.replace(/\*\*|`|\{\{|\}\}/g, "").toLowerCase();

// ---- toast and copy ------------------------------------------------------

let toastTimer;
export function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1900);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = h("textarea", { style: "position:fixed;opacity:0" });
    area.value = text;
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    area.remove();
    return ok;
  }
}

export function copyButton(getText, label = "Copy") {
  const name = h("span", null, label);
  const button = h(
    "button",
    {
      type: "button",
      class: "btn btn-copy",
      onclick: async () => {
        if (!(await copyText(getText()))) return toast("Copy failed. Select the text and copy it yourself");
        button.classList.add("copied");
        name.textContent = "Copied";
        toast("Copied. Paste it in Ghostty");
        setTimeout(() => {
          button.classList.remove("copied");
          name.textContent = label;
        }, 1400);
      },
    },
    icon("copy"),
    name,
  );
  return button;
}

// ---- glossary: every known word in a command opens a short explanation ---

function glossaryId(label) {
  if (label.endsWith(" -")) return `${label.slice(0, -2).toLowerCase()}-dash`;
  return label
    .replace(/~/g, "-home")
    .replace(/\.\./g, "-up")
    .replace(/[A-Z]/g, (c) => `${c.toLowerCase()}u`)
    .replace(/[^a-z0-9]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const glossary = [...baseGlossary, ...ezaGlossary, ...exampleGlossary].map(([label, kind, means, when]) => ({
  id: glossaryId(label),
  label,
  kind,
  means,
  when,
}));
const byLabel = new Map(glossary.map((entry) => [entry.label, entry]));
export const glossaryMeaning = (label) => byLabel.get(label)?.means;

function findFlags(command, word) {
  const exact = byLabel.get(`${command} ${word}`);
  if (exact) return [exact];
  if (!/^-[A-Za-z]{2,}$/.test(word)) return [];
  const each = [...word.slice(1)].map((letter) => byLabel.get(`${command} -${letter}`));
  return each.every(Boolean) ? each : [];
}

function tokens(text) {
  const parts = text.match(/(\s+|'[^']*'|"(?:\\"|[^"])*"|[^\s]+)/g) ?? [text];
  const out = [];
  let command = "";
  let expectCommand = true;
  for (const part of parts) {
    if (/^\s+$/.test(part) || /^['"#]/.test(part)) {
      out.push({ text: part });
      if (part.includes("\n") || part.startsWith("#")) {
        command = "";
        expectCommand = true;
      }
      continue;
    }
    const tail = part.match(/[;&|]+$/)?.[0] ?? "";
    const word = tail ? part.slice(0, -tail.length) : part;
    let entries = [];
    if (expectCommand) {
      const entry = byLabel.get(word);
      if (entry) entries = [entry];
      command = entry ? word : "";
      expectCommand = word === "sudo";
    } else if (command) entries = findFlags(command, word);
    out.push({ text: word, entries });
    if (tail) {
      out.push({ text: tail });
      command = "";
      expectCommand = true;
    }
  }
  return out;
}

function explain(entries) {
  const sheet = document.getElementById("sheet");
  sheet.replaceChildren(
    h("div", { class: "sheet-handle" }),
    ...entries.map((e) =>
      h(
        "div",
        { class: "sheet-entry" },
        h("h2", null, h("code", null, e.label)),
        h("p", null, e.means),
        h("p", { class: "quiet" }, e.when),
      ),
    ),
    h(
      "div",
      { class: "sheet-actions" },
      h("a", { class: "btn btn-text", href: `#ix-${entries[0].id}`, onclick: () => sheet.close() }, "See all commands"),
      h("button", { type: "button", class: "btn btn-filled", onclick: () => sheet.close() }, "Got it"),
    ),
  );
  sheet.showModal();
}

// One Ghostty window: the command after its prompt, then what it prints.
// `file` marks lines that belong in a file, so they get the file's name and no prompt.
export function terminalWindow(text, sample, file) {
  const code = tokens(text).map((t) =>
    t.entries?.length
      ? h(
          "button",
          { type: "button", class: "word", title: `What is ${t.text}?`, onclick: () => explain(t.entries) },
          t.text,
        )
      : t.text,
  );
  const output = sample?.output.trim();
  return h(
    "div",
    { class: "window" },
    text.trim() &&
      h(
        "div",
        { class: "window-command" },
        !file && h("span", { class: "prompt", "aria-hidden": "true" }, "%"),
        h("div", { class: "window-text" }, file && h("p", { class: "window-file" }, `Goes in ${file}`), h("pre", null, code)),
        copyButton(() => text),
      ),
    output && terminalOutput(text, sample.output),
    sample && !output && !file && h("p", { class: "window-silent" }, "Prints nothing. That is normal."),
  );
}

export const meaning = (sample, open = false) =>
  sample &&
  h(
    "details",
    { class: "explain", open },
    h("summary", null, "Read the output", icon("down")),
    h("p", null, rich(sample.read)),
  );
