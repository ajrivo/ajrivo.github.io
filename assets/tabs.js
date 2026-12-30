// The shape of the guide: which areas exist, the topics in each, and what a topic shows.
// The Recipes area lives in examples.js.
//
// Every topic is one page a reader can land on cold. It answers up to four questions, in this order:
//   means:    [...]          what it means: text, tables, diagrams, or a card that explains by showing
//   setup:    "card-id"      optional practice files, so the reader's screen matches the samples
//   examples: ["card-id"]    commands to copy
//   more:     ["card-id"]    further examples, folded
//   build:    ["name"]       builders (see builders.js)
//   wrong:    ["card-id"]    traps, and what to do when it fails
//
// Inside means:
//   "text"                                  a paragraph
//   { do: "card-id" }                       a command card
//   { table: "table-id", title: "..." }     reference table
//   { tree: [...], title: "..." }           folder diagram

import { examplesTab } from "./examples.js";
import { helpTab } from "./help.js";

export const tabs = [
  helpTab,
  {
    id: "basics",
    label: "Basics",
    icon: "terminal",
    lead: "Move around, make files, and read what the terminal tells you.",
    topics: [
      {
        id: "start",
        title: "Find out where you are",
        why: "Zsh runs the line you type. Ghostty is the window around it.",
        means: [
          "A terminal is always standing in one folder, and most commands act on that folder. Check which one before you change anything.",
          { do: "gotcha-prompt" },
          "In each dark box on this site, the line after `%` is the command and the lines below it are what prints. Copy leaves the `%` out. The boxes use Ghostty's default colors, so a theme will look different.",
        ],
        examples: ["pwd-where", "ls-here", "which-shell"],
        wrong: ["gotcha-quiet"],
      },
      {
        id: "marks",
        title: "Read `%`, `$`, and `#`",
        why: "Each mark changes meaning with its position.",
        means: [
          "**At the far left of your screen, it is the prompt: do not type it. Anywhere later in the line, it is part of the command: type it.**",
          { table: "marks-left", title: "At the far left: do not type it" },
          { table: "marks-inside", title: "Inside a command or a file: it belongs there" },
        ],
        examples: ["mark-dollar"],
        wrong: ["mark-pasted", "mark-root"],
      },
      {
        id: "first-commands",
        title: "Make, open, copy, and move files",
        why: "The everyday file jobs, done by typing.",
        means: [
          "`cd` moves you into a folder. `mkdir` makes one. `touch` makes an empty file, and `nano` or `open -e` puts words in it. `cp` copies and `mv` moves or renames.",
          "A name on its own, such as `notes.txt`, means a file in the folder you are in. A name that starts with `~/` is counted from your home folder, wherever you are.",
        ],
        examples: ["mkdir-playground", "touch-empty", "nano-edit", "cd-home", "trick-cd-dash"],
        more: ["open-app"],
        build: ["starter"],
        wrong: ["gotcha-rm", "gotcha-spaces", "gotcha-home", "gotcha-dotfiles"],
      },
      {
        id: "echo-printf",
        title: "Print text with `echo` or `printf`",
        why: "Use `echo` for one plain line. Use `printf` for several lines, or when the text has to come out exactly as written.",
        means: [{ table: "echo-printf-pick", title: "Which one to use" }],
        examples: ["echo-printf-try"],
        wrong: ["printf-newline"],
      },
      {
        id: "files",
        title: "Send output to a file or another command",
        why: "`>`, `>>`, and `|` decide where the text goes.",
        means: [
          "Output lands on your screen unless you say otherwise. `>` writes it to a file and replaces what was there. `>>` adds it to the end of the file. `|` hands it to the next command.",
        ],
        examples: ["pipe-redirect", "clipboard-pipe"],
        more: ["last-arg", "zsh-globs"],
        build: ["join"],
        wrong: ["gotcha-paste"],
      },
      {
        id: "decode-flags",
        title: "Read any command you are given",
        why: "Every command has the same shape: the `command`, then `-flags` that change how it behaves, then a `target` such as a file or a URL.",
        means: [
          "One dash takes single letters, and most commands let you combine them: `ls -lah` is `ls -l -a -h`. Two dashes take a whole word, such as `--help`.",
          { table: "decode-flags-2" },
          { table: "decode-flags-1" },
        ],
        examples: ["decode-man", "decode-help"],
        more: ["trick-help"],
        build: ["explain"],
        wrong: ["gotcha-flags"],
      },
      {
        id: "mac-swaps",
        title: "Use a Linux tutorial on your Mac",
        why: "Many tutorials assume Linux. Most commands are the same. These are the ones that are not.",
        means: [{ table: "mac-translate" }],
      },
      {
        id: "filesystem",
        title: "Learn which folders are yours",
        why: "`/` is the top of the disk, and every path starts there. Your files are in `~`, which is `/Users/yourname`.",
        means: [
          "Inside your home folder, you decide what goes. Outside it, look but leave things alone unless you know why you are there.",
          "`/etc`, `/var`, and `/tmp` are shortcuts into `/private`. USB sticks and other disks show up in `/Volumes`.",
        ],
        build: ["fs"],
      },
      {
        id: "processes",
        title: "Stop a program that will not stop",
        why: "If it is in front of you, {{Ctrl}}+{{C}} closes it.",
        means: [
          "A running program is called a process, and each one has a number, the PID. `kill` stops a process by that number. Look the number up first, and stop only what you started.",
        ],
        examples: ["ps-you", "jobs-tab"],
        build: ["process"],
        wrong: ["gotcha-ctrl-c"],
      },
      {
        id: "shortcuts",
        title: "Type less",
        why: "{{Tab}} and {{Ctrl}}+{{R}} save more typing than any flag.",
        means: [{ table: "shortcuts-2" }, { table: "shortcuts-1" }],
        examples: ["trick-tab", "trick-history"],
      },
    ],
  },
  {
    id: "setup",
    label: "Setup",
    icon: "tune",
    lead: "Install tools and keep the settings and nicknames you like.",
    topics: [
      {
        id: "bottom-brew",
        title: "Install tools with Homebrew",
        why: "Homebrew is how a Mac installs command-line tools.",
        means: [
          "`brew install` followed by a name downloads a tool and puts it where Zsh can find it. If a tutorial says `apt`, use `brew` instead. [More swaps like that](#mac-swaps).",
        ],
        examples: ["brew-install", "brew-upgrades", "brew-update"],
        more: ["brew-audit", "brew-bundle"],
      },
      {
        id: "btm",
        title: "Watch your Mac with bottom (`btm`)",
        why: "bottom shows live processor, memory, and network use. Install it with `brew install bottom`.",
        means: [{ table: "bottom-brew", title: "Keys inside bottom" }],
        examples: ["btm-modes"],
      },
      {
        id: "config-files",
        title: "Find your config files and back them up",
        why: "Zsh reads hidden files in your home folder when it starts.",
        means: [
          { table: "config-files" },
          "Copy `.zshrc` before you change it, so a bad edit is a one-line fix.",
        ],
        examples: ["cfg-list-all", "cfg-backup"],
        more: ["cfg-finder", "cfg-find-setting"],
      },
      {
        id: "zshrc-builder",
        title: "Build your startup file",
        why: "`~/.zshrc` runs every time a tab opens. A setting saved there is always on.",
        means: [
          "Pick what you want in the builder, copy it, and paste it at the bottom of that file. `open -e ~/.zshrc` opens it. [Back it up](#config-files) before you paste.",
        ],
        examples: ["zshrc-check", "zshrc-source", "zshrc-try"],
        build: ["zshrc"],
        wrong: ["gotcha-temp"],
      },
      {
        id: "aliases",
        title: "Give long commands a nickname",
        why: "An **alias** is a short name you teach Zsh.",
        means: [
          "`alias ll='ls -lah'` means that typing `ll` runs `ls -lah`. Leave no spaces around the `=`. The alias lives in the shell, not in Ghostty, so it works in any terminal.",
          "Need the nickname to take a folder or a file name? Use a function. The ones named Function in the examples show the shape.",
        ],
        examples: ["alias-syntax", "alias-find-all", "alias-dedicated-file"],
        more: [
          "alias-config-jumps",
          "auto-morning",
          "auto-disk",
          "auto-network",
          "auto-bak",
          "auto-keepawake",
          "fn-mkcd",
          "fn-port",
          "fn-curljson",
        ],
        build: ["alias"],
      },
      {
        id: "tab-or-arrow",
        title: "Tab or right arrow",
        why: "Tab finishes names. The right arrow accepts the gray text ahead of your cursor.",
        means: [
          { table: "tab-or-arrow" },
          "If Tab seems to do nothing, you are probably looking at gray text.",
        ],
        examples: ["gray-install", "tab-accept"],
      },
      {
        id: "zsh-power",
        title: "Make Tab and history smarter",
        why: "A few lines in `~/.zshrc` make both easier to live with.",
        means: [
          "Paste a block into `~/.zshrc`, then run `source ~/.zshrc`. The [startup-file builder](#zshrc-builder) already includes the first two if you keep history on.",
        ],
        examples: ["zsh-history-opts", "zsh-case-comp"],
        more: ["zsh-autocd", "zsh-autosuggest-tip"],
      },
    ],
  },
  {
    id: "eza",
    label: "eza",
    icon: "tree",
    lead: "List folders with colors, icons, Git status, and a tree view.",
    topics: [
      {
        id: "eza-start",
        title: "What eza is, and how to install it",
        why: "eza is a replacement for `ls`. Install it with `brew install eza`.",
        means: [
          "It answers the same question as `ls`, which is what is in this folder. It adds colors, icons, a Git column, and a tree view. `ls` stays on your Mac and keeps working.",
        ],
        examples: ["eza-which", "eza-practice"],
      },
      {
        id: "eza-list",
        title: "List a folder with eza",
        why: "Three listings cover most days: names, details, and details with hidden files.",
        means: [
          "`eza` alone prints names. Add `-l` for details, `-h` for a header row, and `-a` for hidden files. Folders first, icons, and the Git column are the parts `ls` does not have.",
        ],
        setup: "eza-practice",
        examples: ["eza-plain", "eza-long", "eza-all", "eza-pretty", "eza-git"],
        build: ["ezaList"],
      },
      {
        id: "eza-tree",
        title: "See a whole project at once",
        why: "The tree view shows what is inside each folder without stepping into it.",
        means: [
          "`-T` draws the tree, and `-L` with a number sets how many levels deep it goes. Without a level, eza prints everything.",
        ],
        setup: "eza-practice",
        examples: ["eza-tree", "eza-tree-clean"],
        more: ["eza-ignore-glob"],
        build: ["ezaTree"],
      },
      {
        id: "eza-find",
        title: "Find what is big, new, or a folder",
        why: "Sort and filter the list to answer a question about a folder.",
        means: [
          "`-s` followed by a word sorts, as in `-s size` or `-s modified`. `-r` flips the order. `-D` keeps only the folders.",
        ],
        setup: "eza-practice",
        examples: ["eza-newest", "eza-biggest", "eza-only-dirs"],
        more: ["eza-relative", "eza-code"],
        build: ["ezaSort"],
      },
      {
        id: "eza-habits",
        title: "Where eza differs from `ls`",
        why: "Most `ls` flags carry over. `-h`, `-t`, and `-S` exist in eza but mean something else.",
        means: [{ table: "eza-habits" }],
        wrong: ["eza-lt-error"],
      },
      {
        id: "eza-aliases",
        title: "Save eza listings as short aliases",
        why: "The good listings are long to type. An alias makes each one two or three letters.",
        means: [
          "Pick the names you will use, then paste the block once. It adds the lines to the bottom of `~/.zshrc`. [Back that file up](#config-files) first.",
          "**Should you alias `ls` itself?** I would leave it alone at first. Many guides, this one included, use `ls -lt`, and that stops with an error once `ls` means eza. `ll`, `la`, and `lt` give you everything without that problem. Scripts are not affected either way, because they do not read your aliases.",
        ],
        examples: ["eza-alias-check"],
        more: ["eza-bypass"],
        build: ["eza"],
      },
    ],
    sources: [
      ["eza manual page", "https://github.com/eza-community/eza/blob/main/man/eza.1.md"],
      ["Homebrew formula for eza", "https://formulae.brew.sh/formula/eza"],
      ["Ghostty docs: built-in Nerd Fonts", "https://ghostty.org/docs/config"],
    ],
  },
  {
    id: "git",
    label: "Git",
    icon: "branch",
    lead: "Save snapshots of your work, share them, and undo mistakes.",
    topics: [
      {
        id: "git-setup",
        title: "Tell Git who you are",
        why: "Git stamps every commit with a name and an email. Set them once per computer.",
        means: [
          "`--global` means every project on this computer uses the setting.",
          "The email shows on every commit you push. In GitHub's email settings you can choose a private noreply address and use that here instead.",
        ],
        examples: ["git-identity", "git-default-branch", "git-config-list"],
      },
      {
        id: "git-clone",
        title: "Get a project folder",
        why: "Download one that exists with `git clone`, or start your own with `git init`.",
        means: [
          "Local is the folder on your computer. Remote is the copy on the internet. `git clone` makes the local folder from the remote one and remembers the address, under the nickname `origin`.",
          {
            tree: [
              { depth: 0, name: "~", note: "Your home folder. Already there.", tone: "exists" },
              { depth: 1, name: "code", note: "A drawer you make for projects.", tone: "make" },
              {
                depth: 2,
                name: "octocat",
                note: "One folder per person. octocat is GitHub's example account.",
                tone: "make",
              },
              { depth: 3, name: "Hello-World", note: "`git clone` creates this one only.", tone: "clone" },
            ],
            title: "Where a clone should land",
          },
        ],
        examples: ["git-clone-real", "git-remote-v", "git-init"],
        more: ["git-log-oneline"],
        build: ["git"],
      },
      {
        id: "git-save",
        title: "Save a snapshot",
        why: "`git add` picks what goes in. `git commit` saves it as one snapshot, on your computer only.",
        means: [
          { table: "git-save", title: "Three places a change can be" },
          "Lost track? Run `git status`. It names the files in each place and suggests the next command.",
        ],
        setup: "git-init",
        examples: ["git-status-untracked", "git-add-file", "git-commit", "git-diff", "git-diff-staged"],
        more: ["git-add-all", "git-log-full"],
        build: ["gitSave"],
      },
      {
        id: "git-sync",
        title: "Send and receive",
        why: "`git push` sends your commits to the internet copy. `git pull` brings other people's commits to you.",
        means: [
          "`origin` is the usual name for the internet copy. A commit stays on your computer until you push it.",
          "GitHub does not accept your account password in the terminal. Sign in once with `gh auth login`, from GitHub's command-line tool `gh`, or set up an SSH key.",
        ],
        examples: ["git-push-first", "git-status-ahead", "git-push", "git-fetch-status", "git-pull"],
        build: ["gitSync"],
        wrong: ["git-pull-diverged", "git-conflict"],
      },
      {
        id: "git-branch",
        title: "Try an idea on a branch",
        why: "A branch is a separate line of commits. `main` stays as it was until you merge the idea in.",
        means: [
          "Make a branch, commit on it as usual, then switch to `main` and merge. If the idea fails, switch back and leave it behind. Commit before you switch.",
        ],
        setup: "git-practice",
        examples: ["git-switch-new", "git-branch-list", "git-switch-back", "git-merge", "git-branch-delete"],
        build: ["gitBranch"],
        wrong: ["git-switch-blocked"],
      },
      {
        id: "git-undo",
        title: "Undo a mistake",
        why: "Find your mistake first. Each one has its own undo, and some of them throw work away.",
        means: [
          { table: "git-undo" },
          "`git reset --hard` and `git push --force` throw work away. Skip them until you know exactly what they delete.",
        ],
        setup: "git-practice",
        more: ["git-restore", "git-restore-staged", "git-amend", "git-revert", "git-stash", "git-ignore"],
        build: ["gitUndo"],
      },
    ],
  },
  {
    id: "curl",
    label: "curl",
    icon: "cloud",
    lead: "Fetch a page, check a status, save a file, or send data.",
    topics: [
      {
        id: "curl-ask",
        title: "Fetch a page and check its status",
        why: "curl asks a web address for something and prints the answer.",
        means: [
          "Every answer has two parts. The body is the page or the data. The status is a number: 200 means OK, and 404 means not found.",
          "Capital letters are different flags. `-I` asks for the headers only. `-i` prints the headers and then the page.",
        ],
        examples: ["curl-first", "curl-headers", "curl-timing"],
        build: ["curlGet"],
      },
      {
        id: "curl-save",
        title: "Save a file or tidy up JSON",
        why: "Use `-O` when you want the answer on disk. Pipe it into a formatter when it comes back as one long line.",
        means: [
          "`-O` keeps the name from the address. `-o` followed by a name saves it under the name you choose. JSON is the text format most web services answer in.",
        ],
        examples: ["curl-download", "curl-pretty"],
      },
      {
        id: "curl-send",
        title: "Send data to a web service",
        why: "A request can carry data as well as ask for it.",
        means: [
          "The method says what you want done. GET reads. POST creates. PUT and PATCH change something. DELETE removes it. A token is a password for programs, sent in a header.",
          "The builder starts with a filled-in example. It posts to httpbin.org, a test site that echoes back what you send.",
        ],
        build: ["curl"],
      },
    ],
  },
  {
    id: "grep",
    label: "grep",
    icon: "search",
    lead: "Find the lines that contain a word, in one file or a whole folder.",
    topics: [
      {
        id: "grep-first",
        title: "Search one file",
        why: "grep prints only the lines that contain the word you asked for.",
        means: [
          "The order is always `grep`, then the word, then the file. Put the word in single quotes so Zsh leaves it alone.",
          "Matches show in red once color is on. The [startup file](#zshrc-builder) turns it on for you, or type `grep --color=auto`.",
        ],
        examples: ["grep-one-file", "grep-no-match"],
        build: ["grepFile"],
      },
      {
        id: "grep-folders",
        title: "Search a whole folder",
        why: "`-r` walks every file in a folder.",
        means: [
          "`-n` adds the line number. `-C` shows the lines around a match, so you can tell what it is about. `--include` limits the search to one kind of file.",
        ],
        examples: ["grep-folder", "grep-context", "grep-include"],
        build: ["grep"],
      },
      {
        id: "grep-build",
        title: "Filter what another command prints",
        why: "Put `| grep` after any command to keep only the lines you want.",
        means: [
          "The `|` hands one command's output to the next. grep then searches that text, so you do not name a file. Add `-v` to hide the lines that match instead.",
        ],
        examples: ["grep-pipe"],
        build: ["join"],
      },
    ],
  },
  {
    id: "regex",
    label: "Regex",
    icon: "asterisk",
    lead: "Match a shape, such as any number or the end of a line.",
    topics: [
      {
        id: "regex-try",
        title: "Match a shape, not just a word",
        why: "A pattern describes what text looks like. A few small marks cover most of what you will need.",
        means: [
          { table: "regex-marks" },
          "The star in `*.txt` is not one of these patterns. That star belongs to the shell.",
        ],
        build: ["regex"],
      },
      {
        id: "regex-use",
        title: "Use a pattern in grep",
        why: "`grep -E` understands these marks. Put the pattern in single quotes so Zsh leaves it alone.",
        means: [
          "Try the pattern in the [tester](#regex-try) first, where you can see what it matches. Then use the same pattern in grep.",
        ],
        setup: "regex-file",
        examples: ["regex-or", "regex-digits"],
        build: ["grep"],
      },
    ],
  },
  examplesTab,
  {
    id: "index",
    label: "Look it up",
    icon: "book",
    title: "Look up a command or a flag",
    lead: "Every command in the guide links here. A flag sits under the command it belongs to, because the same letter can mean something else on another command.",
    topics: [],
  },
];
