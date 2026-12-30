// Pure functions behind the interactive builders: choices in, command + sample output out.
// Nothing here touches the page.

import { ezaZshrcBlock } from "./eza.js";

export const grepFlags = [
    {
      value: `-r`,
      label: `recursive`,
      note: `searches subfolders recursively`,
      defaultOn: true,
    },
    {
      value: `-n`,
      label: `line numbers`,
      note: `prints line numbers`,
      defaultOn: true,
    },
    {
      value: `-i`,
      label: `ignore case`,
      note: `ignores upper/lowercase`,
      defaultOn: true,
    },
    {
      value: `-E`,
      label: `regex (OR/groups)`,
      note: `enables extended regex (|, +, ?)`,
      defaultOn: true,
    },
    {
      value: `-v`,
      label: `invert (exclude)`,
      note: `returns lines that do not match`,
      defaultOn: false,
    },
    {
      value: `-w`,
      label: `whole word`,
      note: `matches whole words only`,
      defaultOn: false,
    },
    {
      value: `-l`,
      label: `filenames only`,
      note: `lists matching filenames only`,
      defaultOn: false,
    },
    {
      value: `-c`,
      label: `count matches`,
      note: `prints match counts per file`,
      defaultOn: false,
    },
    {
      value: `-C 2`,
      label: `2 lines context`,
      note: `shows 2 lines above and below each match`,
      defaultOn: false,
    },
  ],
  curlFlags = [
    {
      value: `-sS`,
      label: `quiet, show errors`,
      note: `hides the progress meter while keeping error messages`,
      defaultOn: true,
    },
    {
      value: `-L`,
      label: `follow redirects`,
      note: `follows HTTP redirects`,
      defaultOn: true,
    },
    {
      value: `-i`,
      label: `include headers`,
      note: `prints response headers above the body`,
      defaultOn: false,
    },
    {
      value: `-v`,
      label: `verbose debug`,
      note: `prints full TLS and request debug details`,
      defaultOn: false,
    },
    {
      value: `pretty`,
      label: `pipe to pretty JSON`,
      note: `formats JSON output with python3`,
      defaultOn: false,
    },
  ],
  curlMethods = [`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`],
  aliasModes = [
    {
      value: `line`,
      label: `Line to paste in ~/.zshrc`,
    },
    {
      value: `append`,
      label: `One-liner to save & activate now`,
    },
    {
      value: `separate`,
      label: `Save to ~/.zsh_aliases`,
    },
  ],
  zshrcModules = [
    {
      key: `suggest`,
      title: `Gray suggestions`,
      sub: `Load zsh-autosuggestions if Homebrew installed it`,
      defaultOn: true,
    },
    {
      key: `tab`,
      title: `Tab accepts gray text`,
      sub: `Tab takes the suggestion, or completes a name when there is none`,
      defaultOn: false,
    },
    {
      key: `brew`,
      title: `Homebrew shortcuts`,
      sub: `Adds brewup and brewbackup`,
      defaultOn: true,
    },
    {
      key: `nav`,
      title: `Navigation & ls aliases`,
      sub: `ll, la, .., ..., plus AUTO_CD`,
      defaultOn: true,
    },
    {
      key: `eza`,
      title: `eza listings`,
      sub: `ll, la, l, lt, lnew, lbig, cl(). Skipped if eza is missing`,
      defaultOn: true,
    },
    {
      key: `grep`,
      title: `Better grep defaults`,
      sub: `Color highlights and skips .git`,
      defaultOn: true,
    },
    {
      key: `curl`,
      title: `curl helpers`,
      sub: `myip, headers, httpcode, cjson()`,
      defaultOn: true,
    },
    {
      key: `history`,
      title: `Smart history & completion`,
      sub: `Shared history, ignore space, case-insensitive Tab`,
      defaultOn: true,
    },
    {
      key: `safety`,
      title: `Safe file prompts`,
      sub: `Ask before rm, cp, or mv overwrites`,
      defaultOn: false,
    },
    {
      key: `helpers`,
      title: `Config jumps & utility functions`,
      sub: `zrc, gcfg, aliases, reload, mkcd(), bak(), port()`,
      defaultOn: true,
    },
    {
      key: `automations`,
      title: `Everyday Mac automations`,
      sub: `bigfiles, recent, flushdns, awake`,
      defaultOn: true,
    },
  ],
  zshrcBlocks = {
    suggest: `# --- Gray history suggestions ---
# First: brew install zsh-autosuggestions
# Save this file, then run: source ~/.zshrc
# Right arrow accepts the gray text.
ZSH_SUGGEST="$(brew --prefix 2>/dev/null)/share/zsh-autosuggestions/zsh-autosuggestions.zsh"
[ -f "$ZSH_SUGGEST" ] && source "$ZSH_SUGGEST"`,
    tab: `# --- Tab accepts the gray text, or completes a name ---
_tab_accept_or_complete() {
  if [[ -n $POSTDISPLAY ]]; then
    zle autosuggest-accept
  else
    zle expand-or-complete
  fi
}
zle -N _tab_accept_or_complete
bindkey '^I' _tab_accept_or_complete`,
    brew: `# --- Homebrew Maintenance ---
alias brewup='brew update && brew upgrade && brew cleanup'
alias brewbackup='brew bundle dump --file=~/Brewfile --force'`,
    nav: `# --- Navigation & Listing ---
setopt AUTO_CD AUTO_PUSHD PUSHD_IGNORE_DUPS
alias ll='ls -lah'
alias la='ls -A'
alias ..='cd ..'
alias ...='cd ../..'`,
    eza: ezaZshrcBlock,
    grep: `# --- grep Defaults ---
alias grep='grep --color=auto --exclude-dir={.git,node_modules}'
alias grepi='grep -rni'`,
    curl: `# --- curl Helpers ---
alias myip='curl -sS https://ifconfig.me && echo'
alias headers='curl -IL'
alias httpcode="curl -s -o /dev/null -w 'HTTP %{http_code} in %{time_total}s\\n'"
cjson() { curl -sSL "$1" | python3 -m json.tool; }`,
    history: `# --- History & Case-Insensitive Completion ---
HISTSIZE=10000
SAVEHIST=10000
setopt SHARE_HISTORY HIST_IGNORE_DUPS HIST_IGNORE_SPACE
autoload -Uz compinit && compinit
zstyle ':completion:*' matcher-list 'm:{a-z}={A-Za-z}'
bindkey '^[[Z' reverse-menu-complete`,
    safety: `# --- Safe File Prompts ---
alias rm='rm -i'
alias cp='cp -i'
alias mv='mv -i'`,
    helpers: `# --- Config Jumps & Utility Functions ---
alias zrc='open -e ~/.zshrc'
alias gcfg='open -e ~/.config/ghostty/config'
alias zalias='alias | sort'
alias reload='source ~/.zshrc'
[ -f ~/.zsh_aliases ] && source ~/.zsh_aliases
mkcd() { mkdir -p "$1" && cd "$1"; }
bak() { cp -r "$1" "$1.bak.$(date +%Y%m%d-%H%M)"; }
port() { lsof -nP -iTCP:"$1" -sTCP:LISTEN; }`,
    automations: `# --- Everyday Mac Automations ---
alias bigfiles='du -ah . 2>/dev/null | sort -rh | head -n 10'
alias recent='command ls -lt ~/Downloads | head -n 15'
alias flushdns='sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder'
alias awake='caffeinate -di'`,
  };
export function escapeSingle(text) {
  return text.replace(/'/g, `'\\''`);
}
export function buildGrep(pattern, path, flags) {
  let r = [],
    i = [],
    a = [];
  for (let e of grepFlags)
    flags.has(e.value) && (e.value === `-C 2` ? i.push(`-C 2`) : r.push(e.value.slice(1)), a.push(e.note));
  let o = [`grep`];
  (r.length && o.push(`-` + r.join(``)), i.length && o.push(i.join(` `)));
  let s = pattern.trim() || `pattern`,
    c = path.trim() || `.`;
  (o.push(`'` + escapeSingle(s) + `'`), o.push(c));
  let l = a.length
    ? `Runs grep against ${c}: ${a.join(`; `)}.`
    : `Runs a plain case-sensitive search for "${s}" in ${c}.`;
  return {
    cmd: o.join(` `),
    explain: l,
    sample: grepSample(s, c, flags),
  };
}
export const practiceLines = [`Buy milk`, `Call mom`, `Exception: out of milk`, `Email the notes`];
export function looksLikeFile(path) {
  let t = path.split(`/`).filter(Boolean).pop() || path;
  return /\.[A-Za-z0-9]+$/.test(t);
}
export function lineMatches(pattern, line, flags) {
  let r = flags.has(`-i`),
    i = flags.has(`-w`);
  if (flags.has(`-E`))
    try {
      let n = i ? `\\b(?:${pattern})\\b` : pattern;
      return new RegExp(n, r ? `i` : ``).test(line);
    } catch {
      return false;
    }
  let a = pattern.split(`|`)[0]?.trim() || `milk`,
    o = a.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
  return i
    ? RegExp(`\\b${o}\\b`, r ? `i` : ``).test(line)
    : r
      ? line.toLowerCase().includes(a.toLowerCase())
      : line.includes(a);
}
export function grepSample(pattern, path, flags) {
  let r = pattern.trim() || `milk`,
    i = path.trim() || `notes.txt`,
    a = looksLikeFile(i) ? i.replace(/^\.\//, ``) : `${i.replace(/\/$/, ``)}/notes.txt`,
    o = !looksLikeFile(i),
    s = practiceLines.map((e, t) => ({
      n: t + 1,
      line: e,
      match: flags.has(`-v`) ? !lineMatches(r, e, flags) : lineMatches(r, e, flags),
    })),
    c = s.filter((e) => e.match),
    l = `notes.txt is the file from the printf at the top of this builder. Line 1 is Buy milk. Line 2 is Call mom. Line 3 is Exception: out of milk. Line 4 is Email the notes.`;
  if (flags.has(`-l`))
    return {
      output: c.length ? a : ``,
      read: c.length
        ? `${a} is the only text, because -l prints the path and nothing else.
${l}
It is listed because at least one line contains the pattern.`
        : `Nothing printed. None of the four lines matched.
${l}
The file is still there. Empty output is not an error.`,
    };
  if (flags.has(`-c`))
    return {
      output: o ? `${a}:${c.length}` : String(c.length),
      read:
        (o
          ? `${a} is the path. The colon after .txt is grep's separator.
${c.length} is how many lines matched. It is a count, not a line number.
A folder search also prints other files, with 0 when they do not match. This sample only has notes.txt.
`
          : `There is no filename. You named one file, so grep prints only the count.
${c.length} is how many lines matched. It is not a line number.
`) + l,
    };
  if (flags.has(`-C 2`)) {
    let e = new Set();
    for (let t of c) for (let n = t.n - 2; n <= t.n + 2; n += 1) n >= 1 && n <= practiceLines.length && e.add(n);
    let t = flags.has(`-n`),
      r = [...e].sort((e, t) => e - t);
    return {
      output: r.map((e) => {
        let n = practiceLines[e - 1],
          r = s[e - 1].match;
        return !o && !t
          ? n
          : o
            ? t
              ? `${a}${r ? `:` : `-`}${e}${r ? `:` : `-`}${n}`
              : `${a}${r ? `:` : `-`}${n}`
            : `${e}${r ? `:` : `-`}${n}`;
      }).join(`
`),
      read:
        (o
          ? `${a} is repeated so you can see which file the line came from.
`
          : `The name notes.txt is not on each row. You named that one file, so grep assumes you know.
`) +
        (t
          ? `A colon after the line number means that line matched. A dash means it is only a neighbor from -C 2.
`
          : `There are no line numbers because -n is off. With one file, neighbor lines are printed as plain text.
`) +
        r
          .map((e) => {
            let t = practiceLines[e - 1];
            return s[e - 1].match
              ? `Line ${e}, \`${t}\`, matched.
`
              : `Line ${e}, \`${t}\`, is context. It does not match.
`;
          })
          .join(``) +
        "The colon inside `Exception: out of milk` belongs to that sentence, not to grep.\nnotes.txt is the file from the printf at the top of this builder. Line 1 is Buy milk. Line 2 is Call mom. Line 3 is Exception: out of milk. Line 4 is Email the notes.",
    };
  }
  let u = flags.has(`-n`);
  return {
    output: c.map((e) => `${o ? a + `:` : ``}${u ? e.n + `:` : ``}${e.line}`).join(`
`),
    read:
      (c.length
        ? ``
        : `No lines. None of the four lines matched.
`) +
      (o
        ? `${a} at the start of a row is the file. The colon after the name is grep's separator.
`
        : `notes.txt is not printed on the row. You named that one file. -r does not add the name when the path is already one file.
`) +
      (u
        ? `The number is the line in notes.txt. The colon after the number separates it from the text.
`
        : `There is no line number because -n is off.
`) +
      c.map((e) => `Line ${e.n} is \`${e.line}\`. It is printed because it matched.`).join(`
`) +
      (c.length
        ? `
`
        : ``) +
      s.filter((e) => !e.match).map((e) => `Line ${e.n}, \`${e.line}\`, is hidden. It did not match.`).join(`
`) +
      (s.some((e) => !e.match)
        ? `
`
        : ``) +
      "The colon in `Exception: out of milk` is part of the sentence.\nnotes.txt is the file from the printf at the top of this builder. Line 1 is Buy milk. Line 2 is Call mom. Line 3 is Exception: out of milk. Line 4 is Email the notes.",
  };
}
export function buildCurl(method, url, token, body, flags) {
  let a = url.trim() || `https://httpbin.org/get`,
    o = [],
    s = [],
    c = false;
  for (let e of curlFlags) flags.has(e.value) && (e.value === `pretty` ? (c = true) : o.push(e.value), s.push(e.note));
  let l = [],
    u = `curl`;
  (o.length && (u += ` ` + o.join(` `)),
    method === `HEAD`
      ? ((u += ` -I`), s.unshift(`requests headers only (HEAD)`))
      : method === `GET`
        ? s.unshift(`sends an HTTP GET request`)
        : ((u += ` -X ` + method), s.unshift(`sends an HTTP ` + method + ` request`)),
    l.push(u));
  let d = (method === `POST` || method === `PUT` || method === `PATCH`) && body.trim().length > 0;
  d && l.push(`  -H 'Content-Type: application/json'`);
  let f = token.trim();
  (f &&
    (l.push(
      f.startsWith(`$`) ? `  -H "Authorization: Bearer ${f}"` : `  -H 'Authorization: Bearer ${escapeSingle(f)}'`,
    ),
    s.push(`attaches a Bearer auth header`)),
    d && (l.push(`  -d '${escapeSingle(body.trim())}'`), s.push(`sends a JSON payload`)),
    l.push(`  '${escapeSingle(a)}'`));
  let p = l.join(` \\
`);
  return (
    c && method !== `HEAD` && (p += ` | python3 -m json.tool`),
    {
      cmd: p,
      explain: `Targets ${a}: ${s.join(`; `)}.`,
      sample: curlSample(method, c, a, body),
    }
  );
}
export function curlSample(method, pretty, url, body) {
  let i = url.trim() || `https://httpbin.org/get`,
    a = i;
  try {
    a = new URL(i).pathname;
  } catch {
    a = i;
  }
  let o = i.includes(`httpbin.org`),
    s = pretty
      ? `Pretty is on, so python added these line breaks. curl itself printed one line, then python reshaped it.`
      : `Pretty is off, so curl printed this as one long line. The breaks below are only so each field is visible.`;
  if (method === `HEAD`)
    return o && a.startsWith(`/post`)
      ? {
          output: `HTTP/2 405 
allow: OPTIONS, POST
content-type: text/html
content-length: 178`,
          read: `The first line is the status. HTTP/2 is the protocol. Yours may say HTTP/1.1.
405 means this URL refused a headers-only request. https://httpbin.org/post accepts POST, not HEAD.
allow lists the methods that work: OPTIONS and POST.
content-type text/html is an error page, not JSON.
178 is that page's size in bytes.
Other headers, such as date, were left out. There is no body. -I asked for headers only.`,
        }
      : o && a.startsWith(`/json`)
        ? {
            output: `HTTP/2 200 
content-type: application/json
content-length: 429`,
            read: `HTTP/2 is the protocol. 200 means OK.
content-type application/json means the body would be the slideshow JSON. -I did not download it.
429 is the body size in bytes.
Other headers were left out.`,
          }
        : o && a.startsWith(`/get`)
          ? {
              output: `HTTP/2 200 
content-type: application/json
content-length: 201`,
              read: `HTTP/2 is the protocol. 200 means OK.
content-type application/json means the body would be JSON. -I did not download it.
201 is that body's size in bytes. Yours can differ because the origin IP changes the length.
Other headers were left out.`,
            }
          : i.includes(`example.com`)
            ? {
                output: `HTTP/2 200 
content-type: text/html; charset=utf-8`,
                read: `One status line. example.com answered directly, so -L did not add a second HTTP line.
HTTP/2 is the protocol. 200 means OK. This line has no OK word after the number.
content-type says the page is HTML, in UTF-8.
This response had no content-length. date and server were left out.
There is no page text. -I asked for headers only.`,
              }
            : {
                output: `HTTP/2 200 
content-type: text/html`,
                read: `This is only the shape of a headers-only answer. The real lines depend on the URL.
200 means OK. 404 means not found. 405 means this URL does not allow HEAD.
content-type says what the body would have been. There is no body.`,
              };
  if (o && a.startsWith(`/post`) && method !== `POST`)
    return {
      output: `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 3.2 Final//EN">
<title>405 Method Not Allowed</title>
<h1>Method Not Allowed</h1>
<p>The method is not allowed for the requested URL.</p>`,
      read: `This is HTML, not JSON. https://httpbin.org/post refused this method.
405 means Method Not Allowed. The title and the h1 are that same phrase. The p says it again as a sentence.
DOCTYPE is the page's document type, not your data.
Use POST on this URL, or change the URL to https://httpbin.org/get and use GET.`,
    };
  if (o && a.startsWith(`/post`) && method === `POST`) {
    let e = body.trim() || `{"status":"active","limit":10}`,
      t = `    "status": "active",
    "limit": 10`;
    try {
      let n = JSON.parse(e);
      t = Object.entries(n).map(([e, t]) => `    "${e}": ${JSON.stringify(t)}`).join(`,
`);
    } catch {}
    return {
      output: `{
  "url": "${i}",
  "origin": "203.0.113.10",
  "data": ${JSON.stringify(e)},
  "json": {
${t}
  }
}`,
      read:
        s +
        `
url is the address you asked for.
origin is your public IP. 203.0.113.10 is a reserved documentation address, not yours. The real value is one IP, and it will not be this one.
data is your body again, as one string. The backslashes are there because the quotes sit inside a string.
json is httpbin parsing that body into fields. Those names and values are what you typed in JSON Body. They are not curl flags.
headers, args, files, form, and method were left out. method would say POST. headers lists what curl sent, including User-Agent.`,
    };
  }
  return o && a.startsWith(`/get`) && method === `GET`
    ? {
        output: `{
  "url": "${i}",
  "origin": "203.0.113.10"
}`,
        read:
          s +
          `
url is the address you asked for.
origin is your public IP. 203.0.113.10 is a reserved documentation address, not a computer you can visit, and not your IP.
A GET does not have a json field. That field appears when you POST a body to /post.
headers, args, and method were left out. headers would show Accept, Host, and User-Agent. method would say GET.`,
      }
    : o && a.startsWith(`/json`) && method === `GET`
      ? {
          output: `{
  "slideshow": {
    "author": "Yours Truly",
    "date": "date of publication",
    "title": "Sample Slide Show",
    "slides": [
      { "title": "Wake up to WonderWidgets!", "type": "all" },
      { "title": "Overview", "type": "all" }
    ]
  }
}`,
          read:
            s +
            `
slideshow is the only object on this page. It is sample data, not your files.
author is Yours Truly. title is Sample Slide Show.
date is the words date of publication, not a calendar date.
slides is a list. This sample keeps two titles and drops the items list inside the second slide. The real page includes that items list, with the word WonderWidgets in it.
type all is a field on each slide. It is not a shell command.`,
        }
      : i.includes(`example.com`) && method === `GET`
        ? {
            output: `<!doctype html><html lang=en><head><title>Example Domain</title></head><body><p>This domain is for use in documentation examples without needing permission.</p></body></html>`,
            read: `curl prints this as one line. The style and script tags were left out.
doctype html says the page is HTML. lang=en marks it as English. title is Example Domain.
The p says this site is for documentation. It is not your server, and it is not a file you downloaded.`,
          }
        : {
            output: `(no invented body)`,
            read: `This guide does not invent a page for an unknown URL.
POST https://httpbin.org/post echoes your JSON.
GET https://httpbin.org/get returns url and origin.
GET https://httpbin.org/json returns the slideshow.
HEAD https://example.com returns one status line: HTTP/2 200 and content-type text/html.
A line that starts with curl: is an error, before any body.`,
          };
}
export function buildAlias(name, command, mode) {
  let r = (name.trim() || `mycmd`).replace(/\s+/g, ``),
    i = command.trim() || `echo "hello"`,
    a = i.includes(`'`) ? `"` : `'`,
    o = `alias ${r}=${a}${a === `'` ? i : i.replace(/\\/g, `\\\\`).replace(/"/g, `\\"`)}${a}`,
    s = {
      output: ``,
      read: `Nothing printed. That is success.
${r} is the short name. It runs: ${i}
Type ${r} and press Enter to see that command's own output.
Close the tab and it is gone, unless the line is saved in a file Zsh reads at startup.`,
    };
  return mode === `append`
    ? {
        cmd: `echo "${o.replace(/\\/g, `\\\\`).replace(/"/g, `\\"`).replace(/\$/g, `\\$`)}" >> ~/.zshrc && source ~/.zshrc`,
        explain: `Appends the alias to the bottom of ~/.zshrc and reloads Zsh right away so typing "${r}" works immediately.`,
        sample: {
          ...s,
          read:
            s.read +
            `
>> added the line to the bottom of ~/.zshrc. The original file stayed. source re-read it in this tab.`,
        },
      }
    : mode === `separate`
      ? {
          cmd: `echo "${o.replace(/\\/g, `\\\\`).replace(/"/g, `\\"`).replace(/\$/g, `\\$`)}" >> ~/.zsh_aliases && source ~/.zsh_aliases`,
          explain: `Saves the alias to your dedicated ~/.zsh_aliases file and loads it in the current tab.`,
          sample: {
            ...s,
            read:
              s.read +
              `
~/.zsh_aliases is a separate file. This tab re-read it. A new tab will not, until ~/.zshrc loads that file.`,
          },
        }
      : {
          cmd: o,
          file: `~/.zshrc`,
          explain: `Paste this line into ~/.zshrc (open it with: open -e ~/.zshrc), save, then run: source ~/.zshrc`,
          sample: s,
        };
}
export const starterGoals = [
  {
    id: `where`,
    label: `Where am I?`,
    hint: `Print this folder's path`,
  },
  {
    id: `list`,
    label: `What's here?`,
    hint: `List the files around you`,
  },
  {
    id: `home`,
    label: `Go home`,
    hint: `Jump to your home folder`,
  },
  {
    id: `into`,
    label: `Step into a folder`,
    hint: `Move into a folder you name`,
  },
  {
    id: `up`,
    label: `Go up a level`,
    hint: `Leave this folder for its parent`,
  },
  {
    id: `read`,
    label: `Read a file`,
    hint: `Print a file in the terminal`,
  },
  {
    id: `make`,
    label: `Make a folder`,
    hint: `Create a folder and step inside`,
  },
  {
    id: `empty`,
    label: `Make an empty file`,
    hint: `touch creates it. It does not open it`,
  },
  {
    id: `edit`,
    label: `Edit in the terminal`,
    hint: `nano, when you want to change the words`,
  },
  {
    id: `handoff`,
    label: `Hand it to an app`,
    hint: `open, for Finder or TextEdit`,
  },
  {
    id: `copy`,
    label: `Copy a file`,
    hint: `Duplicate a file`,
  },
  {
    id: `move`,
    label: `Rename or move`,
    hint: `Change a name, or put a file somewhere else`,
  },
];
export function quoted(value, fallback) {
  return `'${escapeSingle(value.trim() || fallback)}'`;
}
export const longListing = `total 16
drwxr-xr-x  3 ada staff 128B Dec 13 09:12 .
drwxr-xr-x  5 ada staff 160B Dec 13 09:00 ..
-rw-r--r--  1 ada staff  57B Dec 13 09:12 notes.txt
drwxr-xr-x  3 ada staff  96B Dec 12 18:40 playground`,
  longListingNotes = `total is a block count, not how many names are listed. Your number will differ.
Each row is one name. The last column is that name.
The first character is d for a folder or - for a file. Then three groups of rwx: owner, group, everyone else. r is read, w is write, x is enter or run, - is missing.
The number after the permissions is a link count. 3 on . means this folder plus one child folder. A directory starts at 2, then adds one for each folder inside it. 1 on notes.txt means one name points at that file. 3 on playground means that folder has a child of its own.
ada is the owner. staff is the group every Mac account belongs to.
57B is notes.txt. That is the four lines Buy milk, Call mom, Exception: out of milk, and Email the notes, including each newline. 128B, 160B, and 96B are folder sizes.
The date is when it last changed.
notes.txt is a file. playground is a folder. . is this folder. .. is the parent, one level up.`;
export function buildStarter(goal, showHidden, folder, file, from, to, openHow) {
  if (goal === `where`)
    return {
      cmd: `pwd`,
      explain: `Prints the full path of the folder you are in. You should see something like /Users/yourname. If you are lost, run this before anything else.`,
      sample: {
        output: `/Users/ada/Downloads`,
        read: `One line. This is the folder you are in. It starts with /.
Users is the Mac accounts folder. ada is the account in this example. Yours is your username. Downloads is the folder you are standing in.
The last name is the folder, not a file you opened.`,
      },
    };
  if (goal === `list`)
    return showHidden
      ? {
          cmd: `ls -lah`,
          explain: `Lists every name in this folder, including hidden files that start with a dot, plus sizes a person can read (57B, 4.0K). No output change on disk.`,
          sample: {
            output: longListing,
            read: longListingNotes,
          },
        }
      : {
          cmd: `ls`,
          explain: `Prints the visible names in this folder, one row. Hidden files stay hidden. Nothing is deleted or opened.`,
          sample: {
            output: `Downloads
notes.txt
playground`,
            read: `Each line is one visible name.
Downloads and playground are folders in this example. notes.txt is the four-line practice file. ls does not say which are folders.
Names that start with a dot are hidden, so they are missing here. Your folder prints its own names.`,
          },
        };
  if (goal === `home`)
    return {
      cmd: `cd ~`,
      explain: `Moves you to your home folder. The terminal usually prints nothing. Run pwd afterward and you should see /Users/yourname. Plain cd with no path does the same thing.`,
      sample: {
        output: ``,
        read: `No output is normal. cd succeeded.
Run pwd next. That line is the folder you moved to: /Users/yourname.
An error would say no such file or directory. Silence means it worked.`,
      },
    };
  if (goal === `into`) {
    let e = quoted(folder, `Downloads`);
    return {
      cmd: `cd ${e}`,
      explain: `Moves into ${e}. If Zsh says "no such file or directory", run ls and copy a folder name exactly, including capitals.`,
      sample: {
        output: ``,
        read: `No output means you moved.
Run pwd to see the new folder.
no such file or directory means the name did not match. Check capitals with ls.`,
      },
    };
  }
  if (goal === `up`)
    return {
      cmd: `cd ..`,
      explain: `.. means the parent folder, one level up. pwd afterward shows the shorter path. cd - jumps back to the folder you just left.`,
      sample: {
        output: ``,
        read: `No output means you moved up one folder.
pwd prints the shorter path. The last name is gone.
cd - jumps back and prints the folder you return to, as a full path, not with a tilde.`,
      },
    };
  if (goal === `read`) {
    let e = quoted(file, `notes.txt`);
    return {
      cmd: `cat ${e}`,
      explain: `Prints the whole file ${e} into the terminal. For a long file, use less ${e} instead and press q to leave it. cat does not edit the file.`,
      sample: {
        output: `Buy milk
Call mom
Exception: out of milk
Email the notes`,
        read: `cat prints the inside of the file, not the name. You already typed notes.txt.
Line 1 is Buy milk. Line 2 is Call mom. Line 3 is Exception: out of milk. The colon after Exception is part of the sentence. Line 4 is Email the notes.
cat adds no numbers. The file is unchanged. Create it with the printf on the Search one file page if cat says no such file.`,
      },
    };
  }
  if (goal === `make`) {
    let e = quoted(folder, `playground`);
    return {
      cmd: `mkdir -p ${e} && cd ${e}`,
      explain: `Creates ${e} if it is missing, then steps into it. -p means "don't complain if it already exists." This does not delete an existing folder.`,
      sample: {
        output: ``,
        read: `No output means the folder exists and you are inside it.
pwd confirms the new path. The last name is the folder you created.
It does not delete a folder that was already there.`,
      },
    };
  }
  if (goal === `empty`) {
    let e = quoted(file, `notes.txt`);
    return {
      cmd: `touch ${e}`,
      explain: `Creates ${e} if it is missing. The file is empty. If ${e} already exists, touch does not erase it. It only updates the date. It never opens an editor. Use this when something needs the file to exist, then nano or open -e to put words in it.`,
      sample: {
        output: ``,
        read: `No output means touch finished.
If the file was new, ls -l shows it with size 0. The last column is the name you typed.
If the file already had Buy milk in it, those words are still there. Only the date changed.
Do not use touch to write the list. It does not take the sentence.`,
      },
    };
  }
  if (goal === `edit`) {
    let e = quoted(file, `notes.txt`);
    return {
      cmd: `nano ${e}`,
      explain: `Opens ${e} inside the terminal. Type your changes. Control+O saves. Enter keeps the name. Control+X leaves. Use nano for a short file, including ~/.zshrc, when you want to stay in the terminal. Use less or cat when you only want to read. If you fall into vim instead, type :q and press Enter.`,
      sample: {
        output: `  GNU nano 7.2          notes.txt
Buy milk
Call mom

^G Help   ^O Write Out   ^X Exit`,
        read: `The top line is nano, not your file. GNU nano is the program. 7.2 is its version. notes.txt is the file you opened.
Buy milk and Call mom are the file. A blank line under them is just an empty line.
The bottom row is keys, not text in the file. ^ means the Control key. ^O writes the file. Nano then asks for the name. Press Enter to keep notes.txt. ^X exits.
If you changed the file and did not save, nano asks Y or N before it leaves.`,
      },
    };
  }
  if (goal === `handoff`) {
    let e = quoted(file, `notes.txt`);
    return openHow === `folder`
      ? {
          cmd: `open .`,
          explain: `Opens Finder on the folder you are in. The dot is that folder. Use this when you want to see the files as icons.`,
          sample: {
            output: ``,
            read: `No output is normal. Finder is the result.
. is the folder pwd would print. The window shows its names.`,
          },
        }
      : openHow === `app`
        ? {
            cmd: `open -a Ghostty`,
            explain: `-a names the app. Ghostty is the app, from /Applications, not a file in this folder. Use this to launch a program. open https://example.com opens that address in the browser.`,
            sample: {
              output: ``,
              read: `No output means the app launched, or came forward if it was already running.
-a is the flag that means 'this app'. Ghostty is the name after it.
Unable to find application means that name is not in /Applications. Check the capitals.`,
            },
          }
        : {
            cmd: `open -e ${e}`,
            explain: `-e opens ${e} in TextEdit. Use this when you want a normal window instead of nano. For a PDF or image, drop the -e and use open ${e}, which picks the default app. Before you edit ~/.zshrc this way, choose Format, then Make Plain Text. Rich text will break the shell file. Then run source ~/.zshrc.`,
            sample: {
              output: ``,
              read: `No output means TextEdit opened. The terminal is ready for another command while the window stays open.
-e is the flag that forces TextEdit. The name after it is the file.
The words you see are the file. Save in TextEdit, then come back. cat prints the same words.
The file notes.txt does not exist is the error when the name is wrong. touch can create it first.`,
            },
          };
  }
  return goal === `copy`
    ? {
        cmd: `cp ${quoted(from, `notes.txt`)} ${quoted(to, `notes-copy.txt`)}`,
        explain: `Makes a second file. The original stays put. If the destination name already exists, cp overwrites it without asking, so pick a new name while you are learning.`,
        sample: {
          output: ``,
          read: `No output means the copy was made.
ls should show both names: notes.txt and notes-copy.txt, unless you typed different names.
If the destination already existed, it was replaced.`,
        },
      }
    : {
        cmd: `mv ${quoted(from, `notes.txt`)} ${quoted(to, `done.txt`)}`,
        explain: `Moves or renames. After this, the old name is gone and the new name holds the same file. Same warning as cp: an existing destination gets replaced.`,
        sample: {
          output: ``,
          read: `No output means the rename worked.
The old name is gone. ls shows the new name.
An existing destination would have been replaced.`,
        },
      };
}
export const folders = [
    {
      path: `/`,
      title: `The top of the disk`,
      tone: `look`,
      about: `Every other path starts here. Listing / is safe. Deleting anything here is not.`,
      look: `ls -lah /`,
    },
    {
      path: `/bin`,
      title: `Essential commands`,
      tone: `look`,
      about: `Small programs the system expects, such as ls and cat. On a current Mac, /bin is a shortcut into /usr/bin. Do not put your scripts here.`,
      look: `ls /bin`,
    },
    {
      path: `/sbin`,
      title: `Admin commands`,
      tone: `leave`,
      about: `Tools for managing the machine. Many of them need sudo. On a current Mac this is a shortcut to /usr/sbin.`,
      look: `ls /sbin`,
    },
    {
      path: `/usr`,
      title: `System programs`,
      tone: `look`,
      about: `Most commands that shipped with the OS. curl, grep, and python3 live in /usr/bin. The name is historical, not 'your stuff'.`,
      look: `ls /usr/bin`,
    },
    {
      path: `/usr/local`,
      title: `Older add-on software`,
      tone: `look`,
      about: `A traditional place for tools you installed. Intel Homebrew uses /usr/local/bin. Apple Silicon Homebrew does not.`,
      look: `ls /usr/local/bin`,
    },
    {
      path: `/opt`,
      title: `Optional software`,
      tone: `look`,
      about: `Add-on software that is not part of the OS. Apple Silicon Homebrew installs into /opt/homebrew.`,
      look: `ls /opt`,
    },
    {
      path: `/opt/homebrew/bin`,
      title: `Your Homebrew commands`,
      tone: `yours`,
      about: `Where brew puts programs such as rg on an Apple Silicon Mac. If a new tool is 'not found', this folder is probably missing from your PATH.`,
      look: `ls /opt/homebrew/bin`,
    },
    {
      path: `/etc`,
      title: `System-wide settings`,
      tone: `leave`,
      about: `Config for the whole machine. On a Mac, /etc points at /private/etc. Your shell settings belong in ~/.zshrc, not here.`,
      look: `ls /etc`,
    },
    {
      path: `/var`,
      title: `Data that changes`,
      tone: `look`,
      about: `Logs, caches, and databases the system rewrites all day. On a Mac, /var points at /private/var. Look, don't tidy it by hand.`,
      look: `ls /var`,
    },
    {
      path: `/var/log`,
      title: `Log files`,
      tone: `look`,
      about: `When something failed, the story is often here. Read with less. Don't delete logs to 'free space'.`,
      look: `ls -lt /var/log | head`,
    },
    {
      path: `/tmp`,
      title: `Scratch space`,
      tone: `yours`,
      about: `Files here can disappear on restart. Fine for experiments. On a Mac, /tmp points at /private/tmp. Don't keep the only copy of anything here.`,
      look: `ls /tmp`,
    },
    {
      path: `/private`,
      title: `Where Mac hides etc, var, tmp`,
      tone: `look`,
      about: `macOS keeps the real /etc, /var, and /tmp inside /private and leaves shortcuts at the top level.`,
      look: `ls -ld /etc /var /tmp`,
    },
    {
      path: `/Users`,
      title: `Mac home folders`,
      tone: `yours`,
      about: `One folder per person. Yours is /Users/yourname, which ~ stands for. Desktop, Documents, and Downloads are inside it.`,
      look: `ls ~`,
    },
    {
      path: `/Applications`,
      title: `Apps you click`,
      tone: `look`,
      about: `Safari, Ghostty, and other apps from the Dock. These are not the commands you type. Those live in /usr/bin or Homebrew.`,
      look: `ls /Applications`,
    },
    {
      path: `/System`,
      title: `The operating system`,
      tone: `leave`,
      about: `Apple's own files, protected by the system. Leave it alone. macOS will stop you anyway.`,
      look: `ls /System`,
    },
    {
      path: `/Library`,
      title: `Shared support files`,
      tone: `look`,
      about: `Fonts, preferences, and support files for every user. Your private copy is ~/Library, which Finder hides.`,
      look: `ls /Library`,
    },
    {
      path: `/Volumes`,
      title: `Disks that are attached`,
      tone: `yours`,
      about: `Your main drive, USB sticks, and disk images show up here. This is the Mac version of 'other disks'.`,
      look: `ls /Volumes`,
    },
    {
      path: `/dev`,
      title: `Devices, not documents`,
      tone: `leave`,
      about: `Special files that represent hardware and sinks. /dev/null is the discard bin: 2>/dev/null throws error messages away.`,
      look: `ls -l /dev/null`,
    },
    {
      path: `/cores`,
      title: `Crash dumps`,
      tone: `look`,
      about: `If a program dies hard, a dump can land here. Empty is the healthy state.`,
      look: `ls /cores`,
    },
  ],
  folderSamples = {
    "/": {
      output: `lrwxr-xr-x  1 root wheel    7B Jan  1  2024 bin -> usr/bin
drwxr-xr-x  5 root admin  160B Dec 13 09:00 Users
drwxr-xr-x  4 root wheel  128B Dec 13 09:00 var`,
      read: `This is a short slice of ls -lah /. Your disk has more names.
The first character l means a shortcut. bin -> usr/bin means the name bin is a pointer to usr/bin, not a second copy. 7B is the length of the text usr/bin.
d means a real folder. Users is where Mac accounts live. var is data the system rewrites.
root is the owner. wheel and admin are groups. The date is when that entry last changed.`,
    },
    "/bin": {
      output: `cat
chmod
ls
mv`,
      read: `Each line is one program. There are many more; this is a slice.
cat prints a file. chmod changes permissions. ls is the command you just ran. mv renames.
These are tools, not your documents. On a current Mac, /bin is the same list as /usr/bin.`,
    },
    "/sbin": {
      output: `mount
ping
shutdown`,
      read: `Each line is an admin program. ping checks a network address. mount attaches a disk. shutdown powers the machine off.
Many of these refuse to run unless you use sudo. This is a slice, not the whole folder.`,
    },
    "/usr": {
      output: `curl
grep
python3
zsh`,
      read: `The command is ls /usr/bin, so each line is a program in that folder, not a folder inside /usr.
curl fetches a URL. grep searches lines. python3 runs Python. zsh is the shell this guide uses.
There are hundreds more. This is four of them. You do not edit these files.`,
    },
    "/usr/local": {
      output: ``,
      read: `Nothing printed means /usr/local/bin exists and has no commands. That is normal on an Apple Silicon Mac.
ls: /usr/local/bin: No such file or directory means the folder itself is missing.
Intel Homebrew would list brew here. Apple Silicon Homebrew uses /opt/homebrew/bin instead.`,
    },
    "/opt": {
      output: `homebrew`,
      read: `One name. homebrew is the folder Apple Silicon Homebrew creates.
If the line is missing, or you see no such file, Homebrew is not installed there. Intel Macs use /usr/local instead.`,
    },
    "/opt/homebrew/bin": {
      output: `brew
rg`,
      read: `Each line is a program Homebrew installed. This is a slice.
brew is Homebrew itself. rg is ripgrep, only if you installed it.
Your list is whatever you have installed. no such file means Homebrew is not in /opt.`,
    },
    "/etc": {
      output: `hosts
zshrc
passwd`,
      read: `Each line is a system settings file, not yours. This is a slice.
hosts maps names to addresses. zshrc here is the system-wide shell file. Yours is ~/.zshrc.
passwd is the account list. On a Mac it is not where your password is stored.`,
    },
    "/var": {
      output: `db
folders
log
run
tmp`,
      read: `Each line is a folder the system writes into while it runs. This is a Mac-shaped slice.
log is where failure stories go. tmp is scratch. folders is a Mac cache location. db and run are bookkeeping.
These are not your documents.`,
    },
    "/var/log": {
      output: `-rw-r-----  1 root admin  4.2M Dec 13 09:40 wifi.log
-rw-r--r--  1 root wheel   12K Dec 13 08:01 install.log`,
      read: `The command is ls -lt /var/log | head. head keeps the first rows, so this is not every log.
-t sorted newest first, so wifi.log changed more recently than install.log in this example.
wifi.log and install.log are real Mac log names. 4.2M and 12K are example sizes. Yours will differ.
root owns both. The last column is the file name. A name ending in .log is text you can read with less. Do not delete it to make space.`,
    },
    "/tmp": {
      output: `tmp.abc123`,
      read: `Each line is a scratch file some program left here.
tmp.abc123 is an example name. The real names are meaningless on purpose. They can vanish on restart.
No lines means the folder is empty, which is normal.`,
    },
    "/private": {
      output: `lrwxr-xr-x  1 root wheel  11B Jan  1  2024 /etc -> private/etc
lrwxr-xr-x  1 root wheel  11B Jan  1  2024 /tmp -> private/tmp
lrwxr-xr-x  1 root wheel  11B Jan  1  2024 /var -> private/var`,
      read: `This is ls -ld, so you get one row per path you named, not the contents.
The leading l and the arrow mean shortcut. /etc is not a folder of its own. It points at private/etc.
11B is the length of the text private/etc. The same is true of /tmp and /var.`,
    },
    "/Users": {
      output: `Desktop
Documents
Downloads
Library`,
      read: `This is ls ~, so these are folders inside your home, not a list of every account under /Users.
Desktop, Documents, and Downloads are the ones Finder shows.
Library is support files. Finder hides it. It is not the same folder as /Library at the top of the disk.`,
    },
    "/Applications": {
      output: `Ghostty.app
Safari.app`,
      read: `Each line is an app you open from the Dock or Finder. Your list is longer. This is a slice.
Safari.app is a Mac app. Ghostty.app is there only if you installed Ghostty.
The .app is the bundle. You do not type Ghostty.app as a shell command. Shell commands live in /bin, /usr/bin, or Homebrew.`,
    },
    "/System": {
      output: `Applications
Library
Volumes`,
      read: `These are Apple's folders, not yours. This is a slice. A current Mac also has more names here.
Applications here is system apps, not /Applications. Volumes here is not the same as /Volumes at the top of the disk.
Leave them. macOS will block changes anyway.`,
    },
    "/Library": {
      output: `Fonts
Preferences`,
      read: `Fonts and Preferences are shared support folders for every account on the Mac. This is a slice.
Your private copy is ~/Library, which this command does not list.`,
    },
    "/Volumes": {
      output: `Macintosh HD`,
      read: `Each line is a disk that is attached right now.
Macintosh HD is the usual name of the main drive. A USB stick shows up as another name on its own line.`,
    },
    "/dev": {
      output: `crw-rw-rw-  1 root wheel  3, 2 Dec 13 09:00 /dev/null`,
      read: `One row, because you asked for one device file.
The leading c means a character device, not a document and not a folder.
3, 2 is the device number, not a size.
rw-rw-rw- means everyone can write to it. Writing to /dev/null throws the data away. The last column is the name.`,
    },
    "/cores": {
      output: ``,
      read: `No names means the folder is empty. That is the healthy state.
A file here would be a crash dump, named with a process number. You can ignore it.
no such file or directory means this Mac has no /cores folder. That is also fine.`,
    },
  },
  folderTones = {
    yours: `Yours to use`,
    look: `Look, don't tidy`,
    leave: `Leave it alone`,
  };
export const processGoals = [
    {
      id: `glance`,
      label: `Who is busy?`,
      hint: `A short list, nothing stopped`,
    },
    {
      id: `find`,
      label: `Find a program`,
      hint: `Search the list by name`,
    },
    {
      id: `port`,
      label: `Who has this port?`,
      hint: `See what is listening`,
    },
    {
      id: `jobs`,
      label: `Jobs in this tab`,
      hint: `Only what you started here`,
    },
    {
      id: `front`,
      label: `Stop this tab`,
      hint: `Hold Control, tap C`,
    },
    {
      id: `job`,
      label: `Stop a job`,
      hint: `A background job from jobs`,
    },
    {
      id: `pid`,
      label: `Stop a PID`,
      hint: `Only a number you looked up`,
    },
    {
      id: `awake`,
      label: `Stay awake`,
      hint: `Hold sleep off until you cancel`,
    },
  ],
  processListing = `USER   PID  %CPU %MEM      VSZ    RSS TT  STAT STARTED      TIME COMMAND
ada   1204   0.2  0.8  4123456  67890 ??  S    9:01AM   0:01.20 /Applications/Ghostty.app/Contents/MacOS/ghostty`;
export function buildProcess(goal, program, port, job, pid, force) {
  if (goal === `glance`)
    return {
      cmd: `ps aux | head -n 15`,
      explain: `This prints 15 programs. The top row is only the column names. PID is the program's number. %CPU is how hard it is working. COMMAND is its name. This does not stop anything.`,
      sample: {
        output: processListing,
        read: `The first row is the column names, not a program. head keeps 15 lines. This sample shows one program so the columns fit.
USER is the account, ada in this example.
PID is the number. 1204 is an example. Yours will differ. That number is what kill would want.
%CPU 0.2 and %MEM 0.8 are how busy it is right now. Almost idle.
VSZ and RSS are memory, in kilobytes. 4123456 and 67890 are example sizes, not a measurement of your Mac.
TT is the terminal. ?? means the app has none.
STAT S means sleeping, waiting. STARTED is when it began. TIME is CPU time used, not the clock.
COMMAND is the program and its path. Ghostty.app is the app bundle. ghostty is the program inside it.
ps aux is this wide list. ps -u is a different command: only PID, TTY, TIME, and CMD.
This list does not stop anything.`,
      },
    };
  if (goal === `find`) {
    let e = quoted(program, `Ghostty`);
    return {
      cmd: `ps aux | grep -i ${e} | grep -v grep`,
      explain: `Shows processes whose command line mentions ${e}, and hides the grep search itself. Still only a list. The number in the PID column is what kill would want later.`,
      sample: {
        output: `ada   1204   0.2  0.8  4123456  67890 ??  S    9:01AM   0:01.20 /Applications/Ghostty.app/Contents/MacOS/ghostty`,
        read: `The header row is hidden by grep, so this line is a program, not the labels.
Same columns as ps aux. The number after ada is the PID, 1204. That number is an example.
The path at the end is the program. Ghostty is in that path, which is why this row matched.
The second grep hides the search itself, so you do not see a row that is only grep.
No rows means that name is not running.`,
      },
    };
  }
  if (goal === `port`) {
    let e = (port.trim() || `3000`).replace(/[^0-9]/g, ``) || `3000`;
    return {
      cmd: `lsof -nP -iTCP:${e} -sTCP:LISTEN`,
      explain: `Lists whatever is listening on TCP port ${e}. The COMMAND and PID columns name it. Empty output means nothing is listening there.`,
      sample: {
        output: `COMMAND  PID USER  NAME
node    1888 ada   TCP *:3000 (LISTEN)`,
        read: `COMMAND is the program holding the port. node is an example. Yours might say Python or ruby.
PID 1888 is an example number. USER ada is the account.
TCP *:3000 (LISTEN) means it is waiting for connections on port 3000, on every address. 3000 is the number you typed.
No rows means nothing is listening there. lsof: command not found means this Mac does not have lsof on your PATH.`,
      },
    };
  }
  if (goal === `jobs`)
    return {
      cmd: `jobs -l`,
      explain: `Lists background jobs started in this tab. [1] is job 1. A line with + is the current job. Other apps on the Mac do not appear here.`,
      sample: {
        output: `[1]  + 1902 running    caffeinate -di`,
        read: `[1] is job 1. That is the number in kill %1. The brackets are not part of the number.
+ marks the current job in this tab.
1902 is the PID, printed because of -l. jobs without -l leaves the PID out.
running is the state. caffeinate -di is the command. -d and -i are its flags.
No lines means this tab has no background jobs.`,
      },
    };
  if (goal === `front`)
    return {
      cmd: `# Do not copy this.
# Hold the Control key, tap C, then let go.`,
      explain: `The program in this tab is still going when % is not back. Hold Control. Tap C. Let go. You will see ^C, then %. Do not type the words. The # lines are notes. Pasting them does nothing.`,
      sample: {
        output: `curl https://example.com
^C
%`,
        read: `curl was still working. There was no % yet.
^C is the two keys you pressed, Control and C. You did not type those characters.
% means it stopped and the prompt is back. You can type a new command.
Copy on a Mac in Ghostty is Cmd+C. That does not print ^C.`,
      },
    };
  if (goal === `job`) {
    let e = (job.trim() || `1`).replace(/[^0-9]/g, ``) || `1`;
    return {
      cmd: `kill %${e}`,
      explain: `Stops job ${e} from the jobs list in this tab. It does not touch other apps. If jobs shows nothing, there is no job to stop.`,
      sample: {
        output: ``,
        read: `No output means job ${e} was asked to quit.
Run jobs again. That line should be gone.
no such job means this tab has no job with that number.`,
      },
    };
  }
  if (goal === `awake`)
    return {
      cmd: `caffeinate -di`,
      explain: `This asks the Mac to stay awake. The tab looks frozen. It is not frozen. It is waiting. When you want sleep to work again, hold Control and tap C. You should see ^C, then %. caffeinate is a Mac command.`,
      sample: {
        output: ``,
        read: `No new prompt is the result. The command is still running.
-d keeps the display awake. -i blocks idle sleep. They print nothing of their own.
The Mac should stay awake while this tab waits.
Ctrl+C prints ^C, then %. Sleep is allowed again after that.
command not found means this is not a Mac.`,
      },
    };
  let o = (pid.trim() || ``).replace(/[^0-9]/g, ``);
  return o
    ? force
      ? {
          cmd: `kill -9 ${o}`,
          explain: `Forces PID ${o} to die immediately. It cannot save its work. Use this only after a plain kill on a program you started did nothing. Never -9 a PID you don't recognize.`,
          sample: {
            output: ``,
            read: `No output means the signal was sent.
That program should disappear from ps.
No such process means the number was already gone, or it was never running.`,
          },
        }
      : {
          cmd: `kill ${o}`,
          explain: `Asks PID ${o} to quit. Only use a number you just copied from ps or lsof, for a program you started. If it ignores you, come back and turn on force.`,
          sample: {
            output: ``,
            read: `No output means the program was asked to quit.
Check ps. The row with that PID should be gone.
If it is still there, it ignored the request. That is when force is for.`,
          },
        }
    : {
        cmd: `ps aux | head -n 15`,
        explain: `Type a PID from ps or lsof first. An empty kill is how people stop the wrong thing, so this falls back to the look-only list.`,
        sample: {
          output: processListing,
          read: `This is the look-only list, because no PID was typed.
Nothing was stopped.
The columns are the same as Who is busy. Copy a PID from your own table before you choose Stop a PID.`,
        },
      };
}
export function safeName(value, fallback) {
  return (
    value
      .trim()
      .replace(/[^A-Za-z0-9._-]/g, ``)
      .replace(/^\.+/, ``) || fallback
  );
}
export const regexLines = [
    `Buy milk`,
    `Call mom`,
    `Exception: out of milk`,
    `error: disk full`,
    `ERROR: timeout`,
    `notes.txt`,
    `notesXtxt`,
    `color and colour`,
    `port 404`,
  ],
  regexLessons = [
    {
      id: `word`,
      label: `A word`,
      pattern: `error`,
      means: `The letters error in a row. ERROR does not match until you ignore capitals. This is still just a word. You do not need a pattern for it.`,
    },
    {
      id: `or`,
      label: `Either word`,
      pattern: `error|timeout`,
      means: `The bar means or. A line matches if it contains error or it contains timeout. grep needs -E before the bar works this way.`,
    },
    {
      id: `start`,
      label: `Start of the line`,
      pattern: `^Buy`,
      means: `^ means the start of the line, not the start of the file. Buy milk matches. A Buy later in the line would not.`,
    },
    {
      id: `end`,
      label: `End of the line`,
      pattern: `milk$`,
      means: `$ means the end of the line. out of milk matches because the line ends in milk. A line that only contains milk in the middle does not.`,
    },
    {
      id: `dot`,
      label: `Any one character`,
      pattern: `e.r`,
      means: `A dot is any one character. err and eXr both fit. notes.txt also fits, because e.r can sit inside the word. A real period needs a backslash.`,
    },
    {
      id: `plus`,
      label: `One or more`,
      pattern: `[0-9]+`,
      means: `Brackets are a set of characters. 0-9 means any digit. + means one or more of the thing just before it. 404 matches. A line with no digit does not.`,
    },
    {
      id: `optional`,
      label: `Optional letter`,
      pattern: `colou?r`,
      means: `? means the character just before it is optional. color matches, and colour matches. Nothing else was optional.`,
    },
    {
      id: `escape`,
      label: `A real dot`,
      pattern: `notes\\.txt`,
      means: `A backslash makes the next mark ordinary. This matches the filename notes.txt. It does not match notesXtxt, because X is not a period.`,
    },
  ];

// ---- builders that need no sample output ---------------------------------

// Quote a path only when it needs it. A quoted ~ would stop meaning home, so it stays outside.
export function pathArg(value, fallback) {
  const path = value.trim() || fallback;
  if (/^[\w@%+=:,./~-]+$/.test(path)) return path;
  return path.startsWith("~/") ? `~/'${escapeSingle(path.slice(2))}'` : `'${escapeSingle(path)}'`;
}
const branchName = (value, fallback) =>
  value
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w./-]/g, "")
    .replace(/^[-./]+/, "") || fallback;

// ---- join: what to do with a command's output ----

export const joinGoals = [
  { id: "save", label: "Save it to a file", hint: "Replaces the file" },
  { id: "append", label: "Add it to a file", hint: "Keeps what is there" },
  { id: "search", label: "Keep matching lines", hint: "Hides the rest" },
  { id: "count", label: "Count the lines", hint: "Prints one number" },
  { id: "unique", label: "Sort and drop repeats", hint: "One of each line" },
  { id: "copy", label: "Copy it", hint: "To your clipboard" },
  { id: "page", label: "Read it page by page", hint: "Press q to leave" },
  { id: "then", label: "Run something after", hint: "Only if this worked" },
];
export function buildJoin(goal, first, file, word, next) {
  const a = first.trim() || "ls";
  const f = pathArg(file, "out.txt");
  return {
    save: [`${a} > ${f}`, `Saves the output in ${f}. If the file already exists, its old contents are gone. Nothing prints.`],
    append: [`${a} >> ${f}`, `Adds the output to the end of ${f}, and makes the file if it is missing. Nothing prints.`],
    search: [`${a} | grep -i ${quoted(word, "milk")}`, "Shows only the lines that contain the word. -i ignores capitals."],
    count: [`${a} | wc -l`, "Prints how many lines came out."],
    unique: [`${a} | sort | uniq`, "Sorts the lines, then folds repeats into one. uniq only sees repeats that touch, so sort goes first."],
    copy: [`${a} | pbcopy`, "Puts the output on your clipboard. Nothing prints. Paste it with Cmd+V."],
    page: [`${a} | less`, "Opens the output in a reader. Space moves down a page, and q leaves."],
    then: [`${a} && ${next.trim() || "ls"}`, "Runs the second command only if the first one worked."],
  }[goal].reduce((cmd, explain) => ({ cmd, explain }));
}

// ---- eza ----

export const ezaOptions = {
  list: [
    { value: "-l", label: "details", on: true },
    { value: "-h", label: "header row", needsLong: true, on: true },
    { value: "-a", label: "hidden files" },
    { value: "--group-directories-first", label: "folders first", on: true },
    { value: "--icons=auto", label: "icons", on: true },
    { value: "--git", label: "Git column", needsLong: true },
  ],
  tree: [
    { value: "-a", label: "hidden files" },
    { value: "-D", label: "folders only" },
    { value: "--git-ignore", label: "skip what .gitignore lists", on: true },
    { value: "--icons=auto", label: "icons" },
  ],
  sort: [
    { value: "-r", label: "largest, newest, or Z first", on: true },
    { value: "--total-size", label: "add up folders" },
    { value: "-D", label: "folders only" },
    { value: "-a", label: "hidden files" },
  ],
};
export const ezaSorts = [
  { value: "size", label: "Size" },
  { value: "modified", label: "Last changed" },
  { value: "name", label: "Name" },
  { value: "extension", label: "Kind of file" },
];
export function buildEzaList(kind, flags, folder, level, sort) {
  const chosen = ezaOptions[kind].filter((o) => flags.has(o.value));
  const long = kind === "sort" || flags.has("-l") || chosen.some((o) => o.needsLong);
  const depth = String(Math.max(1, Math.min(99, parseInt(level, 10) || 2)));
  const parts = ["eza"];
  if (kind === "tree") parts.push("-T", "-L", depth);
  else if (long) parts.push("-l");
  if (kind === "sort") parts.push("-s", sort);
  parts.push(...chosen.map((o) => o.value).filter((v) => v !== "-l"));
  const where = pathArg(folder, ".");
  if (where !== ".") parts.push(where);
  const place = where === "." ? "the folder you are in" : where;
  const what = {
    list: `Lists ${place}.${long && !flags.has("-l") ? " The header row and the Git column only show in the detailed list, so -l is added for you." : ""}`,
    tree: `Draws ${place} as a tree, ${depth} ${depth === "1" ? "level" : "levels"} deep.`,
    sort: `Lists ${place}, sorted by ${{ size: "size", modified: "the date it last changed", name: "name", extension: "kind of file" }[sort]}.${flags.has("-r") ? "" : " Without -r, the largest or newest lands at the bottom, next to your prompt."}`,
  }[kind];
  return { cmd: parts.join(" "), explain: what };
}

// ---- curl, when you only want to read ----

export const fetchGoals = [
  { id: "page", label: "Read the page", hint: "Prints the body" },
  { id: "status", label: "Check that it works", hint: "Prints 200 or 404" },
  { id: "headers", label: "See the headers", hint: "Type, date, server" },
  { id: "save", label: "Save it to a file", hint: "You pick the name" },
  { id: "json", label: "Tidy up JSON", hint: "One field per line" },
];
export function buildFetch(goal, url, file) {
  const u = quoted(url, "https://example.com");
  return {
    page: [`curl -sSL ${u}`, "-sS hides the progress meter but keeps errors. -L follows the address if it moved."],
    status: [
      `curl -sSL -o /dev/null -w '%{http_code}\\n' ${u}`,
      "Throws the page away and prints only the status. 200 is OK. 404 is not found. 000 means no answer at all.",
    ],
    headers: [`curl -sSIL ${u}`, "-I asks for the headers only. If the address moved, you see one block for each stop."],
    save: [`curl -L -o ${pathArg(file, "page.html")} ${u}`, "Saves the answer under the name you chose, in the folder you are in. It replaces a file with that name."],
    json: [`curl -sSL ${u} | python3 -m json.tool`, "Prints the JSON with one field per line. Expecting value means the answer was not JSON."],
  }[goal].reduce((cmd, explain) => ({ cmd, explain }));
}

// ---- git: pick what you want, get the commands ----
// Each goal: fields it needs, and commands(values) -> [command, explanation].

const FIELDS = {
  file: ["File", "notes.txt", (v) => pathArg(v, "notes.txt")],
  message: ["What changed, in a few words", "Add shopping list", (v) => quoted(v, "Add shopping list")],
  branch: ["Branch name", "try-sorting", (v) => branchName(v, "try-sorting")],
  url: ["Repository address", "https://github.com/ada/notes.git", (v) => pathArg(v, "https://github.com/ada/notes.git")],
  id: ["Commit id from git log", "6b91b9a", (v) => v.trim().replace(/[^0-9a-fA-F]/g, "") || "6b91b9a"],
};
export const gitFields = FIELDS;
export const gitGoals = {
  save: [
    {
      id: "one",
      label: "Save one file",
      hint: "The rest stays out",
      fields: ["file", "message"],
      make: (v) => [`git add ${v.file}\ngit commit -m ${v.message}`, "Stages the file, then saves the snapshot on this computer. Nothing is uploaded."],
    },
    {
      id: "all",
      label: "Save everything",
      hint: "Every change in this folder",
      fields: ["message"],
      make: (v) => [`git add .\ngit status\ngit commit -m ${v.message}`, "Stages every change in this folder. Read the list from git status before you run the last line."],
    },
    { id: "status", label: "See where I am", hint: "Changes nothing", fields: [], make: () => ["git status", "Names your branch, the files you changed, and what is staged."] },
    { id: "diff", label: "See what I changed", hint: "Line by line", fields: [], make: () => ["git diff\ngit diff --staged", "The first shows edits you have not staged. The second shows what the next commit will save. Press q if a reader opens."] },
  ],
  sync: [
    { id: "check", label: "Check for new work", hint: "Files stay as they are", fields: [], make: () => ["git fetch\ngit status", "Downloads the news, then says whether you are ahead or behind."] },
    { id: "get", label: "Get their work", hint: "Updates your files", fields: [], make: () => ["git pull", "Downloads new commits and adds them to your branch. Commit or stash your own edits first."] },
    { id: "send", label: "Send my commits", hint: "Uploads this branch", fields: [], make: () => ["git push", "Uploads every commit on this branch that the internet copy does not have."] },
    {
      id: "branch",
      label: "Send a new branch",
      hint: "First time only",
      fields: ["branch"],
      make: (v) => [`git push -u origin ${v.branch}`, "Uploads the branch and links it, so plain git push works after this."],
    },
    {
      id: "first",
      label: "Connect to GitHub",
      hint: "For a git init project",
      fields: ["url"],
      make: (v) => [`git remote add origin ${v.url}\ngit push -u origin main`, "Make an empty repository on GitHub first, then use its address here."],
    },
  ],
  branch: [
    { id: "start", label: "Start a branch", hint: "And move to it", fields: ["branch"], make: (v) => [`git switch -c ${v.branch}`, "Makes the branch from where you are now and moves you onto it."] },
    { id: "move", label: "Move to a branch", hint: "One that exists", fields: ["branch"], make: (v) => [`git switch ${v.branch}`, "Your files change to match that branch. Commit your edits first."] },
    { id: "list", label: "See my branches", hint: "Changes nothing", fields: [], make: () => ["git branch", "The star marks the branch you are on."] },
    { id: "merge", label: "Bring it into main", hint: "The idea worked", fields: ["branch"], make: (v) => [`git switch main\ngit merge ${v.branch}`, "Moves to main, then adds the branch's commits to it."] },
    { id: "delete", label: "Delete a branch", hint: "After merging", fields: ["branch"], make: (v) => [`git switch main\ngit branch -d ${v.branch}`, "Git refuses if the branch has work that is not merged, so this is safe to try."] },
  ],
  undo: [
    { id: "edit", label: "Undo an edit", hint: "Not staged yet", fields: ["file"], make: (v) => [`git diff ${v.file}\ngit restore ${v.file}`, "You lose the edit for good. Git never had a copy. Read the diff before you run the second line."] },
    { id: "unstage", label: "Unstage a file", hint: "Added by mistake", fields: ["file"], make: (v) => [`git restore --staged ${v.file}`, "You lose nothing. The edit stays in the file."] },
    { id: "message", label: "Fix the last message", hint: "Not pushed yet", fields: ["message"], make: (v) => [`git commit --amend -m ${v.message}`, "You lose the old message. Anything staged right now joins the commit too."] },
    { id: "commit", label: "Undo the last commit", hint: "Not pushed yet", fields: [], make: () => ["git reset --soft HEAD~1", "You lose the commit but keep its changes, staged and ready to commit again. It does not work on a project's first commit."] },
    { id: "pushed", label: "Undo a pushed commit", hint: "Adds a new commit", fields: ["id"], make: (v) => [`git log --oneline -5\ngit revert --no-edit ${v.id}`, "You lose nothing. A new commit does the opposite of the old one. Run the first line to find the id."] },
    { id: "stash", label: "Put work aside", hint: "Bring it back later", fields: [], make: () => ["git stash", "You lose nothing. Run git stash pop when you want the edits back. New files that Git does not track yet stay where they are."] },
  ],
};
export function buildGit(area, goal, values) {
  const clean = Object.fromEntries(Object.entries(FIELDS).map(([key, [, , fix]]) => [key, fix(values[key])]));
  const [cmd, explain] = gitGoals[area].find((g) => g.id === goal).make(clean);
  return { cmd, explain };
}
