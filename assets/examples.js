// The Examples tab: small jobs done by stringing commands together.
// Same card shape as lessons.js, plus parts: [[piece of the command, what it does], ...].

export const exampleCards = {
  "ex-practice": {
    title: "Make a practice folder with real-looking files",
    tags: "example practice notes csv tickets setup",
    command: `mkdir -p ~/playground/work && cd ~/playground/work
printf 'Kickoff notes\\nTODO @dana send the budget\\nTODO @sam book the room\\n' > monday.md
printf 'Review notes\\nTODO @dana reply to legal\\n' > tuesday.md
printf 'id,team,status\\n101,billing,open\\n102,search,closed\\n103,billing,open\\n104,search,open\\n105,billing,closed\\n' > tickets.csv
ls`,
    description:
      "Two sets of meeting notes and one small spreadsheet. The examples use these files, so your screen should match the samples.",
    sample: {
      output: "monday.md\ntickets.csv\ntuesday.md",
      read: "`mkdir` and `printf` print nothing. The three names come from `ls`.\nRunning this again puts the three files back the way they started.",
    },
  },

  // ---- to-dos ----
  "ex-todo-list": {
    title: "List every to-do in your notes",
    tags: "example todo tasks meeting notes action items grep",
    command: `cd ~/playground/work
grep -rn 'TODO' --include='*.md' .`,
    description:
      "Write `TODO` in front of anything you owe someone, in any notes file. One search then finds them all. Swap the `.` for a folder such as `~/notes` to search your own.",
    sample: {
      output: `./monday.md:2:TODO @dana send the budget
./monday.md:3:TODO @sam book the room
./tuesday.md:2:TODO @dana reply to legal`,
      read: "Each line is the file, the line number, and the to-do.\nThe order of the files can differ on your computer.",
    },
  },
  "ex-todo-count": {
    title: "Count to-dos per person",
    tags: "example todo tasks owner workload count sort uniq",
    command: "grep -rh 'TODO' --include='*.md' . | grep -o '@[a-z]*' | sort | uniq -c | sort -rn",
    description: "See who is carrying the most before you hand out more work.",
    parts: [
      ["grep -rh 'TODO' --include='*.md' .", "Finds the to-do lines. `-h` leaves the filenames off."],
      ["grep -o '@[a-z]*'", "Keeps only the name from each line."],
      ["sort", "Puts the same names next to each other. `uniq` needs that."],
      ["uniq -c", "Folds repeats into one line, with a count in front."],
      ["sort -rn", "Puts the biggest number first."],
    ],
    sample: {
      output: "   2 @dana\n   1 @sam",
      read: "Dana has two open to-dos and Sam has one. The spacing before the numbers can differ.\n`sort | uniq -c | sort -rn` counts anything you can get onto separate lines, so it is worth remembering as one unit.",
    },
  },
  "ex-todo-send": {
    title: "Copy one person's list so you can send it",
    tags: "example todo tasks clipboard pbcopy message follow up",
    command: "grep -rh 'TODO @dana' --include='*.md' . | pbcopy",
    description:
      "Run it, then press {{Cmd}}+{{V}} in an email or a chat. `pbcopy` is Mac only. Leave off `| pbcopy` to read the list first.",
    sample: {
      output: "",
      read: "The lines went to the clipboard instead of the screen.\nPasting gives you Dana's two to-dos, one per line.",
    },
  },

  // ---- work log ----
  "ex-log-did": {
    title: "Log what you finished in one line",
    tags: "example work log journal done function date",
    command: `did() { printf '%s  %s\\n' "$(date '+%Y-%m-%d %H:%M')" "$*" >> ~/worklog.txt; }
did "Sent the budget"
did "Closed ticket 102"
tail -n 2 ~/worklog.txt`,
    description:
      "The first line teaches Zsh a new command called `did`. Use it whenever you finish something. To keep it for new tabs, paste that first line at the bottom of `~/.zshrc`.",
    parts: [
      ["did() { ...; }", "Names a small function, so one word runs everything inside the braces."],
      ["$(date '+%Y-%m-%d %H:%M')", "Runs `date` first and drops its answer into the line."],
      ["$*", "Everything you typed after `did`."],
      [">> ~/worklog.txt", "Adds the line to the end of the file. Nothing already there is lost."],
    ],
    sample: {
      output: "2026-03-10 09:42  Sent the budget\n2026-03-10 11:15  Closed ticket 102",
      read: "`did` prints nothing. These lines are `tail` showing the last two lines of the file.\nYour dates will be today's.",
    },
  },
  "ex-log-today": {
    title: "Pull up today's entries for a standup",
    tags: "example work log standup status daily date grep",
    command: `grep "$(date +%Y-%m-%d)" ~/worklog.txt`,
    description:
      "The date is filled in for you, so the same line works every day. Add `| pbcopy` to paste the result somewhere. For a whole month, search for the start of the date, such as `grep '2026-03' ~/worklog.txt`.",
    sample: {
      output: "2026-03-10 09:42  Sent the budget\n2026-03-10 11:15  Closed ticket 102",
      read: "Only lines with today's date are printed.\nNothing at all means you have not logged anything today.",
    },
  },

  // ---- lists and spreadsheets ----
  "ex-csv-count": {
    title: "Count rows by status",
    tags: "example csv spreadsheet tickets count status report cut",
    command: `cd ~/playground/work
tail -n +2 tickets.csv | cut -d, -f3 | sort | uniq -c | sort -rn`,
    description: "Answer “how many are still open?” without opening a spreadsheet app.",
    parts: [
      ["tail -n +2 tickets.csv", "Starts at line 2, which skips the header row."],
      ["cut -d, -f3", "Splits each row at the commas and keeps the third column."],
      ["sort | uniq -c | sort -rn", "Counts each value, biggest first."],
    ],
    sample: {
      output: "   3 open\n   2 closed",
      read: "Three tickets are open and two are closed.\nUse `-f2` instead to count by team.",
    },
  },
  "ex-csv-filter": {
    title: "Save only the rows you need",
    tags: "example csv spreadsheet filter export open rows",
    command: `head -n 1 tickets.csv > open.csv && grep ',open' tickets.csv >> open.csv
cat open.csv`,
    description:
      "Makes a smaller file to share. The original does not change. On a Mac, `open open.csv` then opens it in your spreadsheet app.",
    parts: [
      ["head -n 1 tickets.csv > open.csv", "Starts a new file with just the header row."],
      ["&&", "Goes on only if that worked."],
      ["grep ',open' tickets.csv >> open.csv", "Adds the matching rows underneath."],
    ],
    sample: {
      output: "id,team,status\n101,billing,open\n103,billing,open\n104,search,open",
      read: "The header, then the three open tickets.\n`>` replaces `open.csv` each time, so you can run this again without doubling the rows.",
    },
  },
  "ex-csv-commas": {
    title: "Commas inside a cell break this",
    tags: "example csv quotes comma cut gotcha",
    command: "",
    description:
      "`cut` splits at every comma, even inside quotes. A cell such as `\"Smith, Ada\"` pushes the later columns over by one, and the count comes out wrong. Use a spreadsheet app for files like that.",
  },
  "ex-list-compare": {
    title: "See what is new since last week",
    tags: "example compare lists difference new missing comm",
    command: `printf 'ada\\nsam\\n' > last-week.txt
printf 'dana\\nada\\nsam\\n' > this-week.txt
comm -13 <(sort last-week.txt) <(sort this-week.txt)`,
    description:
      "Compares two lists of names, tickets, or files with one item per line. The first two lines only make something to compare.",
    parts: [
      ["<(sort last-week.txt)", "Hands over a sorted copy. `comm` needs both lists sorted, and your files stay as they were."],
      ["comm -13", "Hides what is only in the first list, and what is in both. What is left is new."],
    ],
    sample: {
      output: "dana",
      read: "Dana is on this week's list and was not on last week's.\nUse `comm -23` for the reverse: who dropped off.",
    },
  },

  // ---- files ----
  "ex-new-project": {
    title: "Start every project with the same folders",
    tags: "example project folder template mkdir function",
    command: `newproject() { mkdir -p ~/projects/"$1"/{notes,drafts,final} && cd ~/projects/"$1"; }
newproject website-refresh
ls`,
    description:
      "One word makes the folders and takes you there. Change the names inside the braces to suit your work, with no spaces between them.",
    parts: [
      ['"$1"', "The first word you type after `newproject`."],
      ["{notes,drafts,final}", "Zsh repeats the path once for each name, so this is three folders."],
      ["&& cd", "Steps in only if the folders were made."],
    ],
    sample: {
      output: "drafts\nfinal\nnotes",
      read: "You are now in `~/projects/website-refresh`, and these are its three folders.\nUsing a name that already exists is safe. It only adds folders that are missing.",
    },
  },
  "ex-zip-dated": {
    title: "Zip a dated copy to send",
    tags: "example zip archive send backup date project",
    command: `cd ~/projects
zip -r "website-refresh-$(date +%Y-%m-%d).zip" website-refresh -x '*.DS_Store'`,
    description:
      "The date goes in the filename, so each day gets its own copy. `-x` leaves out the hidden files Finder adds. The project must exist first, so run the example above this one.",
    sample: {
      output: `  adding: website-refresh/ (stored 0%)
  adding: website-refresh/notes/ (stored 0%)
  adding: website-refresh/final/ (stored 0%)
  adding: website-refresh/drafts/ (stored 0%)`,
      read: "One line for each thing that went in. The new `.zip` is in `~/projects`.\nThe original folder is untouched.",
    },
  },
  "ex-tidy-downloads": {
    title: "Move every PDF out of the Downloads pile",
    tags: "example downloads tidy clean organize pdf move files",
    command: "mkdir -p ~/Downloads/pdfs && mv -n ~/Downloads/*.pdf ~/Downloads/pdfs/",
    description:
      "This moves your real files, so run `ls ~/Downloads/*.pdf` first to see which ones. Change `pdf` to `png` or `csv` for other piles.",
    parts: [
      ["mkdir -p ~/Downloads/pdfs", "Makes the folder if it is not there yet."],
      ["~/Downloads/*.pdf", "Every name in Downloads that ends in `.pdf`."],
      ["mv -n", "Moves them. `-n` refuses to replace a file that has the same name."],
    ],
    sample: {
      output: "",
      read: "Check with `ls ~/Downloads/pdfs`.\n`no matches found` means there are no PDFs to move. A Mac may ask you to let Ghostty use the Downloads folder.",
    },
  },

  // ---- Git ----
  "ex-git-all": {
    title: "Check every project for unfinished work",
    tags: "example git status all repositories projects loop morning",
    command: `for repo in ~/code/*/*/.git; do
  echo "== \${repo%/.git}"
  git -C "\${repo%/.git}" status -sb
done`,
    description:
      "Good for the start or end of a day. It expects the layout from the [Git tab](#git-clone), `~/code/person/project`. It only looks and changes nothing.",
    parts: [
      ["for repo in ~/code/*/*/.git; do ... done", "Runs the lines in the middle once for each project it finds."],
      ["${repo%/.git}", "The same path with `/.git` cut off the end."],
      ["git -C", "Runs Git in that folder, so you do not have to `cd` there."],
      ["status -sb", "The short status, with the branch on top."],
    ],
    sample: {
      output: `== /Users/ada/code/ada/notes
## \x1b[32mmain\x1b[0m...\x1b[31morigin/main\x1b[0m [ahead \x1b[32m1\x1b[0m]
 \x1b[31mM\x1b[0m README.md
== /Users/ada/code/ada/website
## \x1b[32mmain\x1b[0m`,
      read: "`ahead 1` means one commit has not been pushed. `M` is a file you changed and have not committed.\nThe second project has nothing under its branch, so there is nothing to commit there.",
    },
  },
  "ex-git-ship": {
    title: "Go from an edit to a pushed branch",
    tags: "example git switch add commit push branch ship",
    command: `git switch -c fix-typo && git add README.md && git commit -m "Fix a typo" && git push -u origin fix-typo`,
    description:
      "Run it inside a project that is already on GitHub, after you edit the file. Change the branch, file, and message to yours. If one part fails, `&&` stops the rest, so a failed commit never gets pushed.",
    parts: [
      ["git switch -c fix-typo", "Starts a new branch. Your edit comes along."],
      ["git add README.md", "Picks the file to save."],
      ['git commit -m "Fix a typo"', "Saves the snapshot."],
      ["git push -u origin fix-typo", "Sends the branch up and links the two copies."],
    ],
    sample: {
      output: `Switched to a new branch 'fix-typo'
[fix-typo 91d901f] Fix a typo
 1 file changed, 1 insertion(+)
To https://github.com/ada/notes.git
 * [new branch]      fix-typo -> fix-typo
branch 'fix-typo' set up to track 'origin/fix-typo'.`,
      read: "Each part reports in turn: the branch, the commit, then the push.\nGitHub may add lines with a link for opening a pull request.",
    },
  },
  "ex-git-week": {
    title: "Turn a week of commits into a status update",
    tags: "example git log weekly status report update",
    command: `git log --since="1 week ago" --author="$(git config user.name)" --pretty='- %s'`,
    description:
      "Run it inside a project. You get a bulleted list of what you committed. Add `| pbcopy` to paste it into an update.",
    parts: [
      ['--since="1 week ago"', "Leaves out anything older."],
      ['--author="$(git config user.name)"', "Fills in your name from Git's settings, so you see only your own work."],
      ["--pretty='- %s'", "Prints a dash and the message, without the id or date."],
    ],
    sample: {
      output: "- Fix a typo\n- Add the agenda\n- Start the notes",
      read: "Newest first. A long list opens in a reader. Press {{q}} to leave it.\nNo lines means you made no commits here this week.",
    },
  },

  // ---- web ----
  "ex-links": {
    title: "Check a list of links before you share it",
    tags: "example links urls broken check curl loop 404",
    command: `cd ~/playground/work
printf 'https://nodejs.org/en\\nhttps://nodejs.org/en/no-such-page\\n' > links.txt
while read -r url; do
  curl -sS -o /dev/null -w '%{http_code}  %{url_effective}\\n' "$url"
done < links.txt`,
    description: "Put one address on each line of `links.txt`. The second one here is broken on purpose.",
    parts: [
      ["while read -r url; do ... done", "Takes one line at a time and calls it `url`."],
      ["< links.txt", "Feeds the file into the loop."],
      ["-o /dev/null", "Throws the page away. You only want its status."],
      ["-w '%{http_code}  %{url_effective}\\n'", "Prints the status, then the address."],
    ],
    sample: {
      output: "200  https://nodejs.org/en\n404  https://nodejs.org/en/no-such-page",
      read: "`200` works. `404` is missing. A number that starts with 3 means the page moved.\n`403` can mean the site blocks curl, so open that one in a browser before you call it broken.",
    },
  },

  // ---- capstone ----
  "ex-today": {
    title: "See your whole day with one word",
    tags: "example today daily dashboard function morning todo log",
    command: `today() {
  date '+%A %d %B'
  echo '--- To do'
  grep -rh 'TODO' --include='*.md' ~/playground/work
  echo '--- Done today'
  grep "$(date +%Y-%m-%d)" ~/worklog.txt
}
today`,
    description:
      "This joins the to-do search and the work log from earlier. Point it at your own notes by changing `~/playground/work`.",
    sample: {
      output: `Tuesday 10 March
--- To do
TODO @dana send the budget
TODO @sam book the room
TODO @dana reply to legal
--- Done today
2026-03-10 09:42  Sent the budget
2026-03-10 11:15  Closed ticket 102`,
      read: "The date, then what is left, then what you finished.\n`No such file or directory` means the practice folder or the work log is not there yet. Run those examples first.",
    },
  },
};

export const exampleTables = {
  "ex-joiners": {
    headers: ["You type", "What it does", "Use it when"],
    rows: [
      {
        tags: "pipe join",
        cells: ["`a | b`", "Sends what `a` prints into `b`", "You want to filter, sort, or count a result"],
      },
      {
        tags: "and then success",
        cells: ["`a && b`", "Runs `b` only if `a` worked", "The second part would be wrong or risky after a failure"],
      },
      {
        tags: "or fallback failure",
        cells: ["`a || b`", "Runs `b` only if `a` failed", "You want a fallback or a message"],
      },
      {
        tags: "redirect file save append",
        cells: ["`a > file`, `a >> file`", "Saves to a file. `>` replaces it, `>>` adds to the end", "You want to keep the result"],
      },
      {
        tags: "substitution date fill in",
        cells: ["`$(a)`", "Runs `a` first and puts its answer in the line", "You want today's date or a name filled in"],
      },
    ],
  },
};

export const examplesTab = {
  id: "examples",
  label: "Examples",
  icon: "link",
  title: "Put commands together to get work done",
  lead: "Each example is a small job, such as collecting to-dos, writing a status update, or tidying a folder. Go straight to the one you need, copy it, and change the names to yours.",
  steps: [
    {
      id: "ex-start",
      title: "How commands join up",
      why: "Every example here is ordinary commands with one of these between them.",
      blocks: [{ table: "ex-joiners" }, { do: "ex-practice" }],
    },
    {
      id: "ex-todos",
      title: "Keep track of to-dos",
      why: "Leave to-dos in the notes where they came up, and let a search collect them.",
      blocks: [{ do: "ex-todo-list" }, { do: "ex-todo-count" }, { do: "ex-todo-send" }],
    },
    {
      id: "ex-log",
      title: "Keep a work log",
      why: "Note things as you finish them, and standups and reviews are half written already.",
      blocks: [{ do: "ex-log-did" }, { do: "ex-log-today" }],
    },
    {
      id: "ex-lists",
      title: "Get answers from a spreadsheet or list",
      why: "Most tools can export a CSV file, which is plain text with a comma between columns.",
      blocks: [
        { do: "ex-csv-count" },
        { do: "ex-csv-filter" },
        { watch: "ex-csv-commas" },
        { do: "ex-list-compare" },
      ],
    },
    {
      id: "ex-files",
      title: "Set up, send, and tidy files",
      why: "These replace a lot of clicking around in Finder.",
      blocks: [{ do: "ex-new-project" }, { do: "ex-zip-dated" }, { do: "ex-tidy-downloads" }],
    },
    {
      id: "ex-git",
      title: "Manage your Git projects",
      why: "Check on everything, send a change up, and report on it. New to Git? Start with [the Git tab](#git).",
      blocks: [{ do: "ex-git-all" }, { do: "ex-git-ship" }, { do: "ex-git-week" }],
    },
    {
      id: "ex-web",
      title: "Check a list of links",
      why: "Useful before you send a newsletter, a document, or a release note.",
      blocks: [{ do: "ex-links" }],
    },
    {
      id: "ex-day",
      title: "Turn it into one command",
      why: "When you keep running the same few lines, give them a name.",
      blocks: [
        { do: "ex-today" },
        {
          note: "To keep `did`, `newproject`, or `today` for new tabs, paste the function at the bottom of `~/.zshrc`, then run `source ~/.zshrc`. [Back that file up](#config-files) first.",
        },
      ],
    },
  ],
};

// Same shape as glossary.js.
export const exampleGlossary = [
  ["tail", "command", "Print only the last lines of a file.", "You want the newest entries in a log or a list."],
  [
    "tail -n",
    "flag",
    "How many lines. tail -n 2 prints the last two. tail -n +2 prints everything from line 2 on.",
    "You want a set number of lines, or you want to skip a header row.",
  ],
  ["head -n", "flag", "How many lines to print from the top.", "You want the header row, or a quick look at a long file."],
  [
    "uniq",
    "command",
    "Fold repeated lines into one. It only sees repeats that are next to each other, so sort first.",
    "A list has duplicates.",
  ],
  ["uniq -c", "flag", "Put a count in front of each line.", "You want to know how many times each thing appears."],
  ["sort -r", "flag", "Reverse the order.", "You want the biggest or the latest first."],
  ["sort -n", "flag", "Sort as numbers, so 9 comes before 10.", "The lines start with a count or a size in plain digits."],
  [
    "cut",
    "command",
    "Keep one column from each line. -d is the character between columns and -f is the column number.",
    "You have a simple CSV file and want one column.",
  ],
  [
    "comm",
    "command",
    "Compare two sorted lists. It prints three columns: only in the first, only in the second, and in both.",
    "You want to know what was added or dropped between two lists.",
  ],
  ["comm -13", "flag", "Hide columns 1 and 3, which leaves lines only in the second list.", "You want what is new."],
  ["comm -23", "flag", "Hide columns 2 and 3, which leaves lines only in the first list.", "You want what is gone."],
  ["zip", "command", "Pack files into one .zip file.", "You need to send a folder as one attachment."],
  ["zip -r", "flag", "Include everything inside the folder.", "You are zipping a folder, not a single file."],
  ["zip -x", "flag", "Leave out names that match a pattern.", "You do not want .DS_Store files in the zip."],
  ["mv -n", "flag", "Never replace a file that already exists.", "You are moving many files and some names might clash."],
  ["grep -h", "flag", "Leave the filename off each match.", "You are passing the lines on to another command."],
  ["grep -o", "flag", "Print only the part that matched, not the whole line.", "You want just the names or numbers."],
  ["git -C", "flag", "Run Git in another folder.", "You want to check a project without moving into it."],
];
