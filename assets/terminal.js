// Draws command output the way Ghostty shows it.
// Text can carry real color codes (\x1b[...m), as the eza samples do.
// Plain samples get the colors that git, grep, brew, curl, man, and nano add themselves.

import { h } from "./ui.js";

const NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
const color = (code, text) => `\x1b[${code}m${text}\x1b[0m`;

// Turn color codes into spans. Classes are defined in site.css under "terminal".
function draw(text) {
  const out = [];
  let on = new Set();
  let fg = "";
  text.split(/(\x1b\[[\d;]*m)/).forEach((part, i) => {
    if (i % 2 === 0) {
      if (!part) return;
      const names = [fg, ...on].filter(Boolean);
      out.push(names.length ? h("span", { class: names.map((n) => `t-${n}`).join(" ") }, part) : part);
      return;
    }
    for (const code of part.slice(2, -1).split(";").map(Number)) {
      if (code === 0) ((on = new Set()), (fg = ""));
      else if (code === 1) on.add("bold");
      else if (code === 2) on.add("dim");
      else if (code === 4) on.add("under");
      else if (code === 7) on.add("inverse");
      else if (code >= 30 && code <= 37) fg = NAMES[code - 30];
      else if (code >= 90 && code <= 97) fg = `bright-${NAMES[code - 90]}`;
    }
  });
  return out;
}

function paintGit(command, output) {
  const isDiff = output.includes("diff --git");
  let section = "";
  return output.split("\n").map((line) => {
    if (/^Changes to be committed/.test(line)) section = 32;
    else if (/^(Changes not staged|Untracked files)/.test(line)) section = 31;
    if (line.startsWith("\t") && section) return `\t${color(section, line.slice(1))}`;
    if (isDiff) {
      if (/^(diff |index |--- |\+\+\+ )/.test(line)) return color(1, line);
      if (line.startsWith("@@")) return color(36, line);
      if (line.startsWith("+")) return color(32, line);
      if (line.startsWith("-")) return color(31, line);
    }
    if (line.startsWith("hint:")) return color(33, line);
    if (line.startsWith("?? ")) return color(31, "??") + line.slice(2);
    if (/^commit [0-9a-f]{40}/.test(line)) return color(33, line);
    if (/git log --oneline/.test(command)) line = line.replace(/^[0-9a-f]{7}(?= )/, (id) => color(33, id));
    if (/git branch$/.test(command)) line = line.replace(/^\* (.+)/, (_, name) => `* ${color(32, name)}`);
    return line.replace(
      /^( .+\| +\d+ )(\+*)(-*)$/,
      (_, start, plus, minus) => start + (plus && color(32, plus)) + (minus && color(31, minus)),
    );
  });
}

function paintGrep(command, output) {
  const last = command.split("|").pop().includes("grep") ? command.slice(command.lastIndexOf("grep")) : "";
  const parts = command.match(/.*\bgrep\b((?:\s+-{1,2}[^\s']+(?:'[^']*')?(?:\s+\d+)?)*)\s+(?:'([^']+)'|(\S+))/s);
  if (!parts || !(last || /'[^']*\|[^']*'/.test(command))) return null;
  const [, flags, quoted, bare] = parts;
  const has = (letter) => new RegExp(`(^|\\s)-[A-Za-z]*${letter}`).test(flags.replace(/--\S+/g, ""));
  if (has("v") || has("l") || has("c")) return null;
  const source = quoted ?? bare;
  let re;
  try {
    const body = has("E") ? source : source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    re = new RegExp(has("w") ? `\\b(?:${body})\\b` : body, has("i") ? "gi" : "g");
  } catch {
    return null;
  }
  return output.split("\n").map((line) => {
    const start = line.match(/^(?:[^\s:]*[/.][^\s:]*:)?(?:\d+:)?/)[0];
    return start + line.slice(start.length).replace(re, (hit) => (hit ? color("1;31", hit) : hit));
  });
}

function paint(command, output) {
  if (output.includes("\x1b")) return output;
  const lastLine = command.trim().split("\n").pop();
  if (/\bgit\b/.test(command)) return paintGit(lastLine, output).join("\n");
  if (/\bgrep\b/.test(lastLine)) return paintGrep(lastLine, output)?.join("\n") ?? output;
  if (/\bbrew\b/.test(command))
    return output.replace(/^==> (.*)$/gm, (_, rest) => `${color(34, "==>")} ${color(1, rest)}`);
  if (/\bcurl\b/.test(command))
    return /^HTTP\//.test(output) ? output.replace(/^([\w-]+):/gm, (_, name) => `${color(1, name)}:`) : output;
  if (/^man /.test(lastLine))
    return output.replace(/^([A-Z]+)$/gm, color(1, "$1")).replace(/^( +)(-\w)/gm, `$1${color(1, "$2")}`);
  if (/^nano /.test(lastLine))
    return output
      .replace(/^( +GNU nano.*)$/m, (line) => color(7, line.padEnd(60)))
      .replace(/\^[A-Z]/g, (key) => color(7, key));
  return output;
}

export function terminal(command, output) {
  return h(
    "div",
    { class: "terminal", role: "group", "aria-label": "Example output in Ghostty" },
    h("div", { class: "terminal-bar", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
    h("pre", { tabindex: "0" }, draw(paint(command, output))),
  );
}
