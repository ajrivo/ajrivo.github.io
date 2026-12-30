// Takes a pasted command apart and says what each piece does.
// Nothing here runs anything or touches the page. When a piece is not known, it says so.
//
// explainCommand(text, lookup) -> { pieces: [[text, meaning, known]], warnings: [text] }
// lookup("grep -n") returns the glossary's meaning for a label, or undefined.

// Commands people paste that have no page of their own in this guide.
const COMMANDS = {
  find: "Look for files by name, size, or date, in a folder and everything under it.",
  wc: "Count lines, words, and characters.",
  sed: "Edit text as it passes through, usually find and replace.",
  awk: "Pick out columns, or do small calculations on each line.",
  tr: "Swap or delete single characters.",
  tee: "Write text to a file and show it on the screen too.",
  xargs: "Turn a list of names into arguments for the next command.",
  tar: "Pack files into one archive, or unpack one.",
  unzip: "Unpack a .zip file.",
  wget: "Download a file. A Mac does not come with it. curl -O does the same job.",
  ssh: "Open a terminal on another computer.",
  scp: "Copy files to or from another computer.",
  rsync: "Copy a folder, sending only what changed.",
  ping: "Check whether another computer answers.",
  export: "Set a value that the programs you start from here can read.",
  exit: "Close this shell.",
  sleep: "Wait this many seconds.",
  test: "Check whether something is true.",
  ln: "Make a link to a file.",
  chown: "Change who owns a file.",
  killall: "Stop every program with this name.",
  pbpaste: "Print what is on your clipboard.",
  diff: "Show the lines that differ between two files.",
  time: "Run a command and report how long it took.",
  env: "Show or set the values a program can read.",
  exec: "Replace this shell with another program.",
  sh: "Run a shell script, or start a plain shell.",
  bash: "Run a script with Bash, or start Bash.",
  zsh: "Run a script with Zsh, or start Zsh.",
  node: "Run a JavaScript program.",
  npm: "Install and run JavaScript packages.",
  npx: "Download a JavaScript package if needed, and run it once.",
  pip: "Install Python packages.",
  pip3: "Install Python packages.",
  python: "Run a Python program. On a Mac the name is usually python3.",
  gh: "GitHub's own command-line tool.",
  docker: "Run programs in containers.",
  make: "Run the steps written in a file named Makefile.",
  vim: "Edit a file. To leave without saving, press Esc, type :q!, and press Enter.",
  vi: "Edit a file. To leave without saving, press Esc, type :q!, and press Enter.",
  code: "Open a file or folder in VS Code.",
  defaults: "Read or change a Mac setting.",
  read: "Take one line of input and keep it under a name.",
  bindkey: "Decide what a key does in Zsh.",
  autoload: "Load a feature that comes with Zsh.",
  command: "Run the real program, even if an alias has the same name.",
  jq: "Format JSON, or pull values out of it.",
  rg: "ripgrep, a faster search than grep.",
  apt: "Install software on Linux. On a Mac, use brew.",
  "apt-get": "Install software on Linux. On a Mac, use brew.",
  yum: "Install software on some Linux systems. On a Mac, use brew.",
  dnf: "Install software on some Linux systems. On a Mac, use brew.",
  systemctl: "Start and stop services on Linux. A Mac does not have it.",
  dd: "Copy raw data, often straight onto a disk.",
};

// Flags the glossary does not list. Anything missing from both is reported as unknown.
const FLAGS = {
  "ls -t": "Newest first.",
  "ls -S": "Largest first.",
  "ls -r": "Reverse the order.",
  "ls -R": "List every folder inside too.",
  "ls -1": "One name per line.",
  "rm -f": "Do not ask, and do not complain if a file is missing.",
  "rm -rf": "Delete folders and everything inside, without asking.",
  "cp -R": "Copy a folder and everything inside it.",
  "cp -a": "Copy a folder and keep dates and permissions.",
  "cp -n": "Never replace a file that already exists.",
  "mv -f": "Replace an existing file without asking.",
  "grep -w": "Match whole words only.",
  "grep -A": "Also show this many lines after each match.",
  "grep -B": "Also show this many lines before each match.",
  "grep -q": "Print nothing. Only report whether there was a match.",
  "grep -e": "The next word is the pattern.",
  "grep --include": "Search only files whose names fit this pattern.",
  "grep --exclude-dir": "Skip folders with this name.",
  "grep --color": "Color the matches.",
  "curl -s": "Hide the progress meter and the errors.",
  "curl -S": "Show errors even when -s is on.",
  "curl -f": "Fail on an error status, so an error page is not saved as the answer.",
  "curl -i": "Print the headers, then the body.",
  "curl -v": "Show the whole conversation with the server.",
  "curl -k": "Skip the security check on the site's certificate. Avoid it.",
  "curl -X": "Which method to use, such as POST.",
  "curl -H": "Send this header.",
  "curl -d": "Send this data.",
  "curl -u": "Sign in with this username and password.",
  "curl --data": "Send this data.",
  "curl --header": "Send this header.",
  "curl --request": "Which method to use, such as POST.",
  "mkdir -v": "Print each folder as it is made.",
  "git clone --depth": "Download only this many recent commits.",
  "git add -A": "Every change in the project, including deleted files.",
  "git add -p": "Ask about each change, one at a time.",
  "git commit -m": "The message follows.",
  "git commit -a": "Include every edit to files Git already tracks.",
  "git commit -am": "Include every edit to tracked files. The message follows.",
  "git commit --amend": "Replace the last commit.",
  "git push -u": "Remember this destination, so plain git push works next time.",
  "git push -f": "Overwrite the internet copy, including commits you do not have.",
  "git push --force": "Overwrite the internet copy, including commits you do not have.",
  "git push --force-with-lease": "Overwrite the internet copy, but stop if someone else has pushed.",
  "git pull --rebase": "Put your commits on top of the ones you download.",
  "git switch -c": "Create the branch, then move to it.",
  "git checkout -b": "Create the branch, then move to it.",
  "git branch -d": "Delete a branch that is already merged.",
  "git branch -D": "Delete a branch even if its work is not merged.",
  "git log --oneline": "One line per commit.",
  "git log -n": "Show this many commits.",
  "git diff --staged": "Compare what you added with the last commit.",
  "git restore --staged": "Take the file out of the next commit and keep the edit.",
  "git reset --soft": "Move back and keep the changes staged.",
  "git reset --hard": "Move back and delete the edits.",
  "git init -b": "Name the first branch.",
  "git remote -v": "Show the addresses.",
  "git config --global": "Apply to every project on this computer.",
  "git config --list": "Print every setting.",
  "git revert --no-edit": "Keep the automatic message.",
  "find -name": "Match this name. * stands for anything.",
  "find -iname": "Match this name and ignore capitals.",
  "find -type": "f for files, d for folders.",
  "find -size": "Match this size. +100M means larger than 100 megabytes.",
  "find -mtime": "Match by days since the last change. -7 means the last week.",
  "find -delete": "Delete everything that matched.",
  "find -exec": "Run a command on each match.",
  "wc -l": "Count lines only.",
  "wc -w": "Count words only.",
  "sort -u": "Drop repeated lines.",
  "sort -k": "Sort by this column.",
  "sort -t": "The character between columns.",
  "cut -d": "The character between columns.",
  "cut -f": "Which column to keep.",
  "tail -f": "Keep watching the file and print new lines as they arrive. Ctrl+C stops it.",
  "tee -a": "Add to the file instead of replacing it.",
  "du -s": "One total for each name.",
  "du -h": "Sizes like 4.0K and 2.3G.",
  "du -sh": "One total for each name, in sizes like 4.0K and 2.3G.",
  "tar -x": "Unpack.",
  "tar -c": "Pack.",
  "tar -z": "Use gzip compression.",
  "tar -v": "List each file as it goes.",
  "tar -f": "The archive's file name follows.",
  "sed -i": "Change the file itself. On a Mac it needs '' right after it.",
  "sed -n": "Print only the lines you ask for.",
  "sed -E": "Use the longer set of pattern marks.",
  "chmod +x": "Mark the file as a program you can run.",
  "chmod -R": "Do it to everything inside the folder too.",
  "chown -R": "Do it to everything inside the folder too.",
  "npm -g": "Install for the whole computer, not one project.",
  "python3 -m": "Run a module that comes with Python.",
  "bash -c": "Run the text that follows as a command.",
  "zsh -c": "Run the text that follows as a command.",
  "sh -c": "Run the text that follows as a command.",
  "sudo -u": "Run as this user instead of the administrator.",
  "sudo -s": "Open a shell as the administrator. Type exit to leave it.",
  "git status --short": "One line per file.",
  "git log --since": "Only commits after this date.",
  "git log --author": "Only commits by this person.",
  "killall -9": "Force it. The program gets no chance to save.",
  "lsof -i": "Network connections. :3000 after it means that port.",
};

const GIT = {
  checkout: "Switch branches, or restore a file. Newer guides use git switch and git restore.",
  reset: "Move the branch back, or unstage files.",
  rebase: "Replay your commits on top of another branch.",
  tag: "Name a commit, usually a release.",
  show: "Show one commit and its changes.",
  "cherry-pick": "Copy one commit onto this branch.",
  rm: "Delete a file and record that in the next commit.",
  mv: "Rename a file and record that in the next commit.",
  blame: "Show who last changed each line.",
};
const BREW = {
  uninstall: "Remove a tool.",
  list: "Show what Homebrew has installed.",
  search: "Look for a tool by name.",
  info: "Describe a tool.",
  cleanup: "Remove old downloads.",
  tap: "Add another source of tools.",
  doctor: "Check Homebrew for problems.",
  leaves: "List only the tools you installed yourself.",
  bundle: "Install from, or write, a list of tools.",
  services: "Start or stop background programs.",
};

const NPM = {
  install: "Download the packages this project needs, or the one you name.",
  run: "Run a script the project defines. Its name follows.",
  start: "Start the project.",
  test: "Run the project's tests.",
};
const JOBS = { git: GIT, brew: BREW, npm: NPM, gh: {}, docker: {} };

// Flags whose next word belongs to them.
const TAKES_VALUE = new Set(
  (
    "grep -A|grep -B|grep -C|grep -e|grep -m|curl -X|curl -H|curl -d|curl -o|curl -w|curl -u|curl -A|curl --data|" +
    "curl --header|curl --request|git commit -m|git commit -am|git clone --depth|git clone -b|git init -b|git log -n|git -C|" +
    "find -name|find -iname|find -type|find -size|find -mtime|find -maxdepth|sort -k|sort -t|cut -d|cut -f|head -n|" +
    "tail -n|open -a|ps -u|python3 -m|bash -c|zsh -c|sh -c|eza -L|eza -s|eza -I|eza -t|tar -f|xargs -n|xargs -I|ssh -i|ssh -p|sudo -u"
  ).split("|"),
);

const OPERATORS = {
  "|": "Send what the left side prints into the command on the right.",
  "&&": "Run the next command only if this one worked.",
  "||": "Run the next command only if this one failed.",
  ";": "Then run the next command, whether or not this one worked.",
  "&": "Run it in the background and give the prompt back.",
  ">": "Write the output to a file. **It replaces what was in the file.**",
  ">>": "Add the output to the end of a file.",
  "<": "Read input from a file.",
  "<<<": "Use the text that follows as input.",
  "2>": "Send error messages to a file.",
  "2>>": "Add error messages to the end of a file.",
  "2>&1": "Send error messages to the same place as the output.",
  "&>": "Send output and error messages to a file.",
};
const REDIRECTS = new Set([">", ">>", "<", "2>", "2>>", "&>"]);
const OPERATOR = /^(2>&1|2>>|2>|&>|&&|\|\||<<<|>>|>|<|\||;|&)/;
const KEYWORDS = new Set(["for", "while", "until", "if", "then", "elif", "else", "fi", "do", "done", "in", "case", "esac"]);
const DOWNLOAD =
  "This downloads a script and runs it right away. Open the address in a browser and read the script first.";
const RUNS_NEXT = new Set(["sudo", "time", "exec", "xargs", "nohup", "caffeinate"]);
const SHELLS = new Set(["sh", "bash", "zsh"]);

// Split into words, operators, comments, line breaks, and <<EOF blocks.
export function split(text) {
  const out = [];
  let i = 0;
  let pending = null; // the closing word of a <<EOF block that starts on the next line
  while (i < text.length) {
    const rest = text.slice(i);
    if (rest.startsWith("\\\n")) {
      i += 2;
      continue;
    }
    if (text[i] === "\n") {
      out.push({ kind: "end" });
      i++;
      if (pending) {
        const lines = text.slice(i).split("\n");
        const stop = lines.findIndex((l) => l.trim() === pending);
        const body = lines.slice(0, stop < 0 ? lines.length : stop + 1).join("\n");
        out.push({ kind: "block", text: body });
        i += body.length;
        pending = null;
      }
      continue;
    }
    if (/\s/.test(text[i])) {
      i++;
      continue;
    }
    if (text[i] === "#") {
      const line = rest.split("\n")[0];
      out.push({ kind: "comment", text: line });
      i += line.length;
      continue;
    }
    const doc = rest.match(/^<<-?\s*(['"]?)([A-Za-z_]\w*)\1/);
    if (doc) {
      out.push({ kind: "heredoc", text: doc[0] });
      pending = doc[2];
      i += doc[0].length;
      continue;
    }
    const op = rest.match(OPERATOR);
    if (op) {
      out.push({ kind: "op", text: op[0] });
      i += op[0].length;
      continue;
    }
    // A word: read to the next space or operator that is not inside quotes or $( ).
    const from = i;
    let quote = "";
    let depth = 0;
    for (; i < text.length; i++) {
      const c = text[i];
      if (quote) {
        if (c === "\\" && quote === '"') i++;
        else if (c === quote) quote = "";
      } else if (c === "\\") i++;
      else if (c === "'" || c === '"') quote = c;
      else if (c === "(") depth++;
      else if (c === ")" && depth) depth--;
      else if (!depth && (/\s/.test(c) || /[|;<>]/.test(c) || c === "&")) break;
    }
    i = Math.min(i, text.length);
    out.push({ kind: "word", text: text.slice(from, i), open: Boolean(quote) });
  }
  return out;
}

function describeWord(word, command, first) {
  if (/^https?:\/\//.test(word.replace(/^['"]/, ""))) return "The web address to use.";
  if (/^['"]/.test(word)) {
    if (command === "grep" && first) return "What to search for. The quotes keep Zsh from changing it.";
    if (/^"/.test(word) && /\$/.test(word)) return "Text kept in one piece. Zsh fills in anything after a `$` first.";
    return "Text kept in one piece by the quotes.";
  }
  if (/^\$\(/.test(word)) return "Zsh runs what is inside the brackets first and puts the answer here.";
  if (/^\$/.test(word)) return "A stored value. Zsh swaps it in before the command runs.";
  if (command === "grep" && first) return "What to search for.";
  if (word === ".") return "The folder you are in.";
  if (word === "..") return "The folder one level up.";
  if (word === "~") return "Your home folder.";
  if (word === "/") return "The top of the whole disk.";
  if (/[*?]/.test(word)) return "A pattern. Zsh replaces it with every file name that fits.";
  if (word.startsWith("~/")) return "A file or folder inside your home folder.";
  if (word.startsWith("/")) return "A file or folder, written as a full path from the top of the disk.";
  return `What \`${command}\` works on: a name, a file, or a value.`;
}

export function explainCommand(text, lookup) {
  const pieces = [];
  const warnings = new Set();
  const say = (piece, meaning, known = true) => pieces.push([piece, meaning, known]);
  const known = (label) => lookup(label) ?? FLAGS[label];

  let command = ""; // the program, or "" when the next word should be one
  let scope = ""; // where flags are looked up: "git commit", or the same as command
  let fresh = true; // the next word is a command
  let args = 0;
  let value = ""; // a flag waiting for its value
  let into = false; // the next word is a file name after > or <
  let lineStart = true;
  let fetched = false; // curl or wget ran earlier in this pipe
  let inExec = false; // the next word is the program find runs
  let loop = false; // inside the header of a for loop

  const reset = () => ((command = scope = value = ""), (fresh = true), (args = 0), (into = loop = inExec = false));

  function flag(word) {
    if (word === "--help") return say(word, "Print a summary of the flags.");
    if (word === "--version") return say(word, "Print the version.");
    // A value can touch its flag, as in -d, or -f3.
    const short = word.slice(0, 2);
    if (/^-[A-Za-z]./.test(word) && !known(`${scope} ${word}`) && /^[^A-Za-z]/.test(word.slice(2)) && TAKES_VALUE.has(`${command} ${short}`))
      return say(word, `${known(`${command} ${short}`) ?? "A flag and its value."} Here it is \`${word.slice(2)}\`.`);
    const [name, given] = word.startsWith("--") && word.includes("=") ? [word.split("=")[0], true] : [word, false];
    const label = [`${scope} ${word}`, `${scope} ${name}`, `${command} ${word}`, `${command} ${name}`].find(known);
    const takes = TAKES_VALUE.has(`${scope} ${name}`) ? `${scope} ${name}` : TAKES_VALUE.has(`${command} ${name}`);
    if (label) say(word, known(label));
    else if (/^-\d+$/.test(word) && ["head", "tail", "git log"].includes(scope)) say(word, `Stop after ${word.slice(1)}.`);
    else if (/^-[A-Za-z]{2,}$/.test(word) && command !== "find") {
      const letters = [...word.slice(1)].map((l) => [`-${l}`, known(`${scope} -${l}`) ?? known(`${command} -${l}`)]);
      if (letters.some(([, m]) => m)) {
        say(
          word,
          `${letters.length} flags in one. ${letters.map(([l, m]) => `\`${l}\`: ${m ?? "not in this guide."}`).join(" ")}`,
          letters.every(([, m]) => m),
        );
        const last = letters.at(-1)[0];
        if (TAKES_VALUE.has(`${scope} ${last}`) || TAKES_VALUE.has(`${command} ${last}`)) value = last;
        return;
      }
      say(word, `Not in this guide. Run \`man ${command}\` and look for it.`, false);
    } else say(word, `Not in this guide. Run \`man ${command}\` and look for it.`, false);
    if (takes && !given) value = name;
  }

  for (const t of split(text)) {
    if (t.kind === "end") {
      reset();
      fetched = false;
      lineStart = true;
      continue;
    }
    const atStart = lineStart;
    lineStart = false;
    if (t.kind === "comment") {
      if (atStart && /^#\s/.test(t.text))
        say(t.text, "A note, or a prompt copied from a tutorial. Leave the line out if it is a sentence. If a command follows the `#`, type only the command.");
      else say(t.text, "A note for people. Leave it out when you type at the prompt.");
      continue;
    }
    if (t.kind === "heredoc") {
      say(t.text, "Use the lines that follow as input, up to the closing word.");
      continue;
    }
    if (t.kind === "block") {
      say(t.text, "The text being passed in. The last line is the closing word.");
      continue;
    }
    if (t.kind === "op") {
      say(t.text, OPERATORS[t.text]);
      if (REDIRECTS.has(t.text)) into = true;
      else if (t.text === "<<<") value = "<<<";
      else if (t.text !== "2>&1") {
        if (t.text !== "|") fetched = false;
        reset();
      }
      continue;
    }

    const word = t.text;
    if (t.open) warnings.add("A quote is opened and never closed. Zsh will wait for the rest and show `quote>` or `dquote>`.");
    if (into) {
      into = false;
      say(word, word === "/dev/null" ? "Nowhere. The text is thrown away." : "The file to use.");
      continue;
    }
    if (atStart && (word === "$" || word === "%")) {
      say(word, "A prompt copied from a tutorial. Do not type it.");
      lineStart = false;
      continue;
    }
    if (loop) {
      if (word === "in") say(word, "The list to go through follows.");
      else say(word, "Part of the loop: the name for each item, or the list itself.");
      continue;
    }
    if (fresh && RUNS_NEXT.has(command) && word.startsWith("-")) {
      flag(word);
      continue;
    }
    if (fresh && value) {
      say(word, `The value for \`${value}\`.`);
      value = "";
      continue;
    }
    if (fresh) {
      if (KEYWORDS.has(word)) {
        say(word, "Part of a loop or an if. The lines between the first and last word belong together, so copy all of them.");
        loop = word === "for";
        continue;
      }
      if (/^[A-Za-z_]\w*=/.test(word)) {
        say(word, "Set a value. The name is on the left of the `=`.");
        continue;
      }
      if (/^[\w-]+\(\)/.test(word)) {
        say(word, "Define a function: a name for the commands between the braces.");
        continue;
      }
      if (word === "{" || word === "}") {
        say(word, word === "{" ? "Start of a group of commands." : "End of the group.");
        continue;
      }
      const path = /^\.{0,2}\/|^~\//.test(word);
      const name = path ? word.split("/").pop() : word.replace(/^\\/, "");
      command = scope = name;
      fresh = RUNS_NEXT.has(name);
      const means = lookup(name) ?? COMMANDS[name];
      if (means) say(word, means);
      else if (path) say(word, "Run the program or script at this path.");
      else say(word, `Not in this guide. \`man ${name}\` or \`${name} --help\` should describe it.`, false);
      if (name === "sudo")
        warnings.add("`sudo` runs this as the administrator. It can change or delete anything on the Mac.");
      if (SHELLS.has(name) && fetched)
        warnings.add(DOWNLOAD);
      if (name === "curl" || name === "wget") fetched = true;
      if (name === "dd") warnings.add("`dd` can overwrite a whole disk. Check the `of=` part before you run it.");
      continue;
    }
    if (SHELLS.has(command) && /\$\(\s*(curl|wget)\b/.test(word)) warnings.add(DOWNLOAD);
    if (value) {
      const owner = value;
      value = "";
      say(word, owner === "<<<" ? "The text to use as input." : `The value for \`${owner}\`.`);
      continue;
    }
    if (word === "--") {
      say(word, "The flags end here. Everything after it is a name.");
      continue;
    }
    if (/^-./.test(word) || word === "+x") {
      flag(word);
      if (command === "find" && /^-exec(dir)?$/.test(word)) inExec = true;
      if (command === "rm" && /^-\w*[rRf]/.test(word))
        warnings.add("`rm` with this flag deletes without asking. There is no trash to get it back from.");
      if (scope === "git reset" && word === "--hard")
        warnings.add("`git reset --hard` deletes edits you have not committed.");
      if (scope === "git push" && /^(-f|--force)$/.test(word))
        warnings.add("A force push can delete other people's commits from the internet copy.");
      if (command === "find" && word === "-delete")
        warnings.add("`-delete` removes every match. Run the command without it first and read the list.");
      continue;
    }
    if (word === "-" && lookup(`${command} -`)) {
      say(word, lookup(`${command} -`));
      continue;
    }
    if (command === "find" && (word === "{}" || word === "\\;" || word === "+")) {
      say(word, word === "{}" ? "Stands for each file that was found." : "The end of the command that runs on each match.");
      continue;
    }
    if (args === 0 && JOBS[command]) {
      const means = lookup(`${command} ${word}`) ?? JOBS[command][word];
      say(word, means ?? `The job you want ${command} to do. Run \`${command} help ${word}\` to read about it.`, Boolean(means));
      scope = `${command} ${word}`;
      args++;
      continue;
    }
    if (command === "chmod" && word === "777")
      warnings.add("`777` lets every account on this Mac change the file. It is rarely the right fix.");
    if (inExec) {
      inExec = false;
      say(word, lookup(word) ?? COMMANDS[word] ?? "The command to run on each match.");
      if (word === "rm") warnings.add("This deletes every match. Run `find` without `-exec` first and read the list.");
      continue;
    }
    if (command === "alias" && word.includes("=")) say(word, "The short name, then what it runs.");
    else say(word, describeWord(word, command, args === 0));
    args++;
  }
  return { pieces, warnings: [...warnings] };
}
