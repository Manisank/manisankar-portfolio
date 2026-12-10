# Manisankar Reddy Ravi — Portfolio

Plain HTML/CSS/JS. No build step, no framework, free hosting on GitHub Pages.

```
index.html        page structure (rarely touched)
css/style.css     look & animations
js/main.js        renders content + interactions
js/data.js        ← ALL YOUR CONTENT. Edit this one.
assets/           photo + resume PDF
```

## Update the site

Everything you'll change lives in `js/data.js`.

### Add a project (put it at the top of `projects`)
```js
{
  title: "My New Project",
  org: "Side project",            // or the company name
  period: "2026",
  featured: false,                // true = big card at the top (keep only 1)
  confidential: false,            // true for company work with private code
  tags: ["ML", "GenAI"],          // drives the filter buttons
  stack: ["Python", "LangChain"],
  problem: "One sentence: what was broken or slow?",
  approach: ["What you built, step 1", "Step 2", "Step 3"],
  impact: "The number or outcome. e.g. Cut review time by 40%.",
  links: { code: "https://github.com/Manisank/...", demo: "https://...", article: "https://..." }
},
```

### Log an update (top of `updates`)
```js
{ date: "2026-11", title: "Wrote: how I combine regex and LLMs for claim parsing", link: "https://..." },
```
Use it for new projects, posts, certificates and new tech you've picked up.

### New skill / job
Add a string to a `skills[].items` list, or a new object at the top of `experience`.

### Something you're learning
Add a string to `learning`, e.g. `learning: ["LangGraph"]`. It shows a "Learning now" row under the skills, and stays hidden while the list is empty.

### Replace the resume
Overwrite `assets/Manisankar_Reddy_Ravi_Resume.pdf` with the same filename.

## Preview locally
Open `index.html` in a browser, or run `python -m http.server 5500` in this folder and go to http://localhost:5500.

## Publish on GitHub Pages (one-time)
1. Repo: **https://github.com/Manisank/manisankar-portfolio** (must be public).
2. Push this folder to it:
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/Manisank/manisankar-portfolio.git
   git push -u origin main
   ```
3. Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. After a minute the site is live at **https://manisank.github.io/manisankar-portfolio/**.

After that, every update is: edit `js/data.js` → `git commit -am "Add project X"` → `git push`.

## Put it on LinkedIn
- Profile → **Contact info** → Website → `https://manisank.github.io/manisankar-portfolio/` (type: Portfolio).
- Profile → **Featured** → Add a link → same URL. This shows a preview card.
- Add it to the **Intro** custom button / headline area if available, and to your resume header.
