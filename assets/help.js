// The front page: explain a command, pick a job, or match what is on your screen.

export const helpTab = {
  id: "help",
  label: "Help me",
  icon: "help",
  title: "What do you need to do?",
  lead: "Pick a job, paste a command you were given, or match the message on your screen. You can start anywhere. No page depends on another.",
  topics: [
    {
      id: "explain",
      title: "Explain a command",
      why: "Paste one from a tutorial or a coworker and read each piece before you run it. Nothing runs here, and what you paste stays in this browser.",
      build: ["explain"],
    },
    {
      id: "fix",
      title: "Something went wrong",
      why: "Find the words on your screen.",
      means: [{ table: "trouble" }],
    },
  ],
};

const row = (tags, ...cells) => ({ tags, cells });

export const helpTables = {
  trouble: {
    headers: ["You see", "What it means", "What to do"],
    rows: [
      row(
        "error not installed typo missing",
        "`command not found`",
        "Zsh does not know that name. It is misspelled, not installed, or an alias that was not saved.",
        "Check the spelling, then [install it](#bottom-brew) or [check your aliases](#aliases). If the name is `$` or `#`, you [copied a prompt](#marks).",
      ),
      row(
        "error missing file folder path",
        "`no such file or directory`",
        "Nothing has that name in the place you named.",
        "Run `pwd` and `ls` to [see where you are](#start). Quote a name that has a space in it.",
      ),
      row(
        "error denied script chmod sudo",
        "`permission denied`",
        "You are not allowed to change that file, or it is a script that is not marked as a program.",
        "For your own script, run `chmod +x` and its name. For a system file, [check whose folder it is](#filesystem) before you reach for `sudo`.",
      ),
      row(
        "error glob star question mark url quotes",
        "`no matches found`",
        "Zsh read a `*` or a `?` as a file pattern and found no file that fits. Web addresses with a `?` set this off.",
        "Put the word or the address in single quotes.",
      ),
      row(
        "stuck waiting quote unfinished",
        "`quote>` or `dquote>`",
        "A quote was opened and never closed, so Zsh is waiting for the rest.",
        "Press {{Ctrl}}+{{C}} and type the line again with both quotes.",
      ),
      row(
        "error flag illegal invalid option linux",
        "`illegal option` or `invalid option`",
        "That command does not have the flag you gave it. The tutorial may be for Linux.",
        "Look at the [Mac swaps](#mac-swaps), or [look the flag up](#decode-flags).",
      ),
      row(
        "stuck frozen hang hung running",
        "No prompt, and typing does nothing",
        "The last command is still running, or it is waiting for you to type something.",
        "Wait, or press {{Ctrl}}+{{C}}. [More ways to stop it](#processes).",
      ),
      row(
        "stuck pager less man git log end colon quit exit vim editor",
        "A full screen of text that will not close",
        "You are inside a reader or an editor. A `:` or `(END)` at the bottom means the reader.",
        "In a reader, press {{q}}. In `nano`, press {{Ctrl}}+{{X}}. In `vim`, press {{Esc}}, type `:q!`, and press {{Enter}}. That leaves without saving.",
      ),
      row(
        "nothing blank silent quiet output",
        "Nothing at all, then a new prompt",
        "It probably worked. Many commands print only when something fails.",
        "Run `echo $?` right after. `0` [means it worked](#start).",
      ),
      row(
        "percent highlighted end newline",
        "A highlighted `%` after the output",
        "The text ended without a line break. Zsh adds the mark to tell you.",
        "Ignore it, or [add `\\n`](#echo-printf) if you wrote the text.",
      ),
      row(
        "root hash administrator prompt",
        "Your prompt ends in `#`",
        "You are the administrator, and commands can change system files.",
        "Type `exit`. [What the marks mean](#marks).",
      ),
      row(
        "git error repository init clone",
        "`fatal: not a git repository`",
        "You are not inside a Git project.",
        "`cd` into the project folder, or [make one](#git-clone).",
      ),
      row(
        "git error push rejected fetch first",
        "`! [rejected]` after `git push`",
        "The internet copy has commits you do not have.",
        "Run `git pull`, then push again. [If the pull refuses](#git-sync).",
      ),
      row(
        "git error switch overwritten checkout",
        "`Your local changes ... would be overwritten`",
        "Git stopped to protect an edit you have not committed.",
        "Commit the edit or [put it aside](#git-undo) with `git stash`.",
      ),
      row(
        "git merge conflict both modified markers",
        "`CONFLICT` after a pull or a merge",
        "Both sides changed the same lines, and Git needs you to choose.",
        "[Fix the files it names](#git-sync), or run `git merge --abort` to back out.",
      ),
    ],
  },
  "regex-marks": {
    headers: ["Mark", "What it means", "Example"],
    rows: [
      row("or bar either", "`|`", "Or.", "`error|timeout` matches a line with either word"),
      row("start line caret", "`^`", "The start of the line.", "`^Buy` matches `Buy milk`"),
      row("end line dollar", "`$`", "The end of the line.", "`milk$` matches `out of milk`"),
      row("any character dot", "`.`", "Any one character.", "`e.r` matches `err` and `eXr`"),
      row("set brackets digits", "`[ ]`", "Any one character from this set.", "`[0-9]` matches one digit"),
      row("one or more plus", "`+`", "One or more of the thing before it.", "`[0-9]+` matches `404`"),
      row("optional question", "`?`", "The thing before it is optional.", "`colou?r` matches `color` and `colour`"),
      row(
        "escape backslash literal dot",
        "`\\`",
        "Treat the next mark as an ordinary character.",
        "`notes\\.txt` matches a real dot",
      ),
    ],
  },
};

// Cards that exist to give a page its own practice files.
export const helpCards = {
  "git-practice": {
    title: "Make a practice project with one commit",
    tags: "git practice project setup init commit",
    command: `mkdir -p ~/playground/git-practice && cd ~/playground/git-practice
git init -b main
printf 'Buy milk\\nCall mom\\n' > notes.txt
git add notes.txt
git commit -m "Add shopping list"`,
    description:
      "A throwaway project to break. Git needs [your name and email](#git-setup) before the last line works. Delete the folder in Finder when you are done.",
  },
};
