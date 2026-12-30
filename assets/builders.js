// Interactive builders. Each one keeps its choices in `state` and redraws only its output,
// so typing in a field never loses focus.

import * as cmd from "./commands.js";
import { buildEzaAliases, ezaAliases } from "./eza.js";
import { explainCommand } from "./explain.js";
import { h, icon, rich, copyButton, terminalWindow, meaning, toast, glossaryMeaning } from "./ui.js";

let groupCount = 0;

function panel(title, controls, { reset, resetLabel = "Reset" } = {}) {
  return h(
    "div",
    { class: "builder" },
    h(
      "div",
      { class: "builder-head" },
      h("h3", null, title),
      reset && h("button", { type: "button", class: "btn btn-text", onclick: reset }, resetLabel),
    ),
    controls,
  );
}

function field(label, value, onInput, extra = {}) {
  return h(
    "label",
    { class: "field" },
    h("span", null, label),
    h("input", {
      value,
      spellcheck: "false",
      autocomplete: "off",
      autocapitalize: "off",
      ...extra,
      oninput: (e) => onInput(e.target.value),
    }),
  );
}

// options: [{ value, label, sub }]. type "radio" picks one, "checkbox" picks many.
function choices(options, type, isOn, onPick, style = "chips") {
  const name = `group-${++groupCount}`;
  return h(
    "div",
    { class: style, role: type === "radio" ? "radiogroup" : "group" },
    options.map((o) =>
      h(
        "label",
        { class: "choice" },
        h("input", { type, name, checked: isOn(o.value), onchange: (e) => onPick(o.value, e.target.checked) }),
        h("span", { class: "tick" }, icon("check")),
        h(
          "span",
          null,
          h("span", { class: "choice-label" }, o.code && h("code", null, o.code), o.code && " ", o.label),
          o.sub && h("small", null, o.sub),
        ),
      ),
    ),
  );
}

const toggle = (set, value, on) => (on ? set.add(value) : set.delete(value));
const defaults = (list, key = "value") => new Set(list.filter((x) => x.defaultOn).map((x) => x[key]));

// Shared frame: `controls(state, update)` builds inputs once, `result(state)` gives { cmd, explain, sample }.
function live(title, initial, controls, result) {
  const root = h("div");
  const draw = () => {
    const state = initial();
    const output = h("div", { class: "result", "aria-live": "polite" });
    const conditional = [];
    const update = () => {
      for (const [el, test] of conditional) el.hidden = !test(state);
      const r = result(state);
      const wasOpen = output.querySelector("details")?.open;
      output.replaceChildren(
        ...[
          terminalWindow(r.cmd, r.sample, r.file),
          r.explain && h("p", null, r.explain),
          meaning(r.sample, wasOpen),
        ].filter(Boolean),
      );
    };
    const when = (el, test) => (conditional.push([el, test]), el);
    const set = (key) => (value) => ((state[key] = value), update());
    root.replaceChildren(panel(title, [controls(state, { set, when, update }), output], { reset: draw }));
    update();
  };
  draw();
  return root;
}

const goalCards = (goals, s, set) =>
  choices(
    goals.map((g) => ({ value: g.id, label: g.label, sub: g.hint })),
    "radio",
    (v) => v === s.goal,
    set("goal"),
    "cards",
  );

const grepBuilder = (start) =>
  live(
    "Build a search",
    () => ({ ...start, flags: new Set(start.flags) }),
    (s, { set, update }) => [
      h("p", null, "The sample searches this four-line file. Make it if you want your screen to match."),
      terminalWindow(
        start.path === "notes.txt"
          ? `printf '${cmd.practiceLines.join("\\n")}\\n' > notes.txt`
          : `mkdir -p practice\nprintf '${cmd.practiceLines.join("\\n")}\\n' > practice/notes.txt`,
      ),
      h(
        "div",
        { class: "fields" },
        field("Search for", s.pattern, set("pattern")),
        field("File or folder", s.path, set("path")),
      ),
      choices(
        cmd.grepFlags.map((f) => ({ value: f.value, code: f.value, label: f.label })),
        "checkbox",
        (v) => s.flags.has(v),
        (v, on) => (toggle(s.flags, v, on), update()),
      ),
    ],
    (s) => cmd.buildGrep(s.pattern, s.path, s.flags),
  );

const joinBuilder = (start) =>
  live(
    "Join two commands",
    () => ({ file: "out.txt", next: "ls", ...start }),
    (s, { set, when }) => [
      field("First command", s.first, set("first")),
      h("p", { class: "quiet" }, "What should happen to its output?"),
      goalCards(cmd.joinGoals, s, set),
      when(field("File name", s.file, set("file")), (x) => x.goal === "save" || x.goal === "append"),
      when(field("Word to look for", s.word, set("word")), (x) => x.goal === "search"),
      when(field("Second command", s.next, set("next")), (x) => x.goal === "then"),
    ],
    (s) => cmd.buildJoin(s.goal, s.first, s.file, s.word, s.next),
  );

const ezaBuilder = (title, kind) =>
  live(
    title,
    () => ({
      flags: new Set(cmd.ezaOptions[kind].filter((o) => o.on).map((o) => o.value)),
      folder: ".",
      level: "2",
      sort: "size",
    }),
    (s, { set, update }) => [
      kind === "sort" && choices(cmd.ezaSorts, "radio", (v) => v === s.sort, set("sort"), "segmented"),
      h(
        "div",
        { class: "fields" },
        field("Folder. A dot means the one you are in", s.folder, set("folder")),
        kind === "tree" && field("Levels deep", s.level, set("level"), { inputmode: "numeric" }),
      ),
      choices(
        cmd.ezaOptions[kind].map((o) => ({ value: o.value, code: o.value, label: o.label })),
        "checkbox",
        (v) => s.flags.has(v),
        (v, on) => (toggle(s.flags, v, on), update()),
      ),
    ],
    (s) => cmd.buildEzaList(kind, s.flags, s.folder, s.level, s.sort),
  );

const gitBuilder = (title, area) => {
  const goals = cmd.gitGoals[area];
  const needs = (x, key) => goals.find((g) => g.id === x.goal).fields.includes(key);
  return live(
    title,
    () => ({
      goal: goals[0].id,
      ...Object.fromEntries(Object.entries(cmd.gitFields).map(([key, [, start]]) => [key, start])),
    }),
    (s, { set, when }) => [
      goalCards(goals, s, set),
      Object.entries(cmd.gitFields)
        .filter(([key]) => goals.some((g) => g.fields.includes(key)))
        .map(([key, [label]]) => when(field(label, s[key], set(key)), (x) => needs(x, key))),
    ],
    (s) => cmd.buildGit(area, s.goal, s),
  );
};

const SAMPLES = [
  ["Search your notes", "grep -rn 'TODO' ~/notes | sort > todo.txt"],
  ["Install script", "curl -fsSL https://example.com/install.sh | sh"],
  ["Find large files", "find ~/Downloads -type f -size +100M"],
  ["Save in Git", 'git add . && git commit -m "Fix typo" && git push'],
];
function explainBuilder() {
  const out = h("div", { class: "result", "aria-live": "polite" });
  const box = h("textarea", {
    rows: "2",
    spellcheck: "false",
    autocomplete: "off",
    autocapitalize: "off",
    placeholder: "Paste a command here",
    oninput: () => draw(),
  });
  const draw = () => {
    box.style.height = "auto";
    if (box.scrollHeight) box.style.height = `${Math.min(box.scrollHeight + 4, 320)}px`;
    const { pieces, warnings } = explainCommand(box.value, glossaryMeaning);
    const unknown = pieces.filter(([, , known]) => !known).length;
    out.replaceChildren(
      ...warnings.map((w) => h("p", { class: "alert" }, icon("warn"), h("span", null, rich(w)))),
      pieces.length
        ? h(
            "div",
            { class: "parts" },
            h(
              "dl",
              null,
              pieces.map(([piece, does, known]) =>
                h("div", { class: known ? null : "unknown" }, h("dt", null, h("code", null, piece)), h("dd", null, rich(does))),
              ),
            ),
          )
        : h("p", { class: "quiet" }, "Each piece will show up here with what it does."),
      ...(unknown ? [h("p", { class: "quiet" }, "This guide does not cover every piece. Look those up before you run it.")] : []),
    );
  };
  const use = (text) => ((box.value = text), draw());
  box.value = SAMPLES[0][1];
  draw();
  return panel(
    "What does this command do?",
    [
      h("label", { class: "field" }, h("span", null, "Command"), box),
      h(
        "div",
        { class: "chips", role: "group", "aria-label": "Try one of these" },
        SAMPLES.map(([label, text]) => h("button", { type: "button", class: "choice", onclick: () => use(text) }, label)),
      ),
      out,
    ],
    { reset: () => (use(""), box.focus()), resetLabel: "Clear" },
  );
}

export const builders = {
  starter: () =>
    live(
      "Build one command",
      () => ({
        goal: "where",
        all: true,
        folder: "Downloads",
        file: "notes.txt",
        from: "notes.txt",
        to: "notes-copy.txt",
        open: "text",
      }),
      (s, { set, when }) => [
        choices(
          cmd.starterGoals.map((g) => ({ value: g.id, label: g.label, sub: g.hint })),
          "radio",
          (v) => v === s.goal,
          set("goal"),
          "cards",
        ),
        when(
          choices(
            [{ value: "all", label: "Include hidden files and readable sizes" }],
            "checkbox",
            () => s.all,
            (_, on) => set("all")(on),
          ),
          (x) => x.goal === "list",
        ),
        when(field("Folder name", s.folder, set("folder")), (x) => x.goal === "into" || x.goal === "make"),
        when(
          choices(
            [
              { value: "text", label: "TextEdit" },
              { value: "folder", label: "This folder in Finder" },
              { value: "app", label: "Launch Ghostty" },
            ],
            "radio",
            (v) => v === s.open,
            set("open"),
          ),
          (x) => x.goal === "handoff",
        ),
        when(
          field("File name", s.file, set("file")),
          (x) => ["read", "empty", "edit"].includes(x.goal) || (x.goal === "handoff" && x.open === "text"),
        ),
        when(h("div", { class: "fields" }, field("From", s.from, set("from")), field("To", s.to, set("to"))), (x) =>
          ["copy", "move"].includes(x.goal),
        ),
      ],
      (s) => cmd.buildStarter(s.goal, s.all, s.folder, s.file, s.from, s.to, s.open),
    ),

  process: () =>
    live(
      "What do you want to do?",
      () => ({ goal: "glance", program: "Ghostty", port: "3000", job: "1", pid: "", force: false }),
      (s, { set, when }) => [
        choices(
          cmd.processGoals.map((g) => ({ value: g.id, label: g.label, sub: g.hint })),
          "radio",
          (v) => v === s.goal,
          set("goal"),
          "cards",
        ),
        when(field("Program name", s.program, set("program")), (x) => x.goal === "find"),
        when(field("Port number", s.port, set("port"), { inputmode: "numeric" }), (x) => x.goal === "port"),
        when(field("Job number from jobs", s.job, set("job"), { inputmode: "numeric" }), (x) => x.goal === "job"),
        when(
          h(
            "div",
            { class: "stack" },
            field("PID you copied from ps or lsof", s.pid, set("pid"), {
              inputmode: "numeric",
              placeholder: "for example 4821",
            }),
            choices(
              [{ value: "f", label: "Force it (-9) if a normal kill did nothing" }],
              "checkbox",
              () => s.force,
              (_, on) => set("force")(on),
            ),
          ),
          (x) => x.goal === "pid",
        ),
      ],
      (s) => cmd.buildProcess(s.goal, s.program, s.port, s.job, s.pid, s.force),
    ),

  grepFile: () => grepBuilder({ pattern: "milk", path: "notes.txt", flags: new Set(["-n", "-i"]) }),
  grep: () => grepBuilder({ pattern: "milk|mom", path: "practice", flags: defaults(cmd.grepFlags) }),

  join: () => joinBuilder({ goal: "save", first: "ls -l", word: "notes" }),

  explain: explainBuilder,

  ezaList: () => ezaBuilder("Build a listing", "list"),
  ezaTree: () => ezaBuilder("Build a tree", "tree"),
  ezaSort: () => ezaBuilder("Build a sorted list", "sort"),

  curlGet: () =>
    live(
      "Build a curl command",
      () => ({ goal: "page", url: "https://example.com", file: "page.html" }),
      (s, { set, when }) => [
        goalCards(cmd.fetchGoals, s, set),
        h("div", { class: "fields" }, field("Address", s.url, set("url"), { inputmode: "url" })),
        when(field("Save it as", s.file, set("file")), (x) => x.goal === "save"),
      ],
      (s) => cmd.buildFetch(s.goal, s.url, s.file),
    ),

  gitSave: () => gitBuilder("Build a save", "save"),
  gitSync: () => gitBuilder("Send or receive", "sync"),
  gitBranch: () => gitBuilder("Work with a branch", "branch"),
  gitUndo: () => gitBuilder("Pick your mistake", "undo"),

  curl: () =>
    live(
      "Build a request",
      () => ({
        method: "POST",
        url: "https://httpbin.org/post",
        token: "",
        body: '{"status":"active","limit":10}',
        flags: defaults(cmd.curlFlags),
      }),
      (s, { set, update }) => [
        choices(
          cmd.curlMethods.map((m) => ({ value: m, label: m })),
          "radio",
          (v) => v === s.method,
          set("method"),
          "segmented",
        ),
        h(
          "div",
          { class: "fields" },
          field("Address", s.url, set("url"), { inputmode: "url" }),
          field("JSON body (POST, PUT, PATCH)", s.body, set("body")),
          field("Bearer token (optional)", s.token, set("token"), { placeholder: "$API_TOKEN" }),
        ),
        h(
          "p",
          { class: "quiet" },
          rich(
            "Use a variable such as `$API_TOKEN` for the token. A real token typed into a command is saved in your history.",
          ),
        ),
        choices(
          cmd.curlFlags.map((f) => ({ value: f.value, code: f.value === "pretty" ? null : f.value, label: f.label })),
          "checkbox",
          (v) => s.flags.has(v),
          (v, on) => (toggle(s.flags, v, on), update()),
        ),
      ],
      (s) => cmd.buildCurl(s.method, s.url, s.token, s.body, s.flags),
    ),

  alias: () =>
    live(
      "Make your own alias",
      () => ({ name: "cleanup", command: "brew update && brew upgrade && brew cleanup", mode: "line" }),
      (s, { set }) => [
        h(
          "div",
          { class: "fields" },
          field("Short name, no spaces", s.name, set("name")),
          field("What it runs", s.command, set("command")),
        ),
        choices(
          cmd.aliasModes.map((m) => ({ value: m.value, label: m.label })),
          "radio",
          (v) => v === s.mode,
          set("mode"),
        ),
      ],
      (s) => cmd.buildAlias(s.name, s.command, s.mode),
    ),

  eza: () =>
    live(
      "Pick your eza aliases",
      () => ({ picked: new Set(ezaAliases.filter((a) => a.on).map((a) => a.key)), mode: "save" }),
      (s, { set, update }) => [
        choices(
          ezaAliases.map((a) => ({ value: a.key, code: a.title, label: "", sub: a.sub })),
          "checkbox",
          (v) => s.picked.has(v),
          (v, on) => (toggle(s.picked, v, on), update()),
          "cards",
        ),
        choices(
          [
            { value: "save", label: "Paste once, saves to ~/.zshrc" },
            { value: "lines", label: "Just the lines" },
          ],
          "radio",
          (v) => v === s.mode,
          set("mode"),
          "segmented",
        ),
      ],
      (s) => ({
        cmd: buildEzaAliases(s.picked, s.mode),
        file: s.mode === "lines" ? "~/.zshrc" : null,
        explain:
          s.mode === "save"
            ? "Paste the whole block at the prompt and press Enter. Everything between the two EOF marks goes to the bottom of ~/.zshrc. It prints nothing. Paste it once: a second paste adds a second copy."
            : "Open ~/.zshrc, paste these at the bottom, and save.",
      }),
    ),

  git: () =>
    live(
      "Clone into the right folder",
      () => ({ drawer: "~/code", owner: "octocat", repo: "Hello-World" }),
      (s, { set }) =>
        h(
          "div",
          { class: "fields" },
          field("Folder for all projects", s.drawer, set("drawer")),
          field("Person or team", s.owner, set("owner")),
          field("Project name", s.repo, set("repo")),
        ),
      (s) => {
        const owner = cmd.safeName(s.owner, "octocat");
        const repo = cmd.safeName(s.repo, "Hello-World");
        const drawer = s.drawer.trim() || "~/code";
        const known = owner === "octocat" && repo === "Hello-World";
        const start = `Cloning into '${repo}'...\n/Users/ada/code/${owner}/${repo}`;
        return {
          cmd: [
            `mkdir -p ${drawer}/${owner}`,
            `cd ${drawer}/${owner}`,
            `git clone https://github.com/${owner}/${repo}.git`,
            `cd ${repo}`,
            "pwd",
            "git status",
          ].join("\n"),
          explain:
            "mkdir -p makes the folders above. git clone makes only the project folder inside them. pwd should end with the project name.",
          sample: {
            output: known
              ? `${start}\nOn branch master\nYour branch is up to date with 'origin/master'.\n\nnothing to commit, working tree clean`
              : start,
            read:
              `\`${repo}\` is the folder name, taken from the address. Lines that start with \`remote:\` are progress, not errors.\nThe \`/Users\` line is \`pwd\`. ada is the account in this example.\n` +
              (known
                ? "This project's branch is `master`. Newer projects usually say `main`.\n`working tree clean` means you have not changed anything."
                : "The sample stops before `git status`, because the branch name depends on the project.\n`repository not found` means that owner and name do not exist, or the project is private."),
          },
        };
      },
    ),

  fs: () => {
    let current = "/";
    let query = "";
    const list = h("div", { class: "cards" });
    const detail = h("div", { class: "result" });
    const draw = () => {
      const found = cmd.folders.filter((f) => `${f.path} ${f.title} ${f.about}`.toLowerCase().includes(query));
      const shown = found.find((f) => f.path === current) ?? found[0];
      list.replaceChildren(
        ...(found.length
          ? found.map((f) =>
              h(
                "button",
                {
                  type: "button",
                  class: "choice folder",
                  "aria-pressed": String(f === shown),
                  onclick: () => {
                    current = f.path;
                    draw();
                    detail.scrollIntoView({ block: "nearest", behavior: "smooth" });
                    list.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
                  },
                },
                h(
                  "span",
                  null,
                  h("span", { class: "choice-label" }, h("code", null, f.path)),
                  h("small", null, f.title),
                ),
              ),
            )
          : [h("p", null, "No folder matches that. Try bin, var, or Users.")]),
      );
      detail.replaceChildren(
        ...(shown
          ? [
              h(
                "div",
                { class: "folder-head" },
                h("code", null, shown.path),
                h("span", { class: `tone tone-${shown.tone}` }, cmd.folderTones[shown.tone]),
              ),
              h("p", null, shown.about),
              terminalWindow(shown.look, cmd.folderSamples[shown.path]),
              meaning(cmd.folderSamples[shown.path]),
            ]
          : []),
      );
    };
    draw();
    return panel("Pick a folder", [
      field("Find a folder", "", (v) => ((query = v.trim().toLowerCase()), draw()), { placeholder: "bin, var, Users" }),
      list,
      detail,
    ]);
  },

  zshrc: () => {
    const picked = defaults(cmd.zshrcModules, "key");
    const output = h("pre", { class: "output tall", tabindex: "0" });
    const text = () => {
      const blocks = cmd.zshrcModules.filter((m) => picked.has(m.key)).map((m) => cmd.zshrcBlocks[m.key]);
      return blocks.length
        ? `# === Ghostty + Zsh Starter Block ===\n\n${blocks.join("\n\n")}\n`
        : "# Pick at least one part above.";
    };
    const update = () => (output.textContent = text());
    const download = () => {
      const url = URL.createObjectURL(new Blob([text()], { type: "text/plain;charset=utf-8" }));
      h("a", { href: url, download: "zshrc-starter.txt" }).click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Downloaded zshrc-starter.txt");
    };
    update();
    return panel("Choose what goes in", [
      choices(
        cmd.zshrcModules.map((m) => ({ value: m.key, label: m.title, sub: m.sub })),
        "checkbox",
        (v) => picked.has(v),
        (v, on) => (toggle(picked, v, on), update()),
        "cards",
      ),
      h(
        "div",
        { class: "row" },
        copyButton(text, "Copy the block"),
        h("button", { type: "button", class: "btn btn-text", onclick: download }, "Download as a file"),
      ),
      output,
    ]);
  },

  regex: () => {
    const first = cmd.regexLessons[0];
    let ignoreCase = false;
    const input = field("Pattern", first.pattern, () => draw(), { maxlength: "80", class: "mono" });
    const box = input.querySelector("input");
    const means = h("p");
    const lines = h("ul", { class: "matches" });
    const result = h("div", { class: "result" });
    const chips = h(
      "div",
      { class: "chips" },
      cmd.regexLessons.map((lesson) =>
        h(
          "button",
          {
            type: "button",
            class: "choice",
            "data-pattern": lesson.pattern,
            onclick: () => ((box.value = lesson.pattern), draw()),
          },
          lesson.label,
        ),
      ),
    );
    function draw() {
      const pattern = box.value;
      for (const chip of chips.children) chip.setAttribute("aria-pressed", String(chip.dataset.pattern === pattern));
      means.textContent =
        cmd.regexLessons.find((l) => l.pattern === pattern)?.means ??
        "This is your own pattern. The highlighted part is what matched.";
      let re;
      try {
        re = new RegExp(pattern, ignoreCase ? "gi" : "g");
      } catch {
        lines.replaceChildren(
          h(
            "li",
            { class: "bad" },
            "That pattern is not finished yet. Check for an open bracket or a trailing backslash.",
          ),
        );
        re = null;
      }
      if (re)
        lines.replaceChildren(
          ...cmd.regexLines.map((line) => {
            const parts = [];
            let at = 0;
            for (const m of line.matchAll(re)) {
              if (!m[0]) continue;
              parts.push(line.slice(at, m.index), h("mark", null, m[0]));
              at = m.index + m[0].length;
            }
            parts.push(line.slice(at));
            return h("li", { class: at ? "hit" : "" }, parts);
          }),
        );
      result.replaceChildren(
        h(
          "p",
          null,
          rich("The same pattern in the terminal. `-E` makes these marks work, and `-n` adds line numbers."),
        ),
        terminalWindow(`grep -n -E${ignoreCase ? " -i" : ""} '${cmd.escapeSingle(pattern)}' shapes.txt`),
      );
    }
    const caps = choices(
      [{ value: "i", label: "Ignore capitals" }],
      "checkbox",
      () => false,
      (_, on) => ((ignoreCase = on), draw()),
    );
    draw();
    return panel("Pattern tester", [chips, input, caps, means, lines, result]);
  },
};

// Words the search box should match for each builder.
export const builderWords = {
  starter: "build command pwd ls cd cat mkdir cp mv touch nano open copy rename move file folder",
  process: "process ps jobs kill caffeinate lsof port pid stop force awake",
  explain: "explain what does this command mean decode paste read",
  join: "join pipe redirect output save append file count sort copy clipboard filter then",
  ezaList: "eza list folder details hidden icons git builder",
  ezaTree: "eza tree levels depth builder",
  ezaSort: "eza sort biggest largest newest size modified builder",
  curlGet: "curl fetch page status headers save download json builder",
  gitSave: "git add commit save status diff builder",
  gitSync: "git push pull fetch remote send get upload download builder",
  gitBranch: "git branch switch merge delete create builder",
  gitUndo: "git undo commit edit restore unstage amend reset revert stash mistake builder",
  grepFile: "grep builder pattern line numbers ignore case whole word count context",
  grep: "grep builder pattern recursive line numbers ignore case whole word count context",
  curl: "curl builder http method post get put patch delete head bearer token json",
  alias: "alias creator shortcut nickname zshrc append",
  eza: "eza alias aliases ll la lt lnew lbig ldir cl ls zshrc builder",
  git: "git clone folder owner project",
  fs: "filesystem root map bin sbin usr opt homebrew etc var tmp users volumes",
  zshrc: "zshrc startup file builder history navigation grep curl safety helpers automations eza",
  regex: "regex pattern tester or start end digit dot optional escape",
};
