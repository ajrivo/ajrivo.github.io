// Every command card and reference table in the guide, keyed by id.
// Markup inside text: **bold**, `code`, {{Key}}. tabs.js decides where each one appears.

export const cards = {
  "trick-tab": {
    title: "Tab finishes the name",
    tags: "tip tab completion filename command",
    command: "cd Dow",
    description:
      "Type the first letters, then press {{Tab}}. Zsh fills in `Downloads` if that is the only match. Press {{Tab}} twice when several names match.",
    note: "Tab does nothing to gray text ahead of your cursor. That is a separate feature, and the right arrow accepts it. [Tab or right arrow](#tab-or-arrow) explains both.",
    sample: {
      output: "cd Downloads/",
      read: `This is the line after Tab, before you press Enter. It is not a printout.
Downloads is the folder name Tab filled in. The slash means Tab knows it is a folder.
If nothing changes, more than one name matches. Press Tab again to see the list.`,
    },
  },
  "trick-history": {
    title: "Ctrl+R finds a command you already ran",
    tags: "tip history reverse search ctrl r",
    command: "history",
    description:
      "Press {{Ctrl}}+{{R}}, then type a few letters. Zsh shows an old line. Press {{Ctrl}}+{{R}} again to walk further back. Press {{Enter}} to run it, or an arrow key to edit it first. `history` prints the list if you want to see it.",
    sample: {
      output: `  412  ls -lah
  413  curl -sS https://example.com
  414  git status`,
      read: `Each line is an old command. The spaces and the number are history's index, not part of the command.
412 ran ls -lah. 413 ran curl. -sS are that command's flags. The URL is the address it used.
414 ran git status. You do not type the number.`,
    },
  },
  "trick-cd-dash": {
    title: "cd - jumps back",
    tags: "tip cd dash previous directory",
    command: "cd -",
    description:
      "Two folders, back and forth. `cd` with nothing after it goes home. `cd -` returns to the previous folder.",
    sample: {
      output: "/Users/ada/playground",
      read: `cd - prints the folder you returned to, as a full path. It does not print a tilde.
Users is the Mac accounts folder. ada is the account in this example. playground is the folder.
Run it again and you flip back. no such file or directory means that folder is gone.`,
    },
  },
  "trick-help": {
    title: "Ask that command what a flag means",
    tags: "tip man help flag",
    command: "man ls",
    description:
      "Press {{q}} to leave the manual. If there is no manual, try `ls --help`. The letters belong to that command. Another command can use the same letter for something else.",
    sample: {
      output: `LS(1)                   General Commands Manual                  LS(1)

NAME
     ls -- list directory contents`,
      read: `This is the manual, not your files. It stays until you press q. q is not printed.
LS(1) is the ls manual, section 1, user commands.
NAME is a heading. The next line is the one-sentence definition.
Flags are further down.`,
    },
  },
  "gotcha-prompt": {
    title: "Read the line that is waiting for you",
    tags: "gotcha prompt percent dollar hash username folder",
    command: "",
    description:
      "`ada@MacBook ~ %` is an example of a prompt. Zsh prints one each time it is ready for a command. You never type any of it. Your command goes after the `%`.",
    parts: [
      ["ada", "Your Mac username."],
      ["@MacBook", "The name of this Mac."],
      ["~", "The folder you are in. `~` is your home folder. After `cd Downloads` it says `Downloads`."],
      ["%", "Zsh is ready, and you are a normal user. Type after this."],
    ],
    sample: {
      output: "ada@MacBook ~ %",
      read: `This is the prompt a Mac comes with. Yours shows your own name and Mac.
If you installed a prompt theme, it may end in another mark, such as an arrow. It does the same job.
No prompt means the last command is still running. Wait, or press Ctrl+C to stop it.`,
    },
  },
  "mark-pasted": {
    title: "Copied the mark along with the command?",
    tags: "gotcha paste prompt dollar percent hash command not found no current job",
    command: "",
    description:
      "Nothing is broken. Press {{↑}} to bring the line back, delete the mark and the space after it, and press {{Enter}}.",
    sample: {
      output: `ada@MacBook ~ % $ ls
zsh: command not found: $
ada@MacBook ~ % % ls
fg: no current job
ada@MacBook ~ % # ls
zsh: command not found: #`,
      read: `Each line has the real prompt first, then a mark that was pasted by mistake.
$ and # fail because Zsh looks for a program with that name.
% fails differently because % at the start of a command means a paused job, and there is none.
The last one surprises people. # starts a comment inside a file, but Zsh does not treat it that way when you type at the prompt.`,
    },
  },
  "mark-root": {
    title: "If your own prompt ends in #, stop",
    tags: "gotcha root administrator sudo hash prompt exit",
    command: "",
    description:
      "You are now the administrator, called root. Every command can change or delete system files, and most will not ask first. You get here by running something like `sudo -s`. Type `exit` and press {{Enter}}. When the `%` is back, you are yourself again. To run one command as administrator, put `sudo` in front of it and stay at `%`.",
    sample: {
      output: `ada@MacBook ~ % sudo -s
Password:
root@MacBook ~ # exit
ada@MacBook ~ %`,
      read: `sudo -s started a second shell as root. The password does not show as you type.
Two things changed: the name became root, and % became #.
exit closed that second shell and put you back in your own.`,
    },
  },
  "mark-dollar": {
    title: "See what $ does, and how quotes change it",
    tags: "dollar variable home single double quotes expand",
    command: `echo "$HOME"
echo '$HOME'`,
    description:
      "`$HOME` is a stored value: the path to your home folder. Zsh swaps it in before the command runs. Double quotes allow the swap. Single quotes switch it off.",
    sample: {
      output: `/Users/ada
$HOME`,
      read: `The first line is the value. Zsh replaced $HOME before echo saw it.
The second line is the characters as you typed them. Single quotes mean leave this alone.
That is why a price needs single quotes. echo "Costs $5" prints Costs and then nothing, because Zsh looked for a value named 5.`,
    },
  },
  "echo-printf-try": {
    title: "Print the same text both ways",
    tags: "echo printf difference newline print text",
    command: `echo 'Buy milk'
printf 'Buy milk\\nCall mom\\n'`,
    description:
      "`echo` prints your words and ends the line for you. `printf` prints exactly what you describe and adds nothing, so you write each line ending yourself as `\\n`.",
    sample: {
      output: `Buy milk
Buy milk
Call mom`,
      read: `The first line is echo. The next two are one printf.
\\n is where each line ends. You do not see it, only its effect.
This guide makes practice files with printf because one command can write several lines, and it treats \\n the same way in every shell. echo does not: in Zsh, echo 'a\\nb' prints two lines. In Bash it prints a\\nb.`,
    },
  },
  "printf-newline": {
    title: "A highlighted % at the end is a missing \\n",
    tags: "gotcha printf percent highlighted inverse newline end of output curl",
    command: "printf 'Buy milk'",
    description:
      "That `%` is not part of the output or the file. Zsh adds it to say the text stopped without ending its line. Add `\\n` before the closing quote and it goes away. You will also see it after some `curl` commands, where it is harmless.",
    sample: {
      output: "Buy milk\x1b[1;7m%\x1b[0m\nada@MacBook ~ %",
      read: `The % with the solid background is the missing line ending. The plain % on the next line is your prompt.
printf 'Buy milk\\n' prints the same words with no highlighted mark.`,
    },
  },
  "gotcha-ctrl-c": {
    title: "Ctrl+C stops a program. It does not copy",
    tags: "gotcha ctrl c cancel copy mac",
    command: "",
    description:
      "Hold {{Control}} and tap {{C}} to cancel the program in front of you. Copy in Ghostty is {{Cmd}}+{{C}}. If the prompt has not come back, the program is still running. Closing the tab stops it too.",
    sample: {
      output: `^C
%`,
      read: `^C is the terminal showing the two keys, Control and C. You did not type those letters.
% means the program stopped and the prompt is back.
Copy on a Mac is Cmd+C. That does not print ^C.`,
    },
  },
  "gotcha-quiet": {
    title: "No output usually means it worked",
    tags: "gotcha silent success mkdir echo exit",
    command: "echo $?",
    description:
      "`mkdir` and `cp` print nothing when they succeed. That silence is normal. `ls` checks the folder. `echo $?` prints `0` when the last command worked, and another number when it failed.",
    sample: {
      output: "0",
      read: `echo printed one number, the previous command's status.
0 means it worked. Any other number means it failed, even if that command printed nothing.`,
    },
  },
  "gotcha-rm": {
    title: "rm does not use the trash",
    tags: "gotcha rm delete permanent",
    command: `pwd
ls`,
    description:
      "Deleted is gone. There is no undo. Run `pwd` and `ls` first. Do not run `rm -rf` on a path you have not just looked at, and never on `/` or `~`.",
    sample: {
      output: `/Users/ada/playground
notes.txt`,
      read: `The first line is pwd: the folder you are in. /Users/ada is the home folder. playground is the folder under it.
notes.txt is ls. It is one file in that folder. Those are the names a later rm would hit.
Read both before any delete.`,
    },
  },
  "gotcha-paste": {
    title: "Read a command before you paste it",
    tags: "gotcha paste sudo curl pipe sh",
    command: "",
    description:
      "Especially a line that starts with `sudo`, and any line shaped like `curl ... | sh`. That second form downloads a script and runs it. If you cannot say what the line does, do not press {{Enter}}.",
    sample: {
      output: "%",
      read: `The prompt did not move. This card has no command, on purpose.
A line that starts with sudo asks for a password, then runs as the administrator.
A line like curl ... | sh downloads a script and the | sends that download into the shell. You never see the file it runs.
If you cannot point at that file, do not press Enter.`,
    },
  },
  "gotcha-spaces": {
    title: "Spaces split words. Capital letters matter",
    tags: "gotcha spaces quotes case sensitive",
    command: `mkdir -p "$HOME/My Documents"
cd "$HOME/My Documents"
pwd`,
    description:
      "`Downloads` and `downloads` are different folders. A space starts a new argument, so quote a path that contains one. These three lines make a folder with a space, enter it, and print where you landed. {{Tab}} writes the quotes for you.",
    sample: {
      output: "/Users/ada/My Documents",
      read: `mkdir printed nothing. cd printed nothing. This line is pwd.
Users/ada is your home in this example. My Documents is one folder. The space stayed inside the name because of the quotes. $HOME was expanded before mkdir ran, so the output shows /Users/ada, not the word $HOME.
Without the quotes, cd My Documents prints cd: too many arguments, because the space split it into two paths.
If the folder is missing, the quotes still make one name, and you get cd: no such file or directory: My Documents.`,
    },
  },
  "gotcha-flags": {
    title: "The same letter is not the same flag",
    tags: "gotcha flags mac bsd gnu grep",
    command: "man ls",
    description:
      "`-i` and `-I` are different. `man` or `--help` is for that one command. Your Mac's `grep`, `sed`, and `date` are not the versions most web tutorials assume, so a flag you find online may not exist here.",
    sample: {
      output: `LS(1)                   General Commands Manual                  LS(1)

     -l      List in long format.`,
      read: `man ls opened the manual for ls. -l is defined here as long format. That definition belongs to ls only.
Press q to leave. q is not printed.
A letter this command does not have, such as ls -z, prints an error such as illegal option. ls -g is a real flag, so it is not the example.`,
    },
  },
  "gotcha-temp": {
    title: "A line you only type dies with the tab",
    tags: "gotcha zshrc source temporary history",
    command: "source ~/.zshrc",
    description:
      "An alias or a variable lasts until you close the tab, unless the same line is in `~/.zshrc`. Run `source ~/.zshrc` afterward. Zsh also forgets old commands across new tabs until history is saved. The [startup-file builder](#zshrc-builder) has that switch.",
    sample: {
      output: "",
      read: `source prints nothing when the file has no echo lines.
The new alias works after this, in this tab only, until the line is in ~/.zshrc and every tab has re-read it.
command not found means the line is not in the file.`,
    },
  },
  "gotcha-dotfiles": {
    title: "A name that starts with a dot is hidden",
    tags: "gotcha hidden dotfile ls -a",
    command: "ls -a",
    description:
      "`ls` does not show `.zshrc`. `ls -a` does. On a Mac, {{Cmd}}+{{Shift}}+{{.}} shows those files in Finder.",
    sample: {
      output: `.
..
.zshrc
Downloads
notes.txt`,
      read: `. is this folder. .. is the parent. ls -a always shows both.
.zshrc starts with a dot, so plain ls hides it. It is your shell startup file.
Downloads and notes.txt are the visible names. ls -a does not say which are folders.`,
    },
  },
  "gotcha-home": {
    title: "~ exists. A folder under it may not",
    tags: "gotcha tilde home mkdir",
    command: "mkdir -p ~/code",
    description:
      "`~` is your home folder. It is already there. `~/code` is not, until you make it. `git clone` creates the project folder, not the parents. No output from `mkdir` means the folder was created.",
    sample: {
      output: "",
      read: `mkdir -p prints nothing when the folder was created or was already there.
~/code is that folder. ~ is your home. code is the new name under it.
Run ls ~ and code should be in the list. no such file before this command means it was missing.`,
    },
  },
  "pwd-where": {
    title: "Print the folder you are in",
    tags: "pwd where am i path",
    command: "pwd",
    description:
      "It looks like `/Users/yourname`. If you are lost, run this first.",
    sample: {
      output: "/Users/ada/Downloads",
      read: `One line, the folder you are in. It starts with /.
Users is the Mac accounts folder. ada is the account in this example. Downloads is the folder you are standing in.
Yours will use your username, not ada.`,
    },
  },
  "ls-here": {
    title: "List what is in this folder",
    tags: "ls list files hidden",
    command: "ls -lah",
    description: "`ls` lists names. `-lah` also shows hidden files and sizes like `4.0K` instead of raw bytes.",
    sample: {
      output: `total 16
drwxr-xr-x  3 ada staff 128B Dec 13 09:12 .
drwxr-xr-x  5 ada staff 160B Dec 13 09:00 ..
-rw-r--r--  1 ada staff  57B Dec 13 09:12 notes.txt
drwxr-xr-x  3 ada staff  96B Dec 12 18:40 playground`,
      read: `total is a block count, not how many names. Yours will differ.
The last column is the name. . is this folder. .. is the parent. notes.txt is a file. playground is a folder.
The first character is d for a folder or - for a file. Then rwx three times: owner, group, everyone. r read, w write, x enter or run, - missing.
The next number is a link count. 3 on . means this folder plus one child folder. 1 on notes.txt means one name for that file.
ada is the owner. staff is the group every Mac account belongs to.
57B is notes.txt: the four lines Buy milk, Call mom, Exception: out of milk, and Email the notes, counting the newline on each. 128B and 96B are folder sizes. The date is the last change.`,
    },
  },
  "cd-home": {
    title: "Go back to your home folder",
    tags: "cd home tilde",
    command: "cd ~",
    description: "`~` is your home folder. Plain `cd` with nothing after it does the same thing.",
    sample: {
      output: "",
      read: `cd prints nothing when the move works.
Run pwd next. That line is the home folder, /Users/yourname.
no such file or directory would mean the path was wrong. Silence means it worked.`,
    },
  },
  "mkdir-playground": {
    title: "Make a scratch folder and step into it",
    tags: "mkdir playground safe",
    command: "mkdir -p ~/playground && cd ~/playground",
    description:
      "Creates `playground` inside your home folder if it is missing, then moves you into it. A safe place to try things.",
    sample: {
      output: "",
      read: `No output means playground exists and you are inside it.
pwd should end in playground. ~ is your home, so the full path is that home plus /playground.
It does not delete a folder that was already there.`,
    },
  },
  "touch-empty": {
    title: "Make an empty file",
    tags: "touch create file empty timestamp",
    command: "touch notes.txt",
    description:
      "Use `touch` when the file needs to exist and you do not have words for it yet. It does not open an editor. If `notes.txt` already exists, this does not erase it. It only updates the date. Put the words in with `nano` or `open -e` after.",
    sample: {
      output: "",
      read: `No output means touch finished.
If notes.txt was new, ls -l shows size 0 and the name notes.txt in the last column.
If the file already had lines in it, they are still there. Only the date changed.
touch does not open a window and does not take the sentence you wanted to write.`,
    },
  },
  "nano-edit": {
    title: "Edit a file in the terminal",
    tags: "nano editor save exit zshrc",
    command: "nano notes.txt",
    description:
      "Use `nano` when you want to change a short file without leaving the terminal, including `~/.zshrc`. Type, then hold Control and tap O to save, Enter to keep the name, Control and X to leave. Use `cat` or `less` when you only want to read. If you land in `vim` by mistake, type `:q` and press Enter.",
    sample: {
      output: `  GNU nano 7.2          notes.txt

^G Help   ^O Write Out   ^X Exit`,
      read: `The top line is nano, not the file. 7.2 is the version. notes.txt is the file you named. An empty file shows a blank middle.
The bottom row is keys. ^ means Control. ^O saves. Nano asks for the filename. Press Enter to keep notes.txt. ^X leaves.
If you typed and did not save, nano asks Y or N before it exits.
Your version number may not be 7.2. The keys are the same.`,
    },
  },
  "open-app": {
    title: "Hand a file to an app",
    tags: "open textedit finder macos",
    command: "open -e notes.txt",
    description:
      "Use `open` when you want a normal window. `-e` forces TextEdit. Plain `open notes.txt` uses the default app, which is right for a PDF or a picture. `open .` opens this folder in Finder. `open -a Ghostty` launches an app. If you edit `~/.zshrc` in TextEdit, choose Format, then Make Plain Text, or the file can break.",
    sample: {
      output: "",
      read: `No output means TextEdit opened. The terminal can take another command while the window stays up.
-e forced TextEdit. notes.txt is the file. The words in the window are the file.
The file notes.txt does not exist means the name is wrong. touch can create it first.`,
    },
  },
  "ps-you": {
    title: "List processes you started",
    tags: "ps process list user",
    command: `ps -u "$USER"`,
    description:
      "A table of programs running as you. The number in the PID column is what `kill` wants. Do not kill a number you did not look up.",
    sample: {
      output: `  PID TTY           TIME CMD
  842 ttys001    0:00.21 /Applications/Ghostty.app/Contents/MacOS/ghostty
  901 ttys001    0:00.04 -zsh`,
      read: `The first row is the labels, not a program.
PID is the number. 842 and 901 are examples. Yours will differ.
TTY is the terminal. ttys001 is one terminal tab. Both rows share it because Ghostty and Zsh are that tab.
TIME is CPU time used, not the clock.
CMD is the program. The long path is Ghostty. -zsh is the shell. The dash means it is a login shell.
ps aux is a different command, with USER, %CPU, VSZ, and RSS added. This card is not that command.`,
    },
  },
  "jobs-tab": {
    title: "See jobs in this tab",
    tags: "jobs background stop fg",
    command: "jobs",
    description:
      "Shows programs you paused or sent to the background in this tab only. `[1]` is job 1. `fg %1` brings it back. `kill %1` stops that job.",
    sample: {
      output: "[1]  + running    caffeinate -di",
      read: `[1] is job 1 in this tab. kill %1 uses that 1, not a PID.
+ marks the current job.
running is the state. caffeinate -di is the command.
jobs does not print the PID. jobs -l does.
No lines means this tab has nothing in the background.`,
    },
  },
  "git-clone-real": {
    title: "Clone a real project and look inside",
    tags: "git clone cd status hello world octocat example",
    command: `mkdir -p ~/code/octocat
cd ~/code/octocat
git clone https://github.com/octocat/Hello-World.git
cd Hello-World
git status`,
    description:
      "Clones GitHub's tiny example project. `cd` into the new folder before any other git command. Git commands only work inside a project folder.",
    sample: {
      output: `Cloning into 'Hello-World'...
remote: Enumerating objects: 13, done.
remote: Total 13 (delta 0), reused 0 (delta 0), pack-reused 13 (from 1)
Receiving objects: 100% (13/13), done.
On branch master
Your branch is up to date with 'origin/master'.

nothing to commit, working tree clean`,
      read: `Cloning into 'Hello-World' names the new folder. It came from the end of the URL.
The remote: lines are GitHub counting what to send. The numbers change as the project grows.
The last three lines are git status, run from inside the new folder. master is this project's branch. Newer projects usually say main.
working tree clean means your copy matches the last commit exactly.`,
    },
  },
  "git-remote-v": {
    title: "See where the internet copy lives",
    tags: "git remote origin url fetch push where",
    command: "git remote -v",
    description: "Lists each remote and its address. `-v` means verbose: show the URLs, not only the names.",
    sample: {
      output: `origin	https://github.com/octocat/Hello-World.git (fetch)
origin	https://github.com/octocat/Hello-World.git (push)`,
      read: `origin is the nickname for the internet copy. git clone set it up for you.
fetch is where pull and fetch download from. push is where git push uploads to. They are almost always the same address.
No lines at all means this folder has no remote yet. Its commits have nowhere to go.`,
    },
  },
  "git-log-oneline": {
    title: "See the last few commits",
    tags: "git log oneline history commits recent",
    command: "git log --oneline -3",
    description: "`--oneline` puts each commit on one line. `-3` stops after three. Leave off `-3` to see them all.",
    sample: {
      output: `7fd1a60 Merge pull request #6 from Spaceghost/patch-1
7629413 New line at end of file. --Signed off by Spaceghost
553c207 first commit`,
      read: `One commit per line, newest at the top. These are the real last three commits of octocat/Hello-World.
The seven characters on the left are the short commit id. You can paste it into other git commands.
The rest of the line is the message the author typed.`,
    },
  },
  "git-identity": {
    title: "Set your name and email",
    tags: "git config global user name email identity setup first time",
    command: `git config --global user.name "Ada Lovelace"
git config --global user.email "ada@example.com"`,
    description:
      "Run this once, before your first commit. Use your own name and the email on your GitHub account. Keep the quotes: the name has a space.",
    sample: {
      output: "",
      read: `Both lines print nothing. Silence means Git saved them.
They are written to ~/.gitconfig, a hidden file in your home folder. Every project on this computer uses them.`,
    },
  },
  "git-config-list": {
    title: "Check what Git has saved",
    tags: "git config list global settings check",
    command: "git config --global --list",
    description: "Prints every setting from `~/.gitconfig`, the file the `--global` lines write to.",
    sample: {
      output: `user.name=Ada Lovelace
user.email=ada@example.com
init.defaultbranch=main`,
      read: `One setting per line, written as name=value.
Git prints setting names in lowercase. init.defaultbranch is the same setting as init.defaultBranch.
If user.name or user.email is missing, git commit will complain or guess. Set them before your first commit.`,
    },
  },
  "git-default-branch": {
    title: "Start new projects on main",
    tags: "git config init defaultbranch main master",
    command: "git config --global init.defaultBranch main",
    description:
      "Without this, some Git versions name the first branch `master`. GitHub names new branches `main`. This makes them match.",
    note: "Needs Git 2.28 or newer. `git --version` tells you which you have.",
    sample: {
      output: "",
      read: `It prints nothing. From now on, git init starts new projects on a branch called main.
Projects you clone keep whatever branch name they already have.`,
    },
  },
  "git-init": {
    title: "Turn a folder into a project",
    tags: "git init new project repository start folder",
    command: `mkdir -p ~/code/ada/notes
cd ~/code/ada/notes
git init`,
    description:
      "Use `git init` for a project that starts on your computer. Use `git clone` for one that already exists on the internet. Never both.",
    sample: {
      output: "Initialized empty Git repository in /Users/ada/code/ada/notes/.git/",
      read: `The folder is now a Git project.
.git is a hidden folder inside notes. It holds every commit. Delete it and the history is gone, but your files stay.
empty means there are no commits yet. The next steps are add and commit.`,
    },
  },
  "git-status-untracked": {
    title: "Check status on a new file",
    tags: "git status untracked new file",
    command: `printf 'Buy milk\\nCall mom\\n' > notes.txt
git status`,
    description: "Makes a two-line file inside the project, then asks Git what it sees.",
    sample: {
      output: `On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	notes.txt

nothing added to commit but untracked files present (use "git add" to track)`,
      read: `Untracked means Git sees notes.txt but is not saving its history yet.
No commits yet means this is a brand new project.
The lines in brackets are hints. They tell you the next command.`,
    },
  },
  "git-add-file": {
    title: "Stage one file",
    tags: "git add stage file staging",
    command: `git add notes.txt
git status`,
    description: "Puts `notes.txt` in the next snapshot. It does not save anything yet, and it uploads nothing.",
    sample: {
      output: `On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   notes.txt`,
      read: `git add prints nothing. This output is git status, run right after.
Changes to be committed is the staging area. notes.txt is in the next snapshot.
new file means Git has never saved this file before.`,
    },
  },
  "git-add-all": {
    title: "Stage every change in this folder",
    tags: "git add all dot everything stage",
    command: "git add .",
    description:
      "Fast, but it grabs everything, including files you did not mean to save. Check `git status` first. Use `.gitignore` for files that should never be saved.",
    sample: {
      output: "",
      read: `git add . prints nothing. The dot means this folder and everything under it.
Run git status next. Every file you see under Changes to be committed will be in the snapshot.`,
    },
  },
  "git-commit": {
    title: "Save the snapshot",
    tags: "git commit message save snapshot",
    command: `git commit -m "Add shopping list"`,
    description:
      "`-m` is the message. Say what the change does, in a few words. Without `-m`, Git opens an editor for the message.",
    sample: {
      output: `[main (root-commit) cabd641] Add shopping list
 1 file changed, 2 insertions(+)
 create mode 100644 notes.txt`,
      read: `main is the branch the commit went on. root-commit appears only on a project's very first commit.
cabd641 is the short id of this snapshot. Yours will be different.
2 insertions means two lines were added. create mode 100644 means a new, ordinary file.
Nothing left your computer.`,
    },
  },
  "git-diff": {
    title: "See what you changed since the last commit",
    tags: "git diff changes compare lines added removed",
    command: `printf 'Email the notes\\n' >> notes.txt
git diff`,
    description: "`>>` adds a line to the end of the file. `git diff` then shows exactly which lines changed.",
    sample: {
      output: `diff --git a/notes.txt b/notes.txt
index 50363ac..dd36659 100644
--- a/notes.txt
+++ b/notes.txt
@@ -1,2 +1,3 @@
 Buy milk
 Call mom
+Email the notes`,
      read: `a/ is the last commit. b/ is the file as it is now.
A line that starts with + was added. A line that starts with - was removed. A line that starts with a space did not change. It is there for context.
@@ -1,2 +1,3 @@ means: lines 1 to 2 before, lines 1 to 3 now.
No output at all means nothing changed since the last add.
If the diff is long, it opens in a pager. Press {{q}} to get your prompt back.`,
    },
  },
  "git-diff-staged": {
    title: "See what the next commit will save",
    tags: "git diff staged cached review before commit",
    command: `git add notes.txt
git diff --staged`,
    description: "Shows only what you already added. This is what `git commit` will save.",
    sample: {
      output: `diff --git a/notes.txt b/notes.txt
index 50363ac..dd36659 100644
--- a/notes.txt
+++ b/notes.txt
@@ -1,2 +1,3 @@
 Buy milk
 Call mom
+Email the notes`,
      read: `Same format as git diff. The difference is what it compares.
git diff shows changes you have not added. git diff --staged shows changes you added, which the next commit will save.
Read it once before every commit.`,
    },
  },
  "git-log-full": {
    title: "Read the full details of the last commit",
    tags: "git log author date message history",
    command: "git log -1",
    description:
      "Shows the id, author, date, and message of the newest commit. `git log --oneline` is the short version.",
    sample: {
      output: `commit 98d066346ba37c302e9375265ff6567dd353c3d1
Author: Ada Lovelace <ada@example.com>
Date:   Sun Dec 20 17:37:45 2026 +0000

    Add email reminder`,
      read: `This example ran after a second commit, Add email reminder.
The long string is the full commit id. The first seven characters are the short id that --oneline shows.
Author comes from user.name and user.email.
The indented line is the commit message.
-1 means show only one commit. Without it the list can open in a pager. Press {{q}} to leave.`,
    },
  },
  "git-status-ahead": {
    title: "Check if you have commits to push",
    tags: "git status ahead push unpushed",
    command: "git status",
    description: "After a commit, status says how many commits are waiting to go up.",
    sample: {
      output: `On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean`,
      read: `ahead by 1 commit means you committed once and have not pushed it. The internet copy does not have it yet.
working tree clean means every change is committed. It does not mean it is pushed.`,
    },
  },
  "git-push": {
    title: "Send your commits",
    tags: "git push upload send",
    command: "git push",
    description: "Uploads every commit on this branch that the internet copy does not have yet.",
    sample: {
      output: `To https://github.com/ada/notes.git
   bb57455..5af7bdd  main -> main`,
      read: `Above these lines, Git may print counting and writing lines with percentages. Those are progress, not errors.
main -> main means your main branch updated the internet copy's main branch.
If push is rejected because the remote contains work you do not have, run git pull first, then push again.`,
    },
  },
  "git-fetch-status": {
    title: "Check for new work without changing your files",
    tags: "git fetch status behind check remote",
    command: `git fetch
git status`,
    description:
      "`git fetch` downloads the news only. Your files stay as they are. `git status` then says if you are behind.",
    sample: {
      output: `From https://github.com/ada/notes
   98d0663..bb57455  main       -> origin/main
On branch main
Your branch is behind 'origin/main' by 2 commits, and can be fast-forwarded.
  (use "git pull" to update your local branch)

nothing to commit, working tree clean`,
      read: `The first two lines are git fetch. It downloaded news about main from the internet copy. Your files did not change.
The rest is git status. behind by 2 commits means someone pushed two commits you do not have yet.
can be fast-forwarded means pulling is simple. Git only has to add their commits on top.
Before the fetch, this same status said up to date. git status only knows what the last fetch or pull told it.`,
    },
  },
  "git-pull": {
    title: "Bring their commits into your folder",
    tags: "git pull download update fast forward",
    command: "git pull",
    description: "Fetches, then adds the new commits to your branch. Commit or stash your own edits first.",
    sample: {
      output: `Updating 98d0663..bb57455
Fast-forward
 notes.txt | 2 ++
 1 file changed, 2 insertions(+)`,
      read: `Updating old..new shows which commits came in.
Fast-forward means you had no new commits of your own, so Git just moved you forward.
notes.txt | 2 ++ means notes.txt gained two lines.
Already up to date. means there was nothing new.`,
    },
  },
  "git-push-first": {
    title: "Connect a git init project to GitHub",
    tags: "git remote add origin push u upstream first new repository",
    command: `git remote add origin https://github.com/ada/notes.git
git push -u origin main`,
    description:
      "Make an empty repository on GitHub first. Use its URL here. `-u` links your `main` to the internet `main`, so plain `git push` works after this.",
    sample: {
      output: `To https://github.com/ada/notes.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.`,
      read: `[new branch] means the internet copy did not have main before. Now it does.
set up to track means plain git push and git pull work from now on. -u did that.
You only need -u once per branch.`,
    },
  },
  "git-pull-diverged": {
    title: "When git pull refuses: divergent branches",
    tags: "git pull divergent branches fatal reconcile rebase merge config",
    command: "git pull",
    description:
      "This happens when you and someone else both committed. Nothing breaks. Tell Git to merge the two, once, then pull again.",
    note: "Fix: `git config --global pull.rebase false`, then `git pull` again.",
    sample: {
      output: `hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint: 
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
...
fatal: Need to specify how to reconcile divergent branches.`,
      read: `This is the message from git pull. Some hint lines are cut here. Lines that start with From may print first.
Divergent means you committed and someone else pushed, so both sides have new commits.
fatal means nothing changed. Your commits are safe.
pull.rebase false picks merge, the easiest choice to read. After the config line, git pull works again.`,
    },
  },
  "git-conflict": {
    title: "When a pull or merge stops on a conflict",
    tags: "git merge conflict markers resolve abort",
    command: "git pull",
    description:
      "Both sides changed the same line. Run `git status`: it lists the clashing files under **both modified**. Fix each file, then `git add` it and `git commit`.",
    note: "Changed your mind? `git merge --abort` undoes the whole merge.",
    sample: {
      output: `Auto-merging notes.txt
CONFLICT (content): Merge conflict in notes.txt
Automatic merge failed; fix conflicts and then commit the result.`,
      read: `If the pull downloaded something, From lines print first.
Both sides changed the same line. Git will not guess which one you want.
Open notes.txt. Git marked the clash inside the file:
<<<<<<< HEAD starts your version. ======= separates them. >>>>>>> and a name ends their version.
Keep the lines you want. Delete all three marker lines. Then git add notes.txt and git commit.
git merge --abort puts everything back the way it was before the pull.`,
    },
  },
  "git-switch-new": {
    title: "Start a new branch",
    tags: "git switch c create new branch checkout b",
    command: "git switch -c try-sorting",
    description: "`-c` means create. The new branch starts from the branch you are on.",
    sample: {
      output: "Switched to a new branch 'try-sorting'",
      read: `You are now on try-sorting. It starts as an exact copy of the branch you were on.
New commits go on try-sorting only. main does not change.
On an old Git, switch may not exist. git checkout -b try-sorting does the same job.`,
    },
  },
  "git-branch-list": {
    title: "List branches and see which one you are on",
    tags: "git branch list current star",
    command: "git branch",
    description: "The star marks your current branch. Press {{q}} if the list opens in a pager.",
    sample: {
      output: `  main
* try-sorting`,
      read: `Every local branch, one per line.
The star marks the branch you are on right now.
Branches that exist only on the internet copy are not listed. git branch -a shows those too.`,
    },
  },
  "git-switch-back": {
    title: "Go back to main",
    tags: "git switch main change branch checkout",
    command: "git switch main",
    description:
      "Your files change to match `main`. Commits on the other branch are not lost. They wait on that branch.",
    sample: {
      output: "Switched to branch 'main'",
      read: `Your files now look like main again. Work you committed on try-sorting is safe on that branch.
If Git refuses, read the next card.`,
    },
  },
  "git-switch-blocked": {
    title: "When Git refuses to switch",
    tags: "git switch error local changes overwritten stash commit",
    command: "git switch try-sorting",
    description: "You have an edit that clashes with the other branch. Git stops instead of wiping it.",
    sample: {
      output: `error: Your local changes to the following files would be overwritten by checkout:
	notes.txt
Please commit your changes or stash them before you switch branches.
Aborting`,
      read: `Aborting means Git did nothing. Your edit is still in notes.txt.
You changed notes.txt and the other branch has a different notes.txt. Switching would wipe your edit, so Git stops.
Commit the edit, or put it aside with git stash, then switch.`,
    },
  },
  "git-merge": {
    title: "Bring a finished branch into main",
    tags: "git merge branch combine fast forward",
    command: `git switch main
git merge try-sorting`,
    description: "Switch to the branch that should receive the work first. Then merge the other branch into it.",
    sample: {
      output: `Updating c4a06a7..fde0a86
Fast-forward
 notes.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)`,
      read: `Run it from the branch that should receive the work. Here that is main.
Fast-forward means main had no new commits of its own, so Git just moved main forward.
2 +- means one line added and one removed.
If both branches changed the same line, you get a conflict instead. The Send and receive page shows how to fix one.`,
    },
  },
  "git-branch-delete": {
    title: "Delete a branch you merged",
    tags: "git branch delete d cleanup",
    command: "git branch -d try-sorting",
    description: "Lowercase `-d` only deletes a branch that is already merged. It keeps you from losing work.",
    sample: {
      output: "Deleted branch try-sorting (was fde0a86).",
      read: `The branch name is gone. Its commits are still part of main because you merged them.
If the branch was never merged, Git refuses with not fully merged and names the -D command. -D deletes it anyway and you can lose that work.`,
    },
  },
  "git-restore": {
    title: "Throw away an edit you have not added",
    tags: "git restore discard undo edit checkout",
    command: "git restore notes.txt",
    description: "Puts the file back the way it was in the last commit. Check `git diff` first. This cannot be undone.",
    sample: {
      output: "",
      read: `It prints nothing. notes.txt is back to how it was in the last commit.
The edit is gone. It was never committed, so Git has no copy of it.
git status afterwards no longer lists the file.`,
    },
  },
  "git-restore-staged": {
    title: "Unstage a file but keep the edit",
    tags: "git restore staged unstage reset add mistake",
    command: `git restore --staged notes.txt
git status`,
    description: "Takes the file out of the next commit. Your edit stays in the file.",
    sample: {
      output: `On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   notes.txt

no changes added to commit (use "git add" and/or "git commit -a")`,
      read: `restore --staged prints nothing. This is git status, run right after.
notes.txt moved from Changes to be committed back to Changes not staged. The edit is still in the file.
Nothing was lost. You just took it out of the next snapshot.`,
    },
  },
  "git-amend": {
    title: "Fix the message of the last commit",
    tags: "git commit amend message typo fix last",
    command: `git commit --amend -m "Add a reminder"`,
    description: "Replaces the last commit with a corrected one. Only for commits you have not pushed.",
    sample: {
      output: `[main 6b91b9a] Add a reminder
 Date: Sun Dec 20 17:38:19 2026 +0000
 1 file changed, 1 insertion(+)`,
      read: `The last commit now has the new message. Its id changed from the old one. That is normal.
Date keeps the time of the original commit.
Anything you added with git add before amending goes into the same commit.
Only amend a commit you have not pushed. A pushed commit that changes makes trouble for everyone who pulled it.`,
    },
  },
  "git-revert": {
    title: "Undo a commit you already pushed",
    tags: "git revert undo pushed commit safe",
    command: `git log --oneline -5
git revert --no-edit 6b91b9a`,
    description:
      "Find the commit's short id with `git log`, then use your own id in place of `6b91b9a`. `--no-edit` keeps the automatic message.",
    sample: {
      output: `[main 0e9c913] Revert "Add a reminder"
 Date: Sun Dec 20 17:38:19 2026 +0000
 1 file changed, 1 deletion(-)`,
      read: `git log prints its list first. This is the part from git revert.
Git made a new commit that does the opposite of the commit you named. The old commit is still in the history.
The message is Revert plus the old message in quotes.
1 deletion means the line the old commit added is removed again.
This is the safe undo for work you already pushed. Push the revert like any other commit.`,
    },
  },
  "git-stash": {
    title: "Put unfinished work aside",
    tags: "git stash pop list wip save temporary",
    command: `git stash
git stash pop`,
    description:
      "`git stash` clears your edits out of the way. Run the next command when you want them back: `git stash pop`.",
    sample: {
      output: `Saved working directory and index state WIP on main: 0e9c913 Revert "Add a reminder"`,
      read: `Your unfinished edits are put aside. The folder now matches the last commit, so you can switch or pull.
WIP means work in progress. The id and message after it are the commit you were on.
git stash pop brings the edits back and prints git status. git stash list shows what is put aside.`,
    },
  },
  "git-ignore": {
    title: "Never track junk files",
    tags: "gitignore ignore ds_store node_modules untracked",
    command: `printf '.DS_Store\\nnode_modules/\\n' >> .gitignore
git status --short`,
    description:
      "`.gitignore` lists names Git should never offer to save. `.DS_Store` is a Mac Finder file. `node_modules/` is downloaded code that can be rebuilt.",
    sample: {
      output: "?? .gitignore",
      read: `This is git status --short. ?? means untracked.
Before the .gitignore line, .DS_Store and node_modules/ were listed too. Now Git ignores them.
.gitignore itself is a normal file. Add and commit it so everyone who clones gets the same rules.
Ignore only stops new files. A file you already committed stays tracked.`,
    },
  },
  "cfg-list-all": {
    title: "List every Zsh config file on your Mac",
    tags: "locate find zsh config files hidden dotfiles home",
    command: "ls -lah ~ | grep -i zsh",
    description:
      "Shows every hidden `.zsh*` file in your Home folder along with its size and last-modified date, no matter which folder you are currently in.",
    sample: {
      output: `-rw-r--r--  1 ada staff 2.4K Dec 13 09:40 .zshrc
-rw-r--r--  1 ada staff  180B Dec 12 18:02 .zprofile`,
      read: `grep kept only names containing zsh.
.zshrc is the startup file. .zprofile is the login file. The leading dot is why Finder hides them.
-rw-r--r-- is the permissions. ada is the owner. 2.4K and 180B are sizes. The date is the last edit.`,
    },
  },
  "cfg-finder": {
    title: "Open your Home folder in Finder",
    tags: "finder hidden files home folder reveal macos",
    command: "open ~",
    description:
      "Opens `/Users/yourname` in Finder. Once Finder opens, press {{Cmd}}+{{Shift}}+{{.}} to toggle hidden dotfiles like `.zshrc` visible or hidden.",
    sample: {
      output: "",
      read: `open prints nothing. Finder is the result, a window on your home folder.
Press Cmd+Shift+. in that window to see names that start with a dot, including .zshrc.`,
    },
  },
  "cfg-backup": {
    title: "Back up .zshrc before making big changes",
    tags: "backup copy zshrc safe undo restore",
    command: "cp ~/.zshrc ~/.zshrc.backup.$(date +%Y%m%d)",
    description:
      "Saves a dated copy (for example `.zshrc.backup.20261206`). If an edit breaks your prompt, restore it with `cp ~/.zshrc.backup.YYYYMMDD ~/.zshrc`.",
    sample: {
      output: "",
      read: `cp prints nothing when the copy is written.
The new name is .zshrc.backup. plus today's date, from the $(date) part. The original .zshrc is unchanged.
ls -a ~ shows the new name.`,
    },
  },
  "cfg-find-setting": {
    title: "Find which config file holds a setting",
    tags: "grep search zshrc zprofile find where alias setting",
    command: "grep -rn 'btm' ~/.zshrc ~/.zprofile ~/.zsh_aliases 2>/dev/null",
    description:
      "Searches all of your Zsh config files at once and prints the exact filename and line number. Replace `btm` with any word you want to track down.",
    sample: {
      output: "/Users/ada/.zshrc:14:alias top='btm'",
      read: `/Users/ada/.zshrc is the file. 14 is the line number in this example. Yours will differ.
alias top='btm' is the text on that line. It is there only if you saved that alias. top is the short name. btm is the command it runs. The quotes hold the command.
No lines means that word is not in those files. 2>/dev/null hid the errors for files that do not exist yet.`,
    },
  },
  "decode-man": {
    title: "Look up any unknown flag in 2 seconds",
    tags: "man manual help lookup flag unknown command",
    command: "man open",
    description:
      "Opens the built-in manual page for any command. Inside `man`, press {{/}} then type `-e` to jump straight to that flag, and press {{q}} to quit.",
    sample: {
      output: `OPEN(1)                   General Commands Manual                  OPEN(1)

     -e  Causes the file to be opened with TextEdit.`,
      read: `OPEN(1) is the manual for open, section 1.
-e is a flag. The sentence says open uses it for TextEdit.
Another command can use -e for something else.
Press q to leave. q is not printed.`,
    },
  },
  "decode-help": {
    title: "Print a quick flag summary without leaving the prompt",
    tags: "help --help short summary flags usage",
    command: "btm --help",
    description:
      "Most modern tools (`btm`, `brew`, `curl`, `grep`) accept `--help` or `-h` to print a short flag list directly in your terminal.",
    sample: {
      output: `Usage: btm [OPTIONS]
-b, --basic    Basic mode
--battery      Show battery`,
      read: `Usage is the shape of the command. [OPTIONS] means flags go there.
-b and --basic are the same flag, short and long.
--battery is a different flag. The words after the gap are the meaning.
This is a short slice of the real help, not the whole page. It stays in the terminal. You do not press q.
command not found means bottom is not installed yet.`,
    },
  },
  "pipe-redirect": {
    title: "Redirect output and chain commands",
    tags: "pipe redirect file append stderr tee",
    command: `printf 'hello\\n' > out.txt
printf 'again\\n' >> out.txt
cat out.txt`,
    description:
      "The first line replaces out.txt. The second adds a line. cat prints the file. Use `&&` when the next command should run only if this one worked, as in `brew update && brew upgrade`.",
    sample: {
      output: `hello
again`,
      read: `The two printf lines printed nothing. > sent hello into out.txt, replacing whatever was there. >> added again on the next line.
These two lines are cat out.txt. hello is the first line. again is the second.
The file is in the folder you were standing in. cat does not delete it.`,
    },
  },
  "zsh-globs": {
    title: "Recursive file matching with Zsh globs",
    tags: "glob wildcard recursive zsh files find",
    command: `mkdir -p reports archive/old
printf 'a\\n' > reports/jan.csv
printf 'b\\n' > reports/feb.csv
printf 'c\\n' > archive/old/mar.csv
ls **/*.csv`,
    description:
      "The first lines create three small csv files. `**` then searches every nested subfolder. Append `(.)` for files only (`ls *(.)`) or `(/)` for folders only (`ls *(/)`).",
    sample: {
      output: `archive/old/mar.csv
reports/feb.csv
reports/jan.csv`,
      read: `mkdir and printf printed nothing. These three lines are ls.
archive/old and reports are folders. mar.csv, feb.csv, and jan.csv are the files you just wrote. a, b, and c are the one-letter contents, not printed by ls.
ls sorts the paths. ** walked into the nested folders. No lines means nothing matched that pattern.`,
    },
  },
  "clipboard-pipe": {
    title: "Pipe directly to macOS clipboard",
    tags: "pbcopy pbpaste clipboard macos copy paste",
    command: "cat ~/.zshrc | pbcopy",
    description:
      "Copies output straight to your clipboard. Reverse it with `pbpaste > notes.txt` to save clipboard text to a file.",
    sample: {
      output: "",
      read: `No output means the text of ~/.zshrc went to the clipboard, not the screen.
~ is your home. .zshrc is the file. Paste somewhere else to see it.`,
    },
  },
  "last-arg": {
    title: "Reuse the last command or argument",
    tags: "history bang sudo repeat last argument",
    command: "sudo !!",
    description:
      "`!!` expands to your entire last command. `!$` expands to the last argument (example: `mkdir reports && cd !$`).",
    sample: {
      output: "Password:",
      read: `!! was replaced with your entire previous command, then sudo ran it.
Password: is sudo waiting. The cursor sits after the colon. Nothing is wrong.
If the previous command was a typo, this repeats the typo.`,
    },
  },
  "grep-folder": {
    title: "Search the file you just wrote",
    tags: "grep search notes.txt milk practice line number",
    command: `mkdir -p practice
printf 'Buy milk\\nCall mom\\nException: out of milk\\nEmail the notes\\n' > practice/notes.txt
grep -rn 'milk' practice`,
    description:
      "The first two lines create practice/notes.txt. grep then prints only the lines that contain milk. -r walks the folder. -n adds line numbers.",
    sample: {
      output: `practice/notes.txt:1:Buy milk
practice/notes.txt:3:Exception: out of milk`,
      read: `mkdir and printf printed nothing. They created the file. This is only grep.
practice/notes.txt is the path. practice is the folder. notes.txt is the file you just wrote.
The colon after .txt is grep's separator, not part of the name.
1 and 3 are line numbers, from -n.
Buy milk is line 1. Exception: out of milk is line 3. The colon after Exception is in the sentence.
Line 2, Call mom, is hidden. Line 4, Email the notes, is hidden. Neither contains milk.
No lines means no match, not an error.`,
    },
  },
  "grep-include": {
    title: "Limit the search to one kind of file",
    tags: "grep filter extension csv include notes",
    command: `printf 'name,status\\nada,denied\\n' > practice/people.csv
grep -rn --include='*.csv' 'denied' practice`,
    description:
      "people.csv is a second file in practice. --include='*.csv' skips notes.txt even though that file is in the same folder.",
    sample: {
      output: "practice/people.csv:2:ada,denied",
      read: `printf printed nothing. It wrote practice/people.csv.
practice/people.csv is the only path, because --include='*.csv' skipped notes.txt.
The colon after .csv is grep's separator. 2 is the line number.
ada,denied is the whole line. The comma splits columns. ada is the name in the first column. denied is the word that matched. It is not a username from the system.
Line 1, name,status, did not match, so it is hidden.`,
    },
  },
  "grep-pipe": {
    title: "Filter another command's output",
    tags: "grep pipe history filter commands",
    command: "history 1 | grep -i 'curl'",
    description:
      "Searches your entire Zsh history for every `curl` command you ran. In Zsh, `history 1` prints from entry 1 instead of only the last 16.",
    sample: {
      output: "  88  curl -sS https://example.com",
      read: `88 is history's index, not a line in a file. The spaces before it are padding.
curl is why it matched. -sS are flags from that old command. https://example.com is the address it used.
This searched your command history, not a file.`,
    },
  },
  "grep-context": {
    title: "Show the lines around a match",
    tags: "grep context notes.txt exception",
    command: "grep -n -C 1 'Exception' practice/notes.txt",
    description:
      "This searches the practice folder from the example above. -C 1 prints one line before the match and one line after it. You named one file, so grep does not repeat notes.txt on every row.",
    sample: {
      output: `2-Call mom
3:Exception: out of milk
4-Email the notes`,
      read: `notes.txt is not repeated, because you named one file. Every row is from practice/notes.txt.
A dash after the number means a neighbor from -C 1. A colon after the number means the match.
2 is Call mom. It does not contain Exception. It is the line before the match.
3 is the match. Exception: out of milk is the whole line. The colon after Exception is part of the sentence.
4 is Email the notes. It is the line after the match. It does not contain Exception.
Line 1, Buy milk, is outside the one-line window, so it is hidden.`,
    },
  },
  "curl-pretty": {
    title: "Fetch and format JSON cleanly",
    tags: "curl json pretty print api python jq",
    command: "curl -sS https://httpbin.org/json | python3 -m json.tool",
    description:
      "macOS ships with `python3 -m json.tool` for instant formatting. If you install `jq` via Brew, pipe to `| jq .` for color and filtering.",
    sample: {
      output: `{
    "slideshow": {
        "author": "Yours Truly",
        "date": "date of publication",
        "title": "Sample Slide Show",
        "slides": [
            {
                "title": "Wake up to WonderWidgets!",
                "type": "all"
            }
        ]
    }
}`,
      read: `python indented the JSON. curl itself printed one line.
slideshow is the only object. It is sample data from httpbin, not your files.
author is Yours Truly. title is Sample Slide Show.
date is the words date of publication, not a calendar date.
slides is a list. This sample keeps the first slide and drops the second. The real page has a second slide titled Overview, plus an items list that contains the word WonderWidgets.
Wake up to WonderWidgets! is that first slide's title. type all is a field on the slide, not a shell command.`,
    },
  },
  "curl-headers": {
    title: "Inspect response headers only",
    tags: "curl headers status redirect head",
    command: "curl -IL https://example.com",
    description:
      "`-I` fetches headers without downloading the body; `-L` follows redirects so you see every hop and final status code.",
    sample: {
      output: `HTTP/2 200 
content-type: text/html; charset=utf-8`,
      read: `One status block. example.com answered directly, so -L did not add a second HTTP line.
HTTP/2 is the protocol. Yours may say HTTP/1.1. 200 means OK. This line has no OK word after the number.
content-type says the page is HTML, in UTF-8.
date and server were left out. This response had no content-length.
There is no page text. -I asked for headers only.`,
    },
  },
  "curl-download": {
    title: "Download a file and keep its name",
    tags: "curl download save file resume",
    command: `curl -fsSLO https://httpbin.org/robots.txt
cat robots.txt`,
    description:
      "Downloads a real tiny file, robots.txt, from httpbin. -O keeps the name from the URL. cat prints what landed. example.com/archive.zip is not a real file, so it is not the example.",
    sample: {
      output: `User-agent: *
Disallow: /deny`,
      read: `curl printed nothing. -s hid the meter. -O saved the file as robots.txt in this folder. -L was unused, because this address did not redirect. -f would have stopped if the server returned an error.
These two lines are cat robots.txt, the file that landed.
User-agent: * means every client. The colon is part of the file, not a separator curl added.
Disallow: /deny means do not fetch the path /deny. * and /deny are the values. This is httpbin's real robots.txt, not a zip file.`,
    },
  },
  "curl-timing": {
    title: "Check HTTP status and response time",
    tags: "curl status code timing latency speed",
    command: "curl -s -o /dev/null -w 'HTTP %{http_code} in %{time_total}s\\n' https://example.com",
    description: "Discards the body (`/dev/null`) and prints only the HTTP code and total elapsed seconds.",
    sample: {
      output: "HTTP 200 in 0.045s",
      read: `The page was thrown away. This one line is the -w format.
HTTP is the word in the format string. 200 is the status. OK. 404 would mean not found. 000 means it never connected.
0.045s is how long that run took. Yours will differ. It is not the size.`,
    },
  },
  "btm-modes": {
    title: "Useful bottom launch flags",
    tags: "bottom btm battery basic top alias",
    command: "btm --battery --process_memory_as_value",
    description:
      "Adds a battery widget and shows exact MB/GB per process instead of percentages. Run `btm -b` for a compact, classic `top`-style layout.",
    note: "Alias idea: `alias top='btm --battery'` (included in the [startup-file builder](#zshrc-builder)).",
    sample: {
      output: `CPU  [||||    ] 12%
PID   CPU%  COMMAND
1888  4.2   node`,
      read: `You are inside bottom, not back at a prompt. The numbers keep changing. Press q to leave. q is not printed.
This is the shape, not a measurement. CPU is the chip. The bars and 12% are how busy it is right now.
PID is the process number. 1888 is an example. CPU% is that one program's share. COMMAND is its name. node is a program.
command not found means bottom is not installed. brew install bottom provides the btm command.`,
    },
  },
  "brew-update": {
    title: "Weekly Homebrew maintenance",
    tags: "brew homebrew update upgrade cleanup maintenance",
    command: "brew update && brew upgrade && brew cleanup",
    description: "Refreshes package lists, installs newer versions, and removes old cached downloads.",
    sample: {
      output: `==> Updating Homebrew...
==> Upgrading 2 outdated packages
==> Cleanup`,
      read: `Each ==> line is one step. Updating downloads the list of new versions.
Upgrading 2 means two tools you had were old, and Homebrew replaced them. Your count will differ.
Cleanup removes old downloads. When the prompt returns, it finished. An Error line means that step failed.`,
    },
  },
  "brew-audit": {
    title: "See only tools you installed directly",
    tags: "brew list leaves info doctor backup",
    command: "brew leaves",
    description:
      "Lists top-level packages without clutter from their sub-dependencies. Run `brew doctor` if anything breaks.",
    sample: {
      output: `ripgrep
bat
fd`,
      read: `Each line is one tool you installed yourself. Dependencies are hidden.
ripgrep, bat, and fd are example names. Your list is whatever you installed.
No lines means Homebrew has no tools you asked for directly.`,
    },
  },
  "brew-upgrades": {
    title: "High-value CLI upgrades via Brew",
    tags: "brew install ripgrep bat fd fzf jq zoxide modern cli",
    command: "brew install ripgrep bat fd fzf jq zoxide",
    description:
      "`rg` (faster grep), `bat` (colorized cat), `fd` (simpler find), `fzf` (fuzzy finder for Ctrl+R), `jq` (JSON filter), `zoxide` (smart cd).",
    sample: {
      output: `==> Pouring ripgrep--14.1.arm64_sequoia.bottle.tar.gz
🍺  /opt/homebrew/bin/rg`,
      read: `Pouring means Homebrew is unpacking a prebuilt copy. The long name is the package, the version, and the Mac type. Yours will differ.
The path is where the program landed. /opt/homebrew/bin is Apple Silicon Homebrew. rg is the command name for ripgrep.
which rg should print that path afterward.`,
    },
  },
  "brew-bundle": {
    title: "Export your Brew setup to a file",
    tags: "brew bundle brewfile backup restore mac",
    command: `brew bundle dump --file=~/Brewfile --force
cat ~/Brewfile`,
    description:
      "The dump writes ~/Brewfile and usually prints nothing. cat shows the lines. Restore on a new Mac with `brew bundle --file=~/Brewfile`.",
    sample: {
      output: `brew "ripgrep"
brew "bat"
cask "ghostty"`,
      read: `brew bundle dump printed nothing. These lines are cat ~/Brewfile.
brew "ripgrep" is one formula you had installed. The quotes are in the file. ripgrep, bat, and ghostty are example names. Yours will differ.
cask is a Mac app, not a command-line formula. ghostty is the terminal app.
Nothing was upgraded. If brew is missing, the first line is command not found and there is no file.`,
    },
  },
  "zsh-case-comp": {
    title: "Case-insensitive Tab completion",
    tags: "zsh autocomplete tab case insensitive zstyle compinit",
    file: "~/.zshrc",
    command: `autoload -Uz compinit && compinit
zstyle ':completion:*' matcher-list 'm:{a-z}={A-Za-z}'`,
    description: "Typing `cd doc` then {{Tab}} completes to `Documents/` without needing capital letters.",
    sample: {
      output: "",
      read: `compinit prints nothing when completion starts cleanly.
After it, Tab can match Downloads even if you type dow.
A complaint about insecure directories means a folder in your path is writable by others. The completion still loads.`,
    },
  },
  "zsh-history-opts": {
    title: "Shared history across Ghostty tabs",
    tags: "zsh history share duplicates space secrets",
    file: "~/.zshrc",
    command: `HISTSIZE=10000
SAVEHIST=10000
setopt SHARE_HISTORY HIST_IGNORE_DUPS HIST_IGNORE_SPACE`,
    description:
      "Shares commands live across open tabs, drops duplicates, and skips saving any command that starts with a leading space (handy for API keys).",
    sample: {
      output: "",
      read: `Assignments and setopt print nothing.
HISTSIZE and SAVEHIST are how many lines to keep. SHARE_HISTORY is why another tab can see them.
They last for this tab only, unless the same lines are in ~/.zshrc.`,
    },
  },
  "zsh-autocd": {
    title: "Skip typing cd before folder names",
    tags: "zsh autocd pushd directory navigation",
    command: "setopt AUTO_CD AUTO_PUSHD PUSHD_IGNORE_DUPS",
    description:
      "Type `~/Downloads` or `..` by itself to enter that folder. Run `dirs -v` to see recent folders, then `cd -2` to jump to slot 2.",
    sample: {
      output: "",
      read: `setopt prints nothing. The options are on for this tab.
After that, typing ~/Downloads alone changes folder. AUTO_PUSHD then prints a stack: the new folder, then the one you left.`,
    },
  },
  "gray-install": {
    title: "Turn on the gray text",
    tags: "zsh autosuggestions gray suggestion install brew history",
    command: "brew install zsh-autosuggestions",
    description:
      "The gray text comes from a small add-on called zsh-autosuggestions. Already seeing it? Skip this. If not, install it, then keep **Gray suggestions** ticked in the [startup file builder](#zshrc-builder). That part loads it each time a tab opens.",
  },
  "tab-accept": {
    title: "Make Tab accept the gray text too",
    tags: "zsh autosuggestions tab accept gray suggestion bindkey right arrow",
    file: "~/.zshrc",
    command: `_tab_accept_or_complete() {
  if [[ -n $POSTDISPLAY ]]; then
    zle autosuggest-accept
  else
    zle expand-or-complete
  fi
}
zle -N _tab_accept_or_complete
bindkey '^I' _tab_accept_or_complete`,
    description:
      "Paste this at the bottom of `~/.zshrc`, below the line that loads the add-on. Save, then run `source ~/.zshrc`. The builder has the same thing as **Tab accepts gray text**, so use one or the other.",
    parts: [
      ["$POSTDISPLAY", "Holds the gray text. The `-n` in front asks whether there is any."],
      ["autosuggest-accept", "There is some, so take it."],
      ["expand-or-complete", "There is none, so do what Tab normally does."],
      ["'^I'", "The code your Mac sends when you press {{Tab}}."],
    ],
    note: "While gray text is showing, Tab takes it and will not complete a name. Type until the gray text is gone, then press Tab. If you use fzf or another tool that takes over Tab, this replaces its Tab key.",
  },
  "zsh-autosuggest-tip": {
    title: "Walk backward through Tab matches",
    tags: "zsh autocomplete shift tab reverse menu",
    command: "bindkey '^[[Z' reverse-menu-complete",
    description:
      "When several names match, {{Tab}} moves forward through them. This makes {{Shift}}+{{Tab}} move back.",
    sample: {
      output: "",
      read: `bindkey prints nothing when the key is accepted.
^[[Z is the code Shift+Tab sends. reverse-menu-complete is the action.
Nothing visible changes until the next Tab completion menu.`,
    },
  },
  "alias-find-all": {
    title: "See all your current aliases",
    tags: "alias list find search existing check",
    command: "alias | sort",
    description:
      "Lists every alias active in your shell in alphabetical order. Pipe to `grep` (example: `alias | grep -i brew`) when you only remember part of a shortcut.",
    sample: {
      output: `ll='ls -lah'
reload='source ~/.zshrc'`,
      read: `Each line is one alias. The short name is left of =.
ll runs ls -lah. reload runs source ~/.zshrc.
The quotes hold the command. No lines means this tab has no aliases.`,
    },
  },
  "alias-dedicated-file": {
    title: "Keep aliases in their own easy-to-find file",
    tags: "alias organize zsh_aliases separate file source",
    command: `touch ~/.zsh_aliases
echo '[ -f ~/.zsh_aliases ] && source ~/.zsh_aliases' >> ~/.zshrc
echo "alias aliases='open -e ~/.zsh_aliases'" >> ~/.zsh_aliases
source ~/.zshrc`,
    description:
      "Creates `~/.zsh_aliases`, wires it into `~/.zshrc`, and adds an `aliases` command so typing one word opens your full list.",
    sample: {
      output: "",
      read: `touch, echo, and source print nothing when they work.
~/.zsh_aliases is the new file. The line added to ~/.zshrc loads it.
Type aliases afterward. command not found means this tab did not re-read the file.`,
    },
  },
  "alias-syntax": {
    title: "Check, bypass, or remove an alias",
    tags: "alias syntax bypass backslash unalias",
    command: `alias greet='echo hello'
whence -v greet`,
    description:
      "The first line makes the nickname and prints nothing. whence tells you what greet runs. `unalias greet` removes it until the next tab.",
    sample: {
      output: "greet is an alias for echo hello",
      read: `The alias line printed nothing. This line is only whence -v.
greet is the word you typed. alias means it is a nickname, not a separate program. echo hello is what it runs.
unalias greet removes it until the next tab. A backslash in front, \\greet, would also skip the nickname, but greet is not a real program, so there is nothing underneath it.`,
    },
  },
  "alias-config-jumps": {
    title: "Automation: one-word config jumps",
    tags: "alias zshrc ghostty config jump reload shortcut",
    command: `alias zrc='open -e ~/.zshrc'
alias gcfg='open -e ~/.config/ghostty/config'
alias reload='source ~/.zshrc'`,
    description:
      "Never hunt for config paths again. Type `zrc` to edit Zsh, `gcfg` to edit Ghostty, and `reload` to apply changes.",
    sample: {
      output: "",
      read: `Defining an alias prints nothing.
zrc, gcfg, and reload are the new words. They do nothing until you type them.
They vanish when the tab closes unless you saved the lines.`,
    },
  },
  "auto-morning": {
    title: "Launch your daily apps in one command",
    tags: "automation alias open apps morning workspace macos",
    command: `alias workstart='open -a "Google Chrome" && open -a Slack && open -a Calendar'`,
    description:
      "Swap in any app names from `/Applications`. You can also append a URL (`open https://mail.google.com`) to open key tabs at the same time.",
    sample: {
      output: "",
      read: `Defining the alias prints nothing. The apps do not open yet.
Type workstart and Finder launches the apps named in the quotes. The terminal stays quiet.`,
    },
  },
  "auto-disk": {
    title: "Spot big files or recent downloads fast",
    tags: "automation alias disk space big files downloads recent",
    command: `alias bigfiles='du -ah . 2>/dev/null | sort -rh | head -n 10'
alias recent='command ls -lt ~/Downloads | head -n 15'`,
    description:
      "`bigfiles` ranks the 10 largest items in the current folder; `recent` lists the newest 15 files in Downloads. `command ls` means the real `ls`, even if you give `ls` a new meaning later.",
    sample: {
      output: `1.2G	./Library
40M	./Downloads/archive.zip`,
      read: `Biggest first. The size is on the left. A tab separates it from the path.
./ means this folder. Library is a folder. Downloads/archive.zip is a file inside Downloads.
1.2G, 40M, Library, and archive.zip are one example. Your ten lines are whatever is largest where you are standing.
This is a listing, not a delete. On a Mac, sort -h may be missing unless GNU sort is installed. The alias then prints an error from sort instead of this list.`,
    },
  },
  "auto-network": {
    title: "Flush macOS DNS & check public IP",
    tags: "automation alias dns flush ip network macos curl",
    command: `alias flushdns='sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder'
alias myip='curl -sS https://ifconfig.me && echo'`,
    description:
      "`flushdns` clears stale DNS lookups after switching Wi-Fi or VPNs; `myip` prints your current external IP address.",
    sample: {
      output: "203.0.113.10",
      read: `flushdns prints nothing, or asks for your password because of sudo.
This one line is myip. It is a public IPv4 address. 203.0.113.10 is a documentation example. Yours will be your real address, still one line.`,
    },
  },
  "auto-bak": {
    title: "Function: one-command dated file backup",
    tags: "automation function backup snapshot file copy date",
    command: `bak() { cp -r "$1" "$1.bak.$(date +%Y%m%d-%H%M)"; }`,
    description:
      "Run `bak ~/.zshrc` or `bak report.csv` before editing to create a timestamped backup copy right next to the original.",
    sample: {
      output: "",
      read: `The function definition prints nothing. The copy happens when you later type bak and a filename.
bak notes.txt writes notes.txt.bak. plus the date and time, beside the original. notes.txt itself stays.`,
    },
  },
  "fn-mkcd": {
    title: "Function: create and enter a folder",
    tags: "function mkcd mkdir cd create folder",
    command: `mkcd() { mkdir -p "$1" && cd "$1"; }`,
    description:
      "Run `mkcd projects/demo` to create nested folders and jump straight inside. `$1` holds the first argument you pass.",
    sample: {
      output: "",
      read: `The function definition prints nothing.
Later, mkcd projects/demo prints nothing and leaves you inside demo. projects and demo are folders it created. pwd ends in demo.`,
    },
  },
  "fn-port": {
    title: "Function: see what is using a port",
    tags: "function port lsof network listening debug",
    command: `port() { lsof -nP -iTCP:"$1" -sTCP:LISTEN; }`,
    description: "Run `port 3000` to see which local app holds port 3000 when a dev server refuses to start.",
    sample: {
      output: `COMMAND  PID USER  NAME
node    1888 ada   TCP *:3000 (LISTEN)`,
      read: `COMMAND is the program. PID is its number. USER is the account.
TCP *:3000 (LISTEN) means it is waiting on port 3000, on every network address. 3000 is the number you passed to port.
No rows means nothing is listening there.`,
    },
  },
  "fn-curljson": {
    title: "Function: quick pretty JSON fetch",
    tags: "function curl json api pretty shortcut",
    command: `cjson() { curl -sSL "$1" | python3 -m json.tool; }`,
    description:
      "Run `cjson https://httpbin.org/json` to fetch any JSON endpoint and print formatted output in one command.",
    sample: {
      output: `{
    "slideshow": {
        "author": "Yours Truly",
        "date": "date of publication",
        "title": "Sample Slide Show"
    }
}`,
      read: `This is cjson https://httpbin.org/json. python indented it.
slideshow is the only object. author is Yours Truly. title is Sample Slide Show.
date is the words date of publication, not a calendar day.
slides was left out of this sample. The real page includes it. The first slide title is Wake up to WonderWidgets!
A different URL prints that URL's fields. A line that starts with curl: means the address failed before any JSON arrived.`,
    },
  },
  "auto-keepawake": {
    title: "Keep your Mac awake during long tasks",
    tags: "automation alias caffeinate awake sleep macos",
    command: "alias awake='caffeinate -di'",
    description:
      "Prevents display and idle sleep until you press {{Ctrl}}+{{C}}. Built into macOS with nothing to install.",
    sample: {
      output: "",
      read: `No new prompt means caffeinate is still running. The Mac stays awake.
The tab is waiting, not frozen.
Ctrl+C prints ^C, then %. Sleep is allowed again after that.`,
    },
  },
  // ---- more cards ----
  "which-shell": {
    title: "Check which shell you are in",
    tags: "shell zsh echo which",
    command: "echo $SHELL",
    description: "This guide is for Zsh. The answer should end in `zsh`.",
    sample: {
      output: "/bin/zsh",
      read: "The last word is the shell. `zsh` is the one this guide teaches.\nZsh is the standard shell on a current Mac. If yours says `/bin/bash`, most of the guide still works, but the startup file has a different name.",
    },
  },
  "zshrc-check": {
    title: "Check the file really has your line",
    tags: "zshrc saved grep alias ll check",
    command: `grep -n "alias ll" ~/.zshrc`,
    description: "A line number means the words are saved in the file. No line means you did not save.",
  },
  "zshrc-source": {
    title: "Tell this tab to read the file",
    tags: "zshrc source reload tab",
    command: "source ~/.zshrc",
    description: "This reloads the tab you are in. Other open tabs do not notice until you do the same there.",
  },
  "zshrc-try": {
    title: "Use the new command",
    tags: "zshrc ll try alias",
    command: "ll",
    description: "`ll` should list files in detail. `command not found` means the save or the reload did not happen.",
  },
  "brew-install": {
    title: "Install a tool, then prove you can see it",
    tags: "brew install ripgrep which path",
    command: "brew install ripgrep\nwhich rg",
    description:
      "Homebrew puts the program in its own folder. `which rg` should print a path. Nothing means the computer cannot see it yet.",
  },
  "curl-first": {
    title: "Ask for a page",
    tags: "curl fetch page get first quiet",
    command: "curl -sS https://example.com",
    description:
      "`-s` hides the progress meter and also hides errors. `-S` shows errors again. `-sS` is both. This only looks. It does not send your data.",
  },
  "grep-one-file": {
    title: "Search one file",
    tags: "grep one file line number error",
    command: `printf 'Buy milk\\nerror: out of milk\\nEmail the notes\\n' > notes.txt
grep -n 'error' notes.txt`,
    description:
      "The first line makes `notes.txt` ([why printf and not echo?](#echo-printf)). The word you want goes in single quotes. `-n` adds the line number.",
    sample: {
      output: "2:error: out of milk",
      read: "printf prints nothing. It wrote three lines into notes.txt.\n2 is the line number. Lines 1 and 3 did not match, so they are hidden.\nThe colon after 2 is grep's separator. The colon after error belongs to that sentence.\nThe filename is not printed, because you searched one file.",
    },
  },
  "grep-no-match": {
    title: "Search for a word that is not there",
    tags: "grep no match empty silence",
    command: "grep -n 'missing' notes.txt",
    description: "If nothing prints, nothing matched. That is an answer, not an error.",
    sample: {
      output: "",
      read: "notes.txt was opened. The word missing was not on any line.\nNo such file or directory would mean notes.txt is not in this folder.",
    },
  },
  "regex-file": {
    title: "Make a file with something to match",
    tags: "regex practice file printf",
    command: `printf '%s\\n' 'Buy milk' 'Call mom' 'error: disk full' 'ERROR: timeout' 'notes.txt' 'color and colour' 'port 404' > shapes.txt`,
    description: "Seven short lines, close to the ones in the [tester](#regex-try).",
    sample: { output: "", read: "No output means the file was written. `cat shapes.txt` prints it back." },
  },
  "regex-or": {
    title: "Match either of two words",
    tags: "regex or bar grep E error port",
    command: "grep -n -E 'error|port' shapes.txt",
    description: '`-E` turns the bar into "or". Without `-E`, grep looks for a real bar and finds nothing.',
    sample: {
      output: "3:error: disk full\n7:port 404",
      read: "Line 3 has error. Line 7 has port.\nLine 4 says ERROR in capitals, so it did not match. Add `-i` to ignore capitals.",
    },
  },
  "regex-digits": {
    title: "Match only the digits",
    tags: "regex digits plus o only matching",
    command: "grep -o -E '[0-9]+' shapes.txt",
    description: "`-o` prints only the part that matched, not the whole line.",
    sample: { output: "404", read: "One line has digits, port 404. `-o` dropped the word port." },
  },
};

export const tables = {
  "git-save": {
    headers: ["Where the change is", "How it got there", "How to see it"],
    rows: [
      {
        tags: "working folder edit untracked modified",
        cells: ["Your folder", "You edited or created a file", "`git status`, `git diff`"],
      },
      {
        tags: "staging area index staged add",
        cells: ["Staged, ready for the next commit", "`git add notes.txt`", "`git diff --staged`"],
      },
      {
        tags: "commit history snapshot local",
        cells: ["A commit on this computer", '`git commit -m "message"`', "`git log --oneline`"],
      },
    ],
  },
  "git-undo": {
    headers: ["The mistake", "Undo", "What you lose"],
    rows: [
      {
        tags: "undo edit discard restore",
        cells: [
          "You edited a file and want the old version",
          "`git restore notes.txt`",
          "The edit. Git never had a copy",
        ],
      },
      {
        tags: "unstage restore staged add",
        cells: [
          "You added a file by mistake",
          "`git restore --staged notes.txt`",
          "Nothing. The edit stays in the file",
        ],
      },
      {
        tags: "amend commit message typo",
        cells: [
          "The last commit has a typo in its message, not pushed",
          '`git commit --amend -m "New message"`',
          "The old message",
        ],
      },
      {
        tags: "revert pushed commit undo",
        cells: ["A commit you already pushed was wrong", "`git revert 6b91b9a`", "Nothing. A new commit undoes it"],
      },
      {
        tags: "stash put aside unfinished",
        cells: ["Half-done work is in the way", "`git stash`, later `git stash pop`", "Nothing. It waits in the stash"],
      },
    ],
  },
  "config-files": {
    headers: ["Config File", "What It Controls", "When You Edit It"],
    rows: [
      {
        tags: "zshrc config file aliases prompt autocomplete",
        cells: [
          "`~/.zshrc`",
          "Aliases, functions, autocomplete, history, and prompt",
          "95% of your customizations go here",
        ],
      },
      {
        tags: "zprofile config file brew path login",
        cells: [
          "`~/.zprofile`",
          "Login environment variables and Homebrew `PATH`",
          "Rarely; Homebrew writes here during install",
        ],
      },
      {
        tags: "zsh_aliases config file shortcuts separate",
        cells: [
          "`~/.zsh_aliases`",
          "Optional separate file just for your aliases",
          "Create this once you pass ~15 aliases",
        ],
      },
      {
        tags: "zsh_history config file past commands",
        cells: [
          "`~/.zsh_history`",
          "Saved log of every command you ran",
          "Read-only reference; search it with {{Ctrl}}+{{R}}",
        ],
      },
      {
        tags: "ghostty config file font theme window",
        cells: [
          "`~/.config/ghostty/config`",
          "Ghostty font, theme, opacity, and keybinds",
          "Press {{Cmd}}+{{,}} inside Ghostty",
        ],
      },
    ],
  },
  "tab-or-arrow": {
    headers: ["Press", "What it does", "Where it looks"],
    rows: [
      {
        tags: "tab complete name file folder",
        cells: ["{{Tab}}", "Finishes the name you are typing", "Files, folders, and commands on your Mac"],
      },
      {
        tags: "right arrow accept gray suggestion autosuggestions",
        cells: ["{{→}}", "Accepts all of the gray text", "Commands you ran before"],
      },
      {
        tags: "ctrl r search history",
        cells: ["{{Ctrl}}+{{R}}", "Searches for an older command", "Commands you ran before"],
      },
    ],
  },
  "marks-left": {
    headers: ["You see", "What it means", "What you do"],
    rows: [
      {
        tags: "prompt percent zsh left",
        cells: [
          "`%`",
          "Zsh is ready. This is the normal prompt on a Mac.",
          "Type your command after it.",
        ],
      },
      {
        tags: "prompt dollar bash tutorial left",
        cells: [
          "`$`",
          "Bash is ready. Tutorials also print it to mean \"type this in a terminal\", whichever shell you use.",
          "Type only what comes after it. `$ ls` means type `ls`.",
        ],
      },
      {
        tags: "prompt hash root administrator tutorial comment left",
        cells: [
          "`#`",
          "On your screen: you are the administrator. In a tutorial: either run this as administrator, or it is a note to the reader.",
          "On your screen, type `exit`. In a tutorial, if the rest is a plain sentence, skip it. If it is a command, it probably needs `sudo` in front.",
        ],
      },
      {
        tags: "prompt quote dquote unfinished stuck left",
        cells: [
          "`quote>` or `dquote>`",
          "You opened a quote and did not close it, so Zsh is waiting for the rest.",
          "Type the missing quote, or press {{Ctrl}}+{{C}} to start over.",
        ],
      },
      {
        tags: "prompt continuation bash tutorial left",
        cells: [
          "`>`",
          "In a tutorial: the command above continues on this line.",
          "Leave the `>` out and type the rest.",
        ],
      },
    ],
  },
  "marks-inside": {
    headers: ["You see", "What it means", "Example"],
    rows: [
      {
        tags: "dollar variable value inside",
        cells: [
          "`$` then a name",
          "Swap in a stored value.",
          "`echo $HOME` prints `/Users/ada`",
        ],
      },
      {
        tags: "dollar parentheses command substitution inside",
        cells: [
          "`$( )`",
          "Run what is inside first, then use its output.",
          "`echo \"Today is $(date +%A)\"`",
        ],
      },
      {
        tags: "dollar question status exit inside",
        cells: [
          "`$?`",
          "Did the last command work? `0` means yes.",
          "`echo $?`",
        ],
      },
      {
        tags: "dollar regex end of line inside",
        cells: [
          "`$` at the end of a grep pattern",
          "The end of a line.",
          "`grep 'milk$' notes.txt`",
        ],
      },
      {
        tags: "percent placeholder printf date format inside",
        cells: [
          "`%` then a letter",
          "A blank that the command fills in.",
          "`date +%Y` prints the year",
        ],
      },
      {
        tags: "percent job number kill fg inside",
        cells: [
          "`%` then a number",
          "A paused or background job in this tab.",
          "`kill %1` stops job 1",
        ],
      },
      {
        tags: "hash comment note file zshrc inside",
        cells: [
          "`#` in a file such as `~/.zshrc`, even at the start of a line",
          "A note for people. Zsh skips the rest of the line.",
          "`alias ll='ls -lah'  # detailed list`",
        ],
      },
      {
        tags: "hash url color inside",
        cells: [
          "`#` in the middle of a word",
          "Just a character.",
          "`#1e1e2e` in Ghostty settings is a color",
        ],
      },
    ],
  },
  "echo-printf-pick": {
    headers: ["You want to", "Use", "Why"],
    rows: [
      {
        tags: "echo variable value",
        cells: [
          "See a stored value",
          "`echo $SHELL`",
          "Short, and it ends the line for you.",
        ],
      },
      {
        tags: "echo append one line",
        cells: [
          "Add one line to a file",
          "`echo 'Buy milk' >> notes.txt`",
          "One plain line needs nothing more.",
        ],
      },
      {
        tags: "printf several lines file",
        cells: [
          "Write several lines at once",
          "`printf 'Buy milk\\nCall mom\\n' > notes.txt`",
          "Each `\\n` ends a line.",
        ],
      },
      {
        tags: "printf list items %s",
        cells: [
          "Put each item on its own line",
          "`printf '%s\\n' milk eggs bread`",
          "`%s` is a blank. printf repeats the pattern for every item.",
        ],
      },
      {
        tags: "printf clipboard no newline pbcopy",
        cells: [
          "Copy text with no line ending",
          "`printf '%s' 'hello' | pbcopy`",
          "echo would add a line ending that shows up when you paste.",
        ],
      },
      {
        tags: "printf percent backslash exact",
        cells: [
          "Print text that contains `%` or `\\`",
          "`printf '%s\\n' '100% done'`",
          "`%s` prints it untouched. In `printf '100% done\\n'`, printf reads the `%` as a blank and garbles the text.",
        ],
      },
    ],
  },
  "mac-translate": {
    headers: ["The tutorial says", "On your Mac", "Why"],
    rows: [
      {
        tags: "linux apt install brew",
        cells: [
          "`sudo apt install tree`",
          "`brew install tree`",
          "Homebrew does this job, and it does not want `sudo`.",
        ],
      },
      {
        tags: "linux home users path",
        cells: [
          "`/home/you`",
          "`/Users/you`",
          "Or write `~`, which works in both.",
        ],
      },
      {
        tags: "linux bashrc zshrc",
        cells: [
          "`~/.bashrc`",
          "`~/.zshrc`",
          "Your shell is Zsh, not Bash.",
        ],
      },
      {
        tags: "linux xdg-open open",
        cells: [
          "`xdg-open notes.txt`",
          "`open notes.txt`",
          "Same job, different name.",
        ],
      },
      {
        tags: "linux xclip clipboard pbcopy",
        cells: [
          "`| xclip`",
          "`| pbcopy`",
          "`pbpaste` prints the clipboard back.",
        ],
      },
      {
        tags: "linux sed in place",
        cells: [
          "`sed -i 's/a/b/' f.txt`",
          "`sed -i '' 's/a/b/' f.txt`",
          "Mac `sed` expects a backup ending after `-i`. The empty quotes mean no backup.",
        ],
      },
      {
        tags: "linux date yesterday",
        cells: [
          "`date -d yesterday`",
          "`date -v-1d`",
          "Mac `date` moves the clock with `-v`.",
        ],
      },
      {
        tags: "linux grep perl -P",
        cells: [
          "`grep -P`",
          "`grep -E`, or `rg -P`",
          "Mac `grep` has no `-P`.",
        ],
      },
    ],
  },
  "decode-flags-1": {
    headers: ["Suffix / Symbol", "Plain Meaning"],
    rows: [
      {
        tags: "rc zshrc run commands suffix config",
        cells: ["`rc` (in `.zshrc`)", "**Run Commands**: startup file that runs automatically when the program opens"],
      },
      {
        tags: "dot hidden dotfile leading period",
        cells: ["Leading `.`", "**Hidden file** (invisible in Finder until {{Cmd}}+{{Shift}}+{{.}})"],
      },
      {
        tags: "tilde home directory path",
        cells: ["`~`", "**Home folder** shortcut (`/Users/yourname`)"],
      },
      {
        tags: "dot current parent folder path",
        cells: ["`.` / `..`", "**Current folder** / **Parent folder** (one level up)"],
      },
      {
        tags: "pipe chain output input",
        cells: ["`|` (pipe)", "Send output from the left command into the right command"],
      },
      {
        tags: "redirect overwrite append file",
        cells: ["`>` / `>>`", "Save output to a file: `>` overwrites; `>>` appends to the bottom"],
      },
      {
        tags: "and chain success conditional",
        cells: ["`&&`", "Run the second command only if the first succeeds"],
      },
      {
        tags: "dev null stderr silence errors",
        cells: ["`2>/dev/null`", "Hide error messages (sends error stream `2` to the null discard bin)"],
      },
    ],
  },
  "decode-flags-2": {
    headers: ["Common Flag", "Typical Meaning"],
    rows: [
      {
        tags: "flag -e open textedit grep pattern",
        cells: ["`-e`", "Open in TextEdit (`open -e`) or specify a pattern (`grep -e`)"],
      },
      {
        tags: "flag -a all hidden app",
        cells: ["`-a`", "Show all/hidden files (`ls -a`) or choose an app (`open -a Slack`)"],
      },
      {
        tags: "flag -r recursive folders subfolders",
        cells: ["`-r` / `-R`", "**Recursive**: apply into all nested subfolders (`grep -r`, `cp -r`)"],
      },
      {
        tags: "flag -i ignore case interactive headers",
        cells: ["`-i`", "**Ignore case** (`grep -i`), prompt before overwrite (`rm -i`), or show headers (`curl -i`)"],
      },
      {
        tags: "flag -l long list filenames",
        cells: ["`-l`", "**Long details** (`ls -l`) or matching filenames only (`grep -l`)"],
      },
      {
        tags: "flag -h human readable help",
        cells: ["`-h` / `--help`", "**Human-readable sizes** like KB/MB (`ls -h`, `du -h`), or print help text"],
      },
      {
        tags: "flag -n line numbers count",
        cells: ["`-n`", "**Line numbers** (`grep -n`) or limit count (`head -n 10`)"],
      },
      {
        tags: "flag -v verbose invert",
        cells: ["`-v`", "**Verbose** debug output (`curl -v`), or invert match (`grep -v`)"],
      },
      {
        tags: "flag -f force file",
        cells: ["`-f`", "**Force** without prompting (`rm -f`) or read from a file"],
      },
    ],
  },
  "shortcuts-1": {
    headers: ["Ghostty (macOS)", "Action"],
    rows: [
      {
        tags: "ghostty tab new shortcut",
        cells: ["{{Cmd}}+{{T}}", "Open a new tab"],
      },
      {
        tags: "ghostty split pane right vertical",
        cells: ["{{Cmd}}+{{D}}", "Split pane vertically (side by side)"],
      },
      {
        tags: "ghostty split pane down horizontal",
        cells: ["{{Cmd}}+{{Shift}}+{{D}}", "Split pane horizontally (stacked)"],
      },
      {
        tags: "ghostty focus move pane arrow",
        cells: ["{{Cmd}}+{{Opt}}+{{Arrow}}", "Move focus between split panes"],
      },
      {
        tags: "ghostty zoom maximize split pane",
        cells: ["{{Cmd}}+{{Shift}}+{{Enter}}", "Zoom current split to full window"],
      },
      {
        tags: "ghostty close pane tab",
        cells: ["{{Cmd}}+{{W}}", "Close active pane or tab"],
      },
      {
        tags: "ghostty reload config settings",
        cells: ["{{Cmd}}+{{Shift}}+{{,}}", "Reload Ghostty config in place"],
      },
    ],
  },
  "shortcuts-2": {
    headers: ["Zsh Line Editing", "Action"],
    rows: [
      {
        tags: "zsh cursor start beginning line",
        cells: ["{{Ctrl}}+{{A}}", "Jump to start of line"],
      },
      {
        tags: "zsh cursor end line",
        cells: ["{{Ctrl}}+{{E}}", "Jump to end of line"],
      },
      {
        tags: "zsh delete word backward",
        cells: ["{{Ctrl}}+{{W}}", "Delete previous word"],
      },
      {
        tags: "zsh delete clear line",
        cells: ["{{Ctrl}}+{{U}}", "Clear from cursor to start of line"],
      },
      {
        tags: "zsh delete kill end line",
        cells: ["{{Ctrl}}+{{K}}", "Delete from cursor to end of line"],
      },
      {
        tags: "zsh history reverse search",
        cells: ["{{Ctrl}}+{{R}}", "Search past commands interactively"],
      },
      {
        tags: "zsh clear screen cancel stop",
        cells: ["{{Ctrl}}+{{L}} / {{Ctrl}}+{{C}}", "Clear screen / cancel running command"],
      },
    ],
  },
  "bottom-brew": {
    headers: ["Inside bottom (btm)", "Action"],
    rows: [
      {
        tags: "bottom btm top search process filter",
        cells: ["{{/}}", "Filter processes by name"],
      },
      {
        tags: "bottom btm sort cpu memory",
        cells: ["{{c}} / {{m}}", "Sort processes by CPU / Memory"],
      },
      {
        tags: "bottom btm tree hierarchy process",
        cells: ["{{t}}", "Toggle process tree view"],
      },
      {
        tags: "bottom btm kill terminate process",
        cells: ["{{dd}}", "Kill selected process (prompts first)"],
      },
      {
        tags: "bottom btm expand zoom widget",
        cells: ["{{e}}", "Expand focused widget to full screen"],
      },
      {
        tags: "bottom btm help quit",
        cells: ["{{?}} / {{q}}", "Show all keys / quit bottom"],
      },
    ],
  },
};
