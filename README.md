# DevSheets — Programming Language Cheat Sheets

A fast, searchable, dark-mode cheat sheet site covering operator precedence, common functions, standard library links, and classic gotchas for multiple languages.

> **Built with AI assistance.** This project was created with the help of [Claude](https://claude.ai) by Anthropic. The content has been reviewed for accuracy, but as with any reference material — especially for gotchas and edge cases — always cross-check against the official docs linked in each sheet.

## Languages Included
- Python 3.12
- JavaScript ES2024
- TypeScript 5.x
- Rust 1.78
- Go 1.22
- C++ 23
- C17 / C23
- Java 21
- Bash 5.x
- SQL (ANSI / PostgreSQL)

---

## 🚀 Deploy Your Own Copy (5 minutes)

These instructions let you host your own independent copy. You won't need anyone else's credentials — everything runs under your own GitHub account.

### Step 1 — Fork or download

**Option A — Fork (easiest, stays linked to updates)**
1. Click **Fork** at the top-right of this repo page
2. GitHub copies the repo into your account automatically

**Option B — Download and start fresh**
1. Click **Code → Download ZIP** and extract it
2. Create a new repo at https://github.com/new (Public, no README)
3. Then push the files:
```bash
cd devcheatsheets
git init
git add .
git commit -m "Initial cheat sheets"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under **Branch**, select `main` and folder `/` (root)
3. Click **Save**

Your site will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

Takes about 60 seconds on first deploy. No accounts, tokens, or credentials needed beyond your own GitHub login.

---

## ✏️ Adding a New Language

Open `data.js` and add a new object to the `SHEETS` array following the existing pattern:

```js
{
  id: "ruby",
  lang: "ruby",
  title: "Ruby",
  icon: "💎",
  iconBg: "#2a0d0d",
  version: "3.3",
  docsUrl: "https://ruby-doc.org/",
  accentColor: "#cc342d",
  sections: [
    {
      tag: "functions", tagClass: "tag-functions",
      title: "Common Methods",
      type: "table",    // or "precedence" or "gotchas"
      rows: [
        { code: "arr.map { |x| x * 2 }", desc: "Transform elements", link: "https://ruby-doc.org/..." },
      ]
    },
    {
      tag: "gotchas", tagClass: "tag-gotchas",
      title: "⚠️ Classic Gotchas",
      type: "gotchas",
      items: [
        { text: "Everything is truthy except nil and false." },
      ]
    }
  ]
}
```

Then commit and push — GitHub Pages redeploys automatically.

---

## Section Types

| type | Use for |
|------|---------|
| `table` | code snippet + description + optional doc link |
| `precedence` | level / operators / associativity / description |
| `gotchas` | text warning + optional inline code example |

## Tag Classes (controls color)

| class | color |
|-------|-------|
| `tag-operators` | purple |
| `tag-precedence` | green |
| `tag-functions` | red/coral |
| `tag-gotchas` | yellow |
| `tag-types` | purple |
| `tag-patterns` | green |
| `tag-stdlib` | red/coral |
| `tag-control` | yellow |
