// The eza tab: cards, tables, glossary rows, and the alias builder.
// Output was captured from eza 0.23.5 in the practice folder below, with its color codes (\x1b[...m) and icons.

export const ezaCards = {
  "eza-which": {
    title: "Prove the shell can see it",
    tags: "eza which version installed brew check",
    command: "which eza\neza --version",
    description: "Two lines you want to see: a path, then a version. If you get both, the install worked.",
    sample: {
      output:
        "/opt/homebrew/bin/eza\neza - A modern, maintained replacement for ls\nv0.23.5 [+git]\nhttps://github.com/eza-community/eza",
      read: "The first line is the program's path. `/opt/homebrew/bin` is an Apple Silicon Mac. An Intel Mac shows `/usr/local/bin`.\n`v0.23.5` is the version. Yours may be newer.\n`[+git]` means this copy can show Git status. You need that in step 4.\n`eza not found` means open a new tab and try again. Still missing? Run `brew install eza`.",
    },
  },
  "eza-practice": {
    title: "Make a small project to look at",
    tags: "eza practice folder playground setup notes-app",
    command:
      "mkdir -p ~/playground/notes-app/{src,docs,node_modules/pkg}\ncd ~/playground/notes-app\nprintf 'Buy milk\\nCall mom\\n' > notes.txt\nprintf '# Notes\\n' > README.md\nprintf 'console.log(\"hi\")\\n' > src/app.js\nprintf 'How to use it\\n' > docs/guide.md\nprintf 'node_modules/\\n' > .gitignore",
    description:
      "Every example on this page runs in this folder, so your screen should match the samples. Nothing outside `~/playground` changes.",
    sample: {
      output: "",
      read: "No output means the folders and files were made.\nThe braces in `{src,docs,node_modules/pkg}` make three folders in one go.\nRun `pwd`. It should end in `playground/notes-app`.",
    },
  },
  "eza-plain": {
    title: "List the folder",
    tags: "eza list names plain",
    command: "eza",
    description: "Same job as `ls`, with colors by file type. In a wide window the names sit side by side.",
    sample: {
      output:
        "\x1b[1;34mdocs\x1b[0m  \x1b[1;34mnode_modules\x1b[0m  notes.txt  \x1b[1;4;33mREADME.md\x1b[0m  \x1b[1;34msrc\x1b[0m",
      read: "Five names. Folders are bold blue. `README.md` is yellow and underlined, because eza marks the file you should read first.\n`.gitignore` is there too, but names that start with a dot stay hidden, just like `ls`.\nCapitals do not matter to the sort, so `README.md` sits between `notes.txt` and `src`.\nIn a narrow window the names stack in a column instead.",
    },
  },
  "eza-long": {
    title: "Add the details",
    tags: "eza long details size permissions date",
    command: "eza -lh",
    description:
      "`-l` is the long list. `-h` adds a **header row**, so you can see what each column is. Sizes are already easy to read without a flag.",
    sample: {
      output:
        "\x1b[4mPermissions\x1b[0m \x1b[4mSize\x1b[0m \x1b[4mUser\x1b[0m \x1b[4mDate Modified\x1b[0m \x1b[4mName\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m     \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m  \x1b[34m30 Dec 14:04\x1b[0m  \x1b[1;34mdocs\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m     \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m  \x1b[34m30 Dec 14:04\x1b[0m  \x1b[1;34mnode_modules\x1b[0m\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m    \x1b[32m18\x1b[0m \x1b[1;33mada\x1b[0m  \x1b[34m30 Dec 14:04\x1b[0m  notes.txt\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m     \x1b[32m8\x1b[0m \x1b[1;33mada\x1b[0m  \x1b[34m30 Dec 14:04\x1b[0m  \x1b[1;4;33mREADME.md\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m     \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m  \x1b[34m30 Dec 14:04\x1b[0m  \x1b[1;34msrc\x1b[0m",
      read: "`d` at the start is a folder. A dot at the start is a file. `ls` uses a dash there instead.\n`18` is the size of `notes.txt` in bytes. Bigger files read like `2.3k` or `4.1M`.\nA dash under Size means it is a folder. eza does not add up a folder unless you ask.\n`ada` is the owner. Yours is your username.",
    },
  },
  "eza-all": {
    title: "Show hidden files too",
    tags: "eza all hidden dotfiles gitignore",
    command: "eza -la",
    description:
      "`-a` adds names that start with a dot. This is the one to use when you are looking for `.zshrc` or `.gitignore`.",
    sample: {
      output:
        ".\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m \x1b[32m14\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m .gitignore\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mdocs\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mnode_modules\x1b[0m\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m \x1b[32m18\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m notes.txt\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m  \x1b[32m8\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;4;33mREADME.md\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34msrc\x1b[0m",
      read: "`.gitignore` is now in the list.\n`ls -a` also prints `.` and `..`. eza leaves them out. Type `-a` twice, as in `eza -laa`, if you want them.",
    },
  },
  "eza-lt-error": {
    title: "Make the classic mistake once",
    tags: "eza ls -lt error time field newest sort",
    command: "eza -lt",
    description:
      "`ls -lt` means newest first. In eza, `-t` asks **which date to show**, so it stops and waits for a word. See the error here so it does not surprise you later.",
    sample: {
      output:
        "\x1b[1m\x1b[31merror:\x1b[0m a value is required for '\x1b[33m--time <FIELD>\x1b[0m' but none was supplied\n  [possible values: \x1b[32mmodified\x1b[0m, \x1b[32mchanged\x1b[0m, \x1b[32maccessed\x1b[0m, \x1b[32mcreated\x1b[0m]\n\nFor more information, try '\x1b[1m--help\x1b[0m'.",
      read: "Nothing broke. eza did not list anything.\n`--time` is the long name of `-t`. It wants one of the four words in the brackets.\nTo sort by date, use `-s modified`. That is the next command.",
    },
  },
  "eza-newest": {
    title: "Sort by date the eza way",
    tags: "eza sort modified newest date recent",
    command: "eza -l -s modified",
    description:
      "`-s` means sort. The newest file lands at the **bottom**, right above your prompt. Add `-r` to flip it.",
    sample: {
      output:
        ".\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m  \x1b[32m8\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m28 Dec 09:00\x1b[0m \x1b[1;4;33mREADME.md\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mnode_modules\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34msrc\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mdocs\x1b[0m\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m \x1b[32m34\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m notes.txt",
      read: "Oldest at the top, newest at the bottom.\nIn this sample `README.md` was last changed two days earlier. You just made every file, so your order can differ.\nIn a long folder you do not have to scroll up to see what just changed.",
    },
  },
  "eza-pretty": {
    title: "Put folders first and turn on icons",
    tags: "eza group directories first icons nerd font ghostty",
    command: "eza -l --group-directories-first --icons=auto",
    description:
      "Folders move to the top. Each name gets a small icon. Ghostty has the icon font built in, so there is nothing to install.",
    sample: {
      output:
        "\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[34m\ue5ff \x1b[1mdocs\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[34m\ue5fa \x1b[1mnode_modules\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[34m\u{f08de} \x1b[1msrc\x1b[0m\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m \x1b[32m18\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \uf15c notes.txt\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m  \x1b[32m8\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[33m\u{f00ba} \x1b[1;4mREADME.md\x1b[0m",
      read: "The three folders come first now.\nThe small picture before each name is the icon. A folder, a text file, and a README each get their own.\n`auto` means icons appear on screen but not when you send the output into another command or a file.\nEmpty boxes instead of icons mean that terminal has no Nerd Font. Ghostty does.",
    },
  },
  "eza-git": {
    title: "See Git status in the list",
    tags: "eza git status staged modified new ignored column",
    command: "git init -q\ngit add notes.txt\nprintf 'Email the notes\\n' >> notes.txt\neza -l --git",
    description:
      "The first three lines make this folder a Git project, stage one file, then edit it again. The last line lists it with a Git column.",
    sample: {
      output:
        "\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[32mN\x1b[0m \x1b[1;34mdocs\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[2mI\x1b[0m \x1b[1;34mnode_modules\x1b[0m\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m \x1b[32m34\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[32mN\x1b[34mM\x1b[0m notes.txt\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m  \x1b[32m8\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[32mN\x1b[0m \x1b[1;4;33mREADME.md\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[32mN\x1b[0m \x1b[1;34msrc\x1b[0m",
      read: "Two characters sit before each name. The left one is staged. The right one is not staged yet.\n`NM` on `notes.txt`: a new file is staged, and you changed it again after that.\n`-N` is new and not added. `-I` is ignored, because `.gitignore` lists `node_modules/`.\n`--` would mean no changes. You see that after a commit.",
    },
  },
  "eza-tree": {
    title: "Draw the folder as a tree",
    tags: "eza tree level depth nested",
    command: "eza -T -L 2",
    description:
      "`-T` draws the tree. `-L 2` stops two levels down. Always give it a level in a folder you do not know, or it prints everything.",
    sample: {
      output:
        "\x1b[1;34m.\x1b[0m\n\x1b[1;90m├── \x1b[34mdocs\x1b[0m\n\x1b[1;90m│   └── \x1b[0mguide.md\n\x1b[1;90m├── \x1b[34mnode_modules\x1b[0m\n\x1b[1;90m│   └── \x1b[34mpkg\x1b[0m\n\x1b[1;90m├── \x1b[0mnotes.txt\n\x1b[1;90m├── \x1b[4;33mREADME.md\x1b[0m\n\x1b[1;90m└── \x1b[34msrc\x1b[0m\n\x1b[1;90m    └── \x1b[33mapp.js\x1b[0m",
      read: "The dot at the top is the folder you are in.\nEach step to the right is one folder deeper. `app.js` is inside `src`.",
    },
  },
  "eza-tree-clean": {
    title: "Hide the junk from the tree",
    tags: "eza tree git-ignore node_modules clean",
    command: "eza -T -L 2 --git-ignore",
    description:
      "`--git-ignore` skips everything your `.gitignore` lists. In a real project this is the difference between 20 lines and 20,000.",
    sample: {
      output:
        "\x1b[1;34m.\x1b[0m\n\x1b[1;90m├── \x1b[34mdocs\x1b[0m\n\x1b[1;90m│   └── \x1b[0mguide.md\n\x1b[1;90m├── \x1b[0mnotes.txt\n\x1b[1;90m├── \x1b[4;33mREADME.md\x1b[0m\n\x1b[1;90m└── \x1b[34msrc\x1b[0m\n\x1b[1;90m    └── \x1b[33mapp.js\x1b[0m",
      read: "`node_modules` is gone from the picture. It is still on disk.\nThe result is short enough to paste into a message when someone asks how a project is laid out.",
    },
  },
  "eza-ignore-glob": {
    title: "Hide names you choose",
    tags: "eza ignore glob pattern hide",
    command: "eza -T -L 2 -I 'node_modules|docs'",
    description:
      "`-I` (capital i) hides names that match. Separate them with a bar. Keep the quotes, or Zsh reads the bar as a pipe.",
  },
  "eza-biggest": {
    title: "Find what is taking up space",
    tags: "eza total size biggest largest folders disk",
    command: "eza -l --total-size -s size -r",
    description:
      "`--total-size` adds up each folder. `-s size` sorts by size. `-r` puts the largest on top. It has to read every file, so it is slow on a huge folder.",
    sample: {
      output:
        ".\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m \x1b[32m34\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m notes.txt\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m \x1b[32m18\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34msrc\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m \x1b[32m14\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mdocs\x1b[0m\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m  \x1b[32m8\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m28 Dec 09:00\x1b[0m \x1b[1;4;33mREADME.md\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[32m0\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mnode_modules\x1b[0m",
      read: "Folders have a number now instead of a dash. `src` holds 18 bytes in total.\n`notes.txt` is on top because `-r` flipped the order to largest first.",
    },
  },
  "eza-only-dirs": {
    title: "List only the folders",
    tags: "eza only dirs directories files filter",
    command: "eza -lD",
    description: "`-D` keeps folders. `-f` keeps files. Use one or the other.",
    sample: {
      output:
        "\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mdocs\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34mnode_modules\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;34msrc\x1b[0m",
      read: "Only the three folders. `eza -lf` would show `notes.txt` and `README.md` instead.",
    },
  },
  "eza-relative": {
    title: "Show ages instead of dates",
    tags: "eza time style relative age ago",
    command: "eza -l --time-style=relative",
    description: "The date column reads like `2 days` or `4 weeks`. Handy when you only care how old something is.",
  },
  "eza-code": {
    title: "Count the lines of code in a project",
    tags: "eza code lines language summary loc",
    command: "eza --code",
    description: "Prints a summary by language instead of a list of files. It skips what `.gitignore` lists.",
  },
  "eza-alias-check": {
    title: "Check that they stuck",
    tags: "eza alias reload source whence check ll",
    command: "source ~/.zshrc\nwhence -v ll\nll",
    description:
      "Reload this tab, ask Zsh what `ll` means, then use it. Other open tabs need their own `source ~/.zshrc`.",
    sample: {
      output:
        "ll is an alias for eza -l --group-directories-first --icons=auto --git\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[32mN\x1b[0m \x1b[34m\ue5ff \x1b[1mdocs\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[2mI\x1b[0m \x1b[34m\ue5fa \x1b[1mnode_modules\x1b[0m\n\x1b[1;34md\x1b[33mr\x1b[31mw\x1b[32mx\x1b[0m\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[33mr\x1b[1;90m-\x1b[0m\x1b[32mx\x1b[0m  \x1b[1;90m-\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[32mN\x1b[0m \x1b[34m\u{f08de} \x1b[1msrc\x1b[0m\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m \x1b[32m34\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[32mN\x1b[34mM\x1b[0m \uf15c notes.txt\n.\x1b[1;33mr\x1b[31mw\x1b[90m-\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m\x1b[33mr\x1b[1;90m--\x1b[0m  \x1b[32m8\x1b[0m \x1b[1;33mada\x1b[0m \x1b[34m30 Dec 14:04\x1b[0m \x1b[1;90m-\x1b[0m\x1b[32mN\x1b[0m \x1b[33m\u{f00ba} \x1b[1;4mREADME.md\x1b[0m",
      read: "The first line is Zsh telling you what `ll` runs. The rest is `ll` running.\nIf the first line says `ls -lah`, an older `ll` sits lower in `~/.zshrc`. The last one wins. Delete the old line, or move the eza lines below it.\n`ll not found` means the lines were not saved.",
    },
  },
  "eza-bypass": {
    title: "Reach the real ls when you need it",
    tags: "eza alias bypass command ls backslash original",
    command: "command ls -lt",
    description:
      "`command` skips aliases for one line. `\\ls` does the same thing. You need this only if you replaced `ls` with eza.",
  },
};

export const ezaTables = {
  "eza-habits": {
    headers: ["What you type with ls", "What eza does with it", "Type this instead"],
    rows: [
      {
        tags: "eza ls lah human readable header",
        cells: [
          "`ls -lah`",
          "Works. But `-h` means header row, not readable sizes. Sizes are always readable",
          "`eza -la`",
        ],
      },
      {
        tags: "eza ls lt newest first time sort",
        cells: ["`ls -lt`", "Stops with an error. `-t` picks which date to show", "`eza -l -s modified -r`"],
      },
      {
        tags: "eza ls ltr newest last",
        cells: ["`ls -ltr`", "Stops with an error, for the same reason", "`eza -l -s modified`"],
      },
      {
        tags: "eza ls lS size largest sort blocksize",
        cells: ["`ls -lS`", "Runs, but does not sort. `-S` adds a disk-block column", "`eza -l -s size -r`"],
      },
      { tags: "eza ls lR recursive tree", cells: ["`ls -lR`", "Works", "`eza -T` is easier to read"] },
    ],
  },
};

export const ezaGlossary = [
  [
    "eza",
    "command",
    "A newer ls. Lists a folder with colors, icons, Git status, and a tree view.",
    "You want to read a folder quickly. Install it with brew install eza.",
  ],
  [
    "eza -l",
    "flag",
    "Long list: permissions, size, owner, date, name. Sizes are readable without another flag.",
    "You need more than the name.",
  ],
  [
    "eza -a",
    "flag",
    "Include names that start with a dot. Twice, as in -aa, also adds . and ..",
    "You are looking for a hidden file.",
  ],
  [
    "eza -h",
    "flag",
    "Add a header row that names each column. It does not mean readable sizes, as it does in ls.",
    "You forget which column is which.",
  ],
  [
    "eza -T",
    "flag",
    "Draw the folder and its subfolders as a tree.",
    "You want to see how a project is laid out. Pair it with -L.",
  ],
  ["eza -L", "flag", "Stop the tree after this many levels, as in -L 2.", "The tree is too long."],
  [
    "eza -s",
    "flag",
    "Sort by a field: name, size, modified, extension, and more. Newest and largest come last.",
    "You want recent or big files. Add -r to put them first.",
  ],
  ["eza -r", "flag", "Reverse the sort order.", "You want the largest or newest at the top."],
  [
    "eza -t",
    "flag",
    "Choose which date to show: modified, changed, accessed, or created. It does not sort.",
    "You want the created date in the list, as in eza -l -t created.",
  ],
  ["eza -D", "flag", "List only folders.", "The files are in the way."],
  [
    "eza -I",
    "flag",
    "Hide names that match, separated by a bar and wrapped in quotes.",
    "One noisy folder is filling the screen.",
  ],
  [
    "eza --git",
    "flag",
    "Add a two-letter Git column to the long list. Left is staged, right is not staged.",
    "You want to see what changed without running git status.",
  ],
  ["eza --git-ignore", "flag", "Skip everything .gitignore lists.", "node_modules or build output is filling a tree."],
  [
    "eza --icons=auto",
    "flag",
    "Show an icon by each name on screen, but not when the output goes into another command.",
    "Your terminal has a Nerd Font. Ghostty does.",
  ],
  ["eza --group-directories-first", "flag", "List folders before files.", "You want folders together at the top."],
  [
    "eza --total-size",
    "flag",
    "Add up what is inside each folder. Slow on a huge folder.",
    "You are looking for what is using the space.",
  ],
];

// ---- alias builder -------------------------------------------------------

const LOOK = "--group-directories-first --icons=auto";

export const ezaAliases = [
  {
    key: "ll",
    line: `alias ll='eza -l ${LOOK} --git'`,
    title: "ll",
    sub: "Your everyday list, with Git status",
    on: true,
  },
  { key: "la", line: `alias la='eza -la ${LOOK} --git'`, title: "la", sub: "The same, plus hidden files", on: true },
  { key: "l", line: `alias l='eza -1 ${LOOK}'`, title: "l", sub: "Names only, one per line", on: true },
  {
    key: "lt",
    line: `alias lt='eza -T -L 2 ${LOOK} --git-ignore'`,
    title: "lt",
    sub: "Two-level tree, junk hidden",
    on: true,
  },
  {
    key: "lnew",
    line: "alias lnew='eza -l -s modified --icons=auto'",
    title: "lnew",
    sub: "Newest file last, next to your prompt",
    on: true,
  },
  {
    key: "lbig",
    line: "alias lbig='eza -l --total-size -s size -r --icons=auto'",
    title: "lbig",
    sub: "Largest first, folders added up",
    on: true,
  },
  { key: "ldir", line: "alias ldir='eza -lD --icons=auto'", title: "ldir", sub: "Folders only", on: false },
  {
    key: "cl",
    line: `cl() { cd "$1" && eza ${LOOK}; }`,
    title: "cl folder",
    sub: "Step into a folder and list it",
    on: true,
  },
  { key: "ls", line: `alias ls='eza ${LOOK}'`, title: "ls", sub: "Replace ls itself. Read the note first", on: false },
];

export function buildEzaAliases(selected, mode) {
  const lines = ezaAliases.filter((a) => selected.has(a.key)).map((a) => a.line);
  if (!lines.length) return "# Pick at least one alias above.";
  const block = ["# --- eza ---", ...lines].join("\n");
  return mode === "save" ? `cat >> ~/.zshrc <<'EOF'\n\n${block}\nEOF` : block;
}

// Goes into the startup-file builder in Setup. Skips itself on a machine without eza.
export const ezaZshrcBlock = [
  "# --- eza listings (replaces ll and la when eza is installed) ---",
  "if command -v eza >/dev/null; then",
  ...ezaAliases.filter((a) => a.on).map((a) => "  " + a.line),
  "fi",
].join("\n");
