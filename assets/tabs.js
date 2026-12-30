// The shape of the guide: which tabs exist, the sections in each, and the order of the commands in a section.
// Sections are called steps in the code. The Examples tab lives in examples.js.
//
// Blocks inside a section:
//   { do: "card-id" }        a command to run now
//   { watch: "card-id" }     a trap worth knowing at this point
//   { note: "text" }         one short aside
//   { table: "table-id" }    reference table
//   { builder: "name" }      interactive builder (see builders.js)
//   { tree: [...] }          folder diagram
//   { more: ["card-id"] }    kept folded until you need it

import { examplesTab } from "./examples.js";

export const tabs = [
  {
    id: "basics",
    label: "Basics",
    icon: "terminal",
    title: "Get around in the terminal",
    lead: "Copy a line, press Enter, and check your screen against the sample. By the end you can move around, make files, stop a program, and look up any flag.",
    steps: [
      {
        id: "start",
        title: "Find out where you are",
        why: "Zsh runs the line you type. Ghostty is only the window around it. These three commands look and change nothing, so they are safe to run anywhere.",
        blocks: [
          {
            note: "In each dark box, the line after `%` is the command and the lines below it are what prints. Copy leaves the `%` out. The boxes use Ghostty's default colors, so a theme will look different.",
          },
          { do: "gotcha-prompt" },
          { do: "which-shell" },
          { do: "pwd-where" },
          { do: "ls-here" },
          { watch: "gotcha-quiet" },
        ],
      },
      {
        id: "marks",
        title: "Read `%`, `$`, and `#`",
        why: "Each mark changes meaning with its position. **At the far left of your screen, it is the prompt: do not type it. Anywhere later in the line, it is part of the command: type it.**",
        blocks: [
          { table: "marks-left", title: "At the far left: do not type it" },
          { watch: "mark-pasted" },
          { watch: "mark-root" },
          { table: "marks-inside", title: "Inside a command or a file: it belongs there" },
          { do: "mark-dollar" },
        ],
      },
      {
        id: "first-commands",
        title: "Make a folder and work in it",
        why: "Make a scratch folder first. Everything you try in this tab can live there, away from your real files.",
        blocks: [
          { do: "mkdir-playground" },
          { do: "touch-empty" },
          { do: "nano-edit" },
          { do: "cd-home" },
          { do: "trick-cd-dash" },
          { watch: "gotcha-rm" },
          { subhead: "Need a different command? Build it here" },
          { builder: "starter" },
          { more: ["open-app", "gotcha-spaces", "gotcha-dotfiles", "gotcha-home"] },
        ],
      },
      {
        id: "echo-printf",
        title: "Print text with `echo` or `printf`",
        why: "Use `echo` for one plain line. Use `printf` for several lines, or when the text has to come out exactly as written.",
        blocks: [
          { do: "echo-printf-try" },
          { table: "echo-printf-pick", title: "Which one to use" },
          { watch: "printf-newline" },
        ],
      },
      {
        id: "files",
        title: "Send text where you want it",
        why: "A command can print to the screen, into a file, or into another command. That is what `>`, `>>`, and `|` are for.",
        blocks: [
          { do: "pipe-redirect" },
          { do: "clipboard-pipe" },
          { watch: "gotcha-paste" },
          { more: ["last-arg", "zsh-globs"] },
        ],
      },
      {
        id: "decode-flags",
        title: "Read any command you are given",
        why: "Every command has the same shape: the `command`, then `-flags` that change how it behaves, then a `target` such as a file or a URL. One dash takes single letters and they combine, so `ls -lah` is `ls -l -a -h`. Two dashes take a whole word.",
        blocks: [
          { do: "decode-man" },
          { watch: "gotcha-flags" },
          { table: "decode-flags-2" },
          { table: "decode-flags-1" },
          { more: ["decode-help", "trick-help"] },
        ],
      },
      {
        id: "mac-swaps",
        title: "Use a Linux tutorial on your Mac",
        why: "Many tutorials assume Linux. Most commands are the same. These are the ones that are not.",
        blocks: [{ table: "mac-translate" }],
      },
      {
        id: "filesystem",
        title: "Learn which folders are yours",
        why: "`/` is the top of the disk, and every path starts there. Your files are in `~`, which is `/Users/yourname`. Pick a folder to see what it holds and whether to leave it alone.",
        blocks: [
          { builder: "fs" },
          {
            note: "`/etc`, `/var`, and `/tmp` are shortcuts into `/private`. USB sticks and other disks show up in `/Volumes`.",
          },
        ],
      },
      {
        id: "processes",
        title: "Stop a program that will not stop",
        why: "If it is in front of you, Ctrl+C closes it. `kill` is for a program you looked up by number, and only one you started.",
        blocks: [
          { watch: "gotcha-ctrl-c" },
          { do: "ps-you" },
          { do: "jobs-tab" },
          { subhead: "Look, then stop only what you started" },
          { builder: "process" },
        ],
      },
      {
        id: "shortcuts",
        title: "Type less",
        why: "Tab and Ctrl+R save more time than any flag. Learn those two first, then pick up the rest as you need them.",
        blocks: [{ do: "trick-tab" }, { do: "trick-history" }, { table: "shortcuts-2" }, { table: "shortcuts-1" }],
      },
    ],
  },
  {
    id: "setup",
    label: "Setup",
    icon: "tune",
    title: "Make the terminal yours",
    lead: "Anything you only type is gone when the tab closes. In this tab you install tools, back up your startup file, and save the settings and nicknames you want to keep.",
    steps: [
      {
        id: "bottom-brew",
        title: "Install tools with Homebrew",
        why: "Homebrew is how a Mac installs command-line tools. Following a tutorial that says `apt`? Use `brew` instead. [More swaps like that](#mac-swaps).",
        blocks: [
          { do: "brew-install" },
          { do: "brew-upgrades" },
          { do: "brew-update" },
          { note: "Installed `eza` too? It has [its own tab](#eza), with a set of aliases ready to save." },
          { more: ["brew-audit", "brew-bundle", "btm-modes"] },
          { table: "bottom-brew", title: "Keys inside bottom (btm)" },
        ],
      },
      {
        id: "config-files",
        title: "Find your config files and back them up",
        why: "Zsh reads hidden files in your home folder. Copy `.zshrc` before you change it, so a bad edit is a one-line fix.",
        blocks: [
          { do: "cfg-list-all" },
          { do: "cfg-backup" },
          { table: "config-files" },
          { more: ["cfg-finder", "cfg-find-setting"] },
        ],
      },
      {
        id: "zshrc-builder",
        title: "Build your startup file",
        why: "`~/.zshrc` runs every time a tab opens. Pick what you want, copy it, and paste it at the bottom of that file. `open -e ~/.zshrc` opens it.",
        blocks: [
          { builder: "zshrc" },
          { do: "zshrc-check" },
          { do: "zshrc-source" },
          { do: "zshrc-try" },
          { more: ["gotcha-temp"] },
        ],
      },
      {
        id: "aliases",
        title: "Give long commands a nickname",
        why: "An **alias** is a short name you teach Zsh. No spaces around the `=`. It lives in the shell, not in Ghostty, so it works in any terminal.",
        blocks: [
          { do: "alias-syntax" },
          { builder: "alias" },
          { do: "alias-find-all" },
          { do: "alias-dedicated-file" },
          {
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
            label: "Ideas worth stealing",
          },
        ],
      },
      {
        id: "tab-or-arrow",
        title: "Tab or right arrow",
        why: "Tab finishes names. The right arrow accepts the gray text ahead of your cursor. If Tab seems to do nothing, you are probably looking at gray text.",
        blocks: [{ table: "tab-or-arrow" }, { do: "gray-install" }, { do: "tab-accept" }],
      },
      {
        id: "zsh-power",
        title: "Make Tab and history smarter",
        why: "Paste these into `~/.zshrc`, then run `source ~/.zshrc`. If you kept history on in the startup-file builder, you already have the first two.",
        blocks: [{ do: "zsh-history-opts" }, { do: "zsh-case-comp" }, { more: ["zsh-autocd", "zsh-autosuggest-tip"] }],
      },
    ],
  },
  {
    id: "eza",
    label: "eza",
    icon: "tree",
    title: "Replace `ls` with something you can read",
    lead: "eza lists a folder with colors, icons, Git status, and a tree view. Try it on a small practice project, learn the three places it differs from `ls`, then save the good parts as short aliases.",
    steps: [
      {
        id: "eza-start",
        title: "Check the install and make a practice folder",
        why: "You already ran `brew install eza`. Confirm it, then make a tiny project so your screen matches the samples here.",
        blocks: [{ do: "eza-which" }, { do: "eza-practice" }],
      },
      {
        id: "eza-list",
        title: "Read a folder",
        why: "Three commands cover most days: names, details, and details with hidden files.",
        blocks: [{ do: "eza-plain" }, { do: "eza-long" }, { do: "eza-all" }],
      },
      {
        id: "eza-habits",
        title: "Unlearn three `ls` habits",
        why: "Most `ls` flags carry over. `-h`, `-t`, and `-S` do not. They exist in eza but mean something else.",
        blocks: [{ table: "eza-habits" }, { do: "eza-lt-error" }, { do: "eza-newest" }],
      },
      {
        id: "eza-better",
        title: "Turn on the parts `ls` does not have",
        why: "Folders first, icons, and a Git column are the reason to switch. They are long to type, which is what the aliases at the end are for.",
        blocks: [{ do: "eza-pretty" }, { do: "eza-git" }],
      },
      {
        id: "eza-tree",
        title: "See a whole project at once",
        why: "The tree view shows what is inside each folder without stepping into it.",
        blocks: [{ do: "eza-tree" }, { do: "eza-tree-clean" }, { more: ["eza-ignore-glob"] }],
      },
      {
        id: "eza-find",
        title: "Answer a question about a folder",
        why: "What is big? Which folders are here? Sorting and filtering get you there without opening Finder.",
        blocks: [{ do: "eza-biggest" }, { do: "eza-only-dirs" }, { more: ["eza-relative", "eza-code"] }],
      },
      {
        id: "eza-aliases",
        title: "Save the good ones as aliases",
        why: "Pick the names you will use. Back up first, then paste the block once. It adds the lines to the bottom of `~/.zshrc`.",
        blocks: [
          { do: "cfg-backup" },
          { builder: "eza" },
          {
            note: "**Should you alias `ls` itself?** I would leave it alone at first. Many guides, this one included, use `ls -lt`, and that stops with an error once `ls` means eza. `ll`, `la`, and `lt` give you everything without that problem. Scripts are not affected either way, because they do not read your aliases.",
          },
          { do: "eza-alias-check" },
          { more: ["eza-bypass"] },
        ],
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
    title: "Save your work and share it",
    lead: "Local is the folder on your computer. Remote is the copy on the internet. Make a project, save snapshots, send them up, and undo mistakes safely.",
    steps: [
      {
        id: "git-setup",
        title: "Tell Git who you are",
        why: "Git stamps every commit with a name and an email. Set them once per computer. `--global` means every project uses them.",
        blocks: [
          { do: "git-identity" },
          { do: "git-default-branch" },
          { do: "git-config-list" },
          {
            note: "The email shows on every commit you push. In GitHub's email settings you can choose a private noreply address and use that here instead.",
          },
        ],
      },
      {
        id: "git-clone",
        title: "Get a project folder",
        why: "Download one that exists with `git clone`, or start your own with `git init`. The rest of this tab uses the `notes` project you make here.",
        blocks: [
          { do: "git-clone-real" },
          { do: "git-remote-v" },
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
          { do: "git-init" },
          { subhead: "Cloning something else? Fill this in" },
          { builder: "git" },
          { more: ["git-log-oneline"] },
        ],
      },
      {
        id: "git-save",
        title: "Save a snapshot",
        why: "Saving takes two steps. `git add` picks what goes in. `git commit` saves it as one snapshot, on your computer only. Run these inside `~/code/ada/notes`.",
        blocks: [
          { do: "git-status-untracked" },
          { do: "git-add-file" },
          { do: "git-commit" },
          { do: "git-diff" },
          { do: "git-diff-staged" },
          { note: "Lost track? Run `git status`. It names the files in each place and tells you the next command." },
          { table: "git-save" },
          { more: ["git-add-all", "git-log-full"] },
        ],
      },
      {
        id: "git-sync",
        title: "Send and receive",
        why: "`git push` sends your commits to the internet copy. `git pull` brings other people's commits to you. `origin` is the usual name for that copy.",
        blocks: [
          {
            note: "GitHub does not accept your account password in the terminal. Sign in once with `gh auth login`, from GitHub's command-line tool `gh`, or set up an SSH key.",
          },
          { do: "git-push-first" },
          { do: "git-status-ahead" },
          { do: "git-push" },
          { do: "git-fetch-status" },
          { do: "git-pull" },
          { more: ["git-pull-diverged", "git-conflict"], label: "When it refuses" },
        ],
      },
      {
        id: "git-branch",
        title: "Try an idea on a branch",
        why: "A branch is a separate line of commits. `main` stays as it was until you merge the idea in. Commit before you switch.",
        blocks: [
          { do: "git-switch-new" },
          { do: "git-branch-list" },
          { do: "git-switch-back" },
          { do: "git-merge" },
          { do: "git-branch-delete" },
          { more: ["git-switch-blocked"], label: "When it refuses" },
        ],
      },
      {
        id: "git-undo",
        title: "Undo a mistake safely",
        why: "Do not run these in order. Find your mistake in the table, then use that one undo.",
        blocks: [
          { table: "git-undo" },
          {
            note: "`git reset --hard` and `git push --force` throw work away. Skip them until you know exactly what they delete.",
          },
          {
            more: ["git-restore", "git-restore-staged", "git-amend", "git-revert", "git-stash", "git-ignore"],
            label: "Each undo, with its output",
          },
        ],
      },
    ],
  },
  {
    id: "curl",
    label: "curl",
    icon: "cloud",
    title: "Ask the web from the terminal",
    lead: "curl asks a web address for something and prints the answer. Start with a plain page, check a status, save a file, then build a request that sends data.",
    steps: [
      {
        id: "curl-ask",
        title: "Fetch a page and check its status",
        why: "The page is one answer. The status is another: 200 means OK, and 404 means not found.",
        blocks: [
          { do: "curl-first" },
          { do: "curl-headers" },
          { do: "curl-timing" },
          {
            note: "Capital letters are different flags. `-I` asks for the headers only. `-i` prints the headers and then the page. `-O` and `-o` differ too.",
          },
        ],
      },
      {
        id: "curl-save",
        title: "Save a file or tidy up JSON",
        why: "Use `-O` when you want the answer on disk. Pipe it into a formatter when it comes back as one long line.",
        blocks: [{ do: "curl-download" }, { do: "curl-pretty" }],
      },
      {
        id: "curl-send",
        title: "Build a request that sends data",
        why: "Start from the filled-in example. It posts to httpbin.org, a test site that echoes back what you send.",
        blocks: [{ builder: "curl" }],
      },
    ],
  },
  {
    id: "grep",
    label: "grep",
    icon: "search",
    title: "Find the line you are looking for",
    lead: "grep prints only the lines that contain the word you asked for. Write a small file, search it, then search a whole folder.",
    steps: [
      {
        id: "grep-first",
        title: "Search one file",
        why: "Do this inside your practice folder. The first command writes a small `notes.txt`, replacing one that is already there.",
        blocks: [
          {
            note: "Matches show in red once color is on. The [startup file](#zshrc-builder) turns it on for you, or type `grep --color=auto`.",
          },
          { do: "grep-one-file" },
          { do: "grep-no-match" },
        ],
      },
      {
        id: "grep-folders",
        title: "Search a whole folder",
        why: "`-r` walks every file in a folder. `-C` shows the lines around a match, so you can tell what it is about.",
        blocks: [{ do: "grep-folder" }, { do: "grep-context" }, { do: "grep-include" }],
      },
      {
        id: "grep-build",
        title: "Build your own search",
        why: "Turn flags on and off and watch the command and its output change.",
        blocks: [{ builder: "grep" }, { do: "grep-pipe" }],
      },
    ],
  },
  {
    id: "regex",
    label: "Regex",
    icon: "asterisk",
    title: "Match a shape, not just a word",
    lead: "A pattern describes what text looks like. Eight small marks cover most of what you will need. Try them in the tester, then use them in grep.",
    steps: [
      {
        id: "regex-try",
        title: "Try each pattern",
        why: "Tap the patterns from left to right. The highlighted part of a line is what matched.",
        blocks: [{ builder: "regex" }],
      },
      {
        id: "regex-use",
        title: "Use a pattern in grep",
        why: "`grep -E` understands the same marks. Put the pattern in single quotes so Zsh leaves it alone.",
        blocks: [
          { do: "regex-file" },
          { do: "regex-or" },
          { do: "regex-digits" },
          {
            note: "The star in `*.txt` is not one of these patterns. That star belongs to the shell. In a pattern, a dot is any character, and a real dot needs a backslash.",
          },
        ],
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
    steps: [],
  },
];
