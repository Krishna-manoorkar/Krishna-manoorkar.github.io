# Krishna B. Manoorkar — Academic Website

Personal academic homepage for **Krishna Balajirao Manoorkar, Ph.D.** (Postdoctoral Researcher, Department of Theoretical Computer Science, Institute of Computer Science, Czech Academy of Sciences).

**Zero build tools required.** Everything on the site (`index.html`, the top navigation bar, and `cv.html`) is driven from **one single configuration file: [`data.js`](./data.js)**. You can edit `data.js` directly in GitHub's web editor (click the ✏️ pencil icon on GitHub) or in any text editor.

---

## How to Edit Your Site (Only Edit `data.js`)

### 1. Add or Remove a Paper
Open `data.js` and scroll to `publications: [ ... ]`:
- **To remove a paper:** Delete its `{ ... },` block. Counts, filters, year groups, BibTeX, and `cv.html` update automatically (and if a category like `preprint` reaches 0 items, its filter tab hides automatically).
- **To move a preprint to a published paper:** Change `id: "P1"` → `id: "C18"` (or `"J10"`), change `type: "preprint"` → `"conference"` (or `"journal"`), update `venue`, and add `doi: "..."`.
- **To add a new paper:** Paste a block at the top of its category:
  ```js
  {
    id: "P4",
    type: "preprint", // "preprint" | "journal" | "conference" | "thesis"
    year: 2027,
    title: "Paper Title",
    authors: ["First Author", "Krishna Manoorkar"],
    venue: "Preprint",
    arxiv: "2701.12345",    // optional
    doi: "10.xxxx/xxxxx",   // optional
    pdf: "",                // optional direct PDF link
    topics: ["epistemic", "uncertainty"], // epistemic | uncertainty | proof | fca | modal | causal
    abstract: "Optional abstract...",
    bibtexKey: "AuthorManoorkar2027"
  },
  ```

### 2. Hide, Remove, or Reorder Sections
Open `data.js` and scroll to `sections: [ ... ]`:
- **To hide a section temporarily:** Change `enabled: true` to `enabled: false`. Both the section and its top navigation link disappear automatically.
- **To delete a section permanently:** Remove its `{ ... },` block from `sections`.
- **To reorder sections:** Cut and paste any section block higher or lower in the `sections` array.

### 3. Add a Brand-New Section
Add a new object anywhere inside `sections: [ ... ]` in `data.js` (an inactive `"projects"` example is already included at the bottom of `sections`—just flip `enabled: true`!). Five built-in layouts are supported out of the box:

- **Dated Timeline (`type: "timeline"`)** — great for *Projects & Grants*, *Awards*, *Supervision*, or *Events*:
  ```js
  {
    id: "projects",
    enabled: true,
    navLabel: "Projects",
    title: "Research Projects & Grants",
    type: "timeline",
    items: [
      { date: "2025 – 2028", title: "Knowledge in the Age of Distrust (TRUST)", place: "OP JAK Project · ICS CAS" }
    ]
  },
  ```
- **Bullet List (`type: "bullets"`)** — great for *News* or *Announcements*:
  ```js
  {
    id: "news",
    enabled: true,
    navLabel: "News",
    title: "Recent News",
    type: "bullets",
    items: [
      "<strong>Jul 2027:</strong> TARK 2027 hosted at ICS CAS in Prague.",
      "<strong>Apr 2026:</strong> Invited seminar talk at the University of Luxembourg."
    ]
  },
  ```
- **Cards Grid (`type: "cards"`, `columns: 2` or `3`)** — great for *Research Themes*, *Software*, or *Courses*.
- **Text Paragraphs (`type: "prose"`)** — `{ id: "positions", enabled: true, navLabel: "Positions", title: "Supervision", type: "prose", paragraphs: ["..."] }`.
- **Two-Column (`type: "two-column"`)** — side-by-side `left` and `right` blocks (`kind: "timeline" | "talks" | "cards" | "bullets"`).

### 4. Update Bio, Portrait, or Link a Direct PDF CV
At the top of `data.js` under `profile`:
- **Bio / Contact / Links:** Edit `bioParagraphs`, `email`, `office`, or `links`.
- **Replace or hide portrait:** Replace `assets/photo.jpg` with a new image, or set `showPhoto: false` for a typography-only header.
- **Direct LaTeX PDF CV:** Drop your compiled Overleaf PDF at `assets/cv.pdf` and change `cvUrl: "cv.html"` to `cvUrl: "assets/cv.pdf"`.

### 5. Post or Toggle Working Notes & AI Explorations (`notes.html`)
In `data.js`, scroll to `notesPage`:
- **Hide or show the `Notes` menu tab:** Set `notesPage.enabled` to `false` or `true`.
- **Add or publish a note:** Add an item inside `notesPage.items` (or edit one of the two pre-included templates) and set `enabled: true`. Use `String.raw` around `summary` and `details` so you can write normal LaTeX math (`$...$` and `$$...$$`) without doubling backslashes:
  ```js
  {
    id: "ai-modal-note-1",
    enabled: true,
    date: "Dec 2026",
    status: "sketch", // "sketch" (Unverified AI Sketch) | "verified" (Checked) | "observation" (AI Observation)
    tool: "LLM Exploration",
    title: "Candidate proof sketch on ...",
    topics: ["Modal Logic", "Conjecture"],
    summary: String.raw`Brief overview with inline math like $\Box(p \to q) \to (\Box p \to \Box q)$.`,
    details: String.raw`<p>Full sketch or observation:</p><p>$$\Gamma \vdash \varphi \to \psi$$</p><p><strong>Still to check:</strong> ...</p>`,
    pdf: "",  // optional PDF path e.g. "assets/notes/sketch1.pdf"
    link: ""  // optional external GitHub/Lean/gist link
  }
  ```
