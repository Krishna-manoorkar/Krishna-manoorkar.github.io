/* ==========================================================================
   SINGLE-FILE WEBSITE CONFIGURATION — Krishna Balajirao Manoorkar
   ==========================================================================
   Everything on the website (and web CV) is generated from this ONE file.
   You never need to edit HTML or CSS to update your site:

   1. ADD / REMOVE A PAPER:
      Scroll to `publications: [...]` below. Add a new `{ ... }` block (a
      copy-paste template is right above the list) or delete an existing one.
      Category tabs with 0 papers hide automatically.

   2. REMOVE / HIDE A SECTION:
      In `sections: [...]` below, set `enabled: false` on any section (or
      delete the block). Both the section and its top menu link disappear.

   3. REORDER SECTIONS:
      Cut and paste any section object higher or lower inside `sections: [...]`.

   4. ADD A NEW SECTION:
      Uncomment the example "Projects & Grants" section in `sections: [...]`
      or copy any section block (`type: "cards"`, `"timeline"`, `"bullets"`,
      `"prose"`, or `"two-column"`).
   ========================================================================== */

window.SITE_DATA = {

  // ========================================================================
  // 1. PROFILE & HERO HEADER
  // ========================================================================
  profile: {
    name: "Krishna Balajirao Manoorkar",
    navBrand: "Krishna B. Manoorkar",
    honorific: "Ph.D.",
    roleSubtitle: "Postdoctoral Researcher in Logic & Theoretical Computer Science",
    affiliations: [
      { label: "LogICS Group", url: "https://www.cs.cas.cz/logics/" },
      { label: "Department of Theoretical Computer Science", url: "https://www.cs.cas.cz/theoretical-computer-science/en" },
      { label: "Institute of Computer Science, Czech Academy of Sciences", url: "https://www.cs.cas.cz/" }
    ],
    // Set showPhoto: false if you ever prefer a typography-only header
    showPhoto: true,
    photoUrl: "assets/photo.jpg",
    photoCaption: "ICS CAS, Prague",

    bioParagraphs: [
      "I am a postdoctoral researcher at the Institute of Computer Science of the Czech Academy of Sciences (ICS CAS) in Prague. My research develops semantic, algebraic, and proof-theoretic tools for <strong>non-classical and modal logics</strong>, with applications to resource-bounded reasoning, reasoning under uncertainty, strategic communication, formal concept analysis, and explainable artificial intelligence.",
      "Before joining ICS CAS, I completed my Ph.D. in Logic at <strong>Vrije Universiteit Amsterdam</strong> (December 2025) with a dissertation on <em>Logics for Categorization and Decision-Making</em>, supervised by Prof. Dr. Alessandra Palmigiano and Prof. Dr. Nachoem M. Wijnberg. Earlier, I earned an M.Sc. in Mathematics at the <strong>Technion – Israel Institute of Technology</strong> and a B.Sc. in Mathematics and Computing at the <strong>Indian Institute of Technology Kanpur</strong>."
    ],

    email: "manoorkar@cs.cas.cz",
    office: "Office 505b · Pod Vodárenskou věží 271/2, 182 00 Prague 8, Czechia",

    // Change cvUrl to "assets/cv.pdf" if you drop your compiled PDF into assets/
    cvUrl: "cv.html",
    showCvInNav: true,

    links: [
      { label: "Curriculum Vitae", url: "cv.html", primary: true },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=o3KtTFAAAAAJ" },
      { label: "DBLP", url: "https://dblp.org/pid/230/4426" },
      { label: "ORCID", url: "https://orcid.org/0000-0003-3664-7757" },
      { label: "arXiv", url: "https://arxiv.org/search/?query=Manoorkar%2C+Krishna&searchtype=author" },
      { label: "ICS Profile", url: "https://www.cs.cas.cz/staff/manoorkar/en" }
    ],

    // Used in cv.html
    cvInterests: [
      { category: "Core Logic", text: "Modal logic, non-classical and lattice-based logics, algebraic proof theory, description logics." },
      { category: "AI & Reasoning", text: "Reasoning under uncertainty, resource-bounded reasoning, causal reasoning, non-monotonic and defeasible reasoning, explainable AI (XAI), formal concept analysis." }
    ],
    cvHonours: [
      { date: "2019 – 2021", title: "Technion Graduate Scholarship and Tuition Waiver", place: "Technion – Israel Institute of Technology, Haifa, Israel" }
    ]
  },

  // ========================================================================
  // 1B. WORKING NOTES & AI EXPLORATIONS SUBPAGE (`notes.html`)
  // ========================================================================
  // - Set `enabled: false` on `notesPage` to hide "Notes" from the top menu.
  // - Add notes inside `items: [...]` below and set `enabled: true` on a note
  //   when you are ready for it to appear publicly.
  // - LaTeX math is supported automatically in `summary` and `details`:
  //   use `$...$` for inline math and `$$...$$` for display equations.
  //   (Remember to double backslashes inside JS strings, e.g. `$\\Box \\varphi$`
  //   or use String.raw`$\Box \varphi$`!)
  notesPage: {
    enabled: true,
    navLabel: "Notes",
    title: "Working Notes & AI Explorations",
    subtitle: "Small observations, conjectures, candidate proof sketches, and experiments with AI reasoning in logic",
    disclaimer:
      'These are informal working notes, small mathematical observations, and experiments with AI reasoning systems. Entries tagged <strong>Unverified AI Sketch</strong> have not yet been fully verified by hand or in a proof assistant and should be treated strictly as open conjectures or exploratory proof sketches rather than established results. Comments, counterexamples, and pointers are very welcome at <a href="mailto:manoorkar@cs.cas.cz">manoorkar@cs.cas.cz</a>.',

    items: [
      // ---- TEMPLATE 1: Unverified AI Proof Sketch / Conjecture (set `enabled: true` when ready) ----
      {
        id: "example-ai-sketch",
        enabled: false,
        date: "Dec 2026",
        status: "sketch", // "sketch" (Unverified AI Sketch) | "verified" (Checked) | "observation" (AI Observation / Failure Mode)
        tool: "LLM Exploration", // optional tag (e.g. model name, "Lean 4 + LLM", etc.)
        title: "Template: Candidate proof sketch or conjecture from AI exploration",
        topics: ["Modal Logic", "Conjecture"],
        summary: String.raw`Short 1–2 sentence summary of the question or candidate observation (supports LaTeX math such as $\Box(p \to q) \to (\Box p \to \Box q)$).`,
        details: String.raw`<p>Write the full observation, prompt context, or proof sketch here. Display equations render automatically:</p>
<p>$$\Gamma, \varphi \vdash \psi \quad \Longleftrightarrow \quad \Gamma \vdash \varphi \to \psi$$</p>
<p><strong>What still needs checking:</strong> Note which lemma or edge case remains unverified.</p>`,
        pdf: "",  // optional: "assets/notes/note1.pdf"
        link: ""  // optional: external GitHub/Lean/gist URL
      },

      // ---- TEMPLATE 2: Checked Observation or Interesting AI Failure Mode ----
      {
        id: "example-checked-note",
        enabled: false,
        date: "Dec 2026",
        status: "verified", // "verified" | "sketch" | "observation"
        tool: "Checked by Hand",
        title: "Template: Small verified observation or counterexample",
        topics: ["Non-Classical Logic", "Counterexample"],
        summary: String.raw`Brief description of a small counterexample or observation verified manually or in Lean.`,
        details: String.raw`<p>Full details of the construction or countermodel.</p>`,
        pdf: "",
        link: ""
      }
    ]
  },

  // ========================================================================
  // 2. PAGE SECTIONS (Add, remove, reorder, or set `enabled: false`)
  // ========================================================================
  // Supported section `type` values:
  //   - "cards"        : Grid of cards (`columns`: 2 or 3, `items`: [{ eyebrow, title, description, tags, url }])
  //   - "publications" : Interactive Publications & Preprints explorer (reads `publications` below)
  //   - "two-column"   : Two side-by-side columns (`left` & `right`), each with `kind`: "timeline" | "talks" | "cards" | "bullets"
  //   - "timeline"     : Single-column dated list (`items`: [{ date, title, place, detail }])
  //   - "bullets"      : Bulleted list (`items`: ["HTML/text item 1", "HTML/text item 2"])
  //   - "prose"        : Simple text paragraphs (`paragraphs`: ["Paragraph 1", "Paragraph 2"])
  sections: [
    {
      id: "research",
      enabled: true,
      navLabel: "Research",
      title: "Research Areas",
      note: "Mathematical logic, formal epistemology, and foundations of reasoning in AI",
      type: "cards",
      columns: 3,
      items: [
        {
          eyebrow: "Area 01",
          title: "Resource-Aware Epistemic & Dynamic Logics",
          description: "Bridging qualitative modal specifications with quantitative resource bounds—including semiring-annotated topological evidence spaces (<em>seats</em>) for budgeted observation and decidable cost-aware Propositional Dynamic Logics over weighted transition systems.",
          tags: ["Topological Evidence Logic", "Weighted PDL", "Resource Semirings"]
        },
        {
          eyebrow: "Area 02",
          title: "Uncertainty, Categorization & Strategic Interaction",
          description: "Formalizing reasoning and communication under incomplete, conflicting, or non-additive evidence via Dempster–Shafer belief functions, two-layered probabilistic and inquisitive logics, strategic cheap-talk games, causal Kripke models, and explainable categorization.",
          tags: ["Dempster–Shafer Theory", "Cheap-Talk Games", "Formal Concept Analysis", "XAI"]
        },
        {
          eyebrow: "Area 03",
          title: "Non-Classical Logics & Algebraic Proof Theory",
          description: "Developing correspondence theory, generalized Sahlqvist algorithms, lattice-based modal and description logics beyond distributivity, and analytic structural proof systems (proper display, multi-type display, and labelled sequent calculi).",
          tags: ["Display & Multi-Type Calculi", "Lattice-Based Logics", "Description Logics"]
        }
      ]
    },

    {
      id: "publications",
      enabled: true,
      navLabel: "Publications",
      title: "Publications & Preprints",
      note: "Authors are listed alphabetically on nearly all publications, following mathematical logic convention.",
      type: "publications",
      topicFilters: [
        { id: "all", label: "All Topics" },
        { id: "epistemic", label: "Epistemic & Dynamic" },
        { id: "uncertainty", label: "Uncertainty & Games" },
        { id: "proof", label: "Proof Theory" },
        { id: "fca", label: "Description Logic & FCA" },
        { id: "modal", label: "Modal & Algebraic" },
        { id: "causal", label: "Causality, Defeasible & Deontic" }
      ]
    },

    {
      id: "background",
      enabled: false,
      navLabel: "Background",
      title: "Appointments, Education & Research Visits",
      type: "two-column",
      left: {
        heading: "Appointments & Education",
        kind: "timeline",
        cvRole: "education",
        items: [
          {
            date: "2025 – Present",
            title: "Postdoctoral Researcher",
            place: "Institute of Computer Science, Czech Academy of Sciences, Prague",
            detail: "Department of Theoretical Computer Science (LogICS group)",
            isAppointment: true
          },
          {
            date: "2021 – Dec 2025",
            title: "Ph.D. in Logic",
            place: "Vrije Universiteit Amsterdam, The Netherlands",
            detail: 'Thesis: <a href="https://doi.org/10.5463/thesis.1426" target="_blank" rel="noopener noreferrer"><em>Logics for Categorization and Decision-Making</em></a><br />Promotors: Prof. Dr. Alessandra Palmigiano &amp; Prof. Dr. Nachoem M. Wijnberg'
          },
          {
            date: "2019 – 2021",
            title: "M.Sc. in Mathematics",
            place: "Technion – Israel Institute of Technology, Haifa, Israel",
            detail: "Thesis: <em>Littlestone Dimension and Privacy</em> · Supervisor: Prof. Amir Yehudayoff<br />Technion Graduate Scholarship &amp; Tuition Waiver"
          },
          {
            date: "2015 – 2019",
            title: "B.Sc. in Mathematics and Computing",
            place: "Indian Institute of Technology Kanpur, India",
            detail: "CPI: 9.4 / 10.0"
          }
        ]
      },
      right: {
        heading: "International Research Visits",
        kind: "timeline",
        cvRole: "visits",
        items: [
          { date: "Jan 2026", title: "School of Mathematics, University of the Witwatersrand", place: "Johannesburg, South Africa" },
          { date: "May 2024", title: "Faculty of Mathematics, Chapman University", place: "Orange, CA, USA" },
          { date: "Jun 2023", title: "Faculty of Mathematics, Chapman University", place: "Orange, CA, USA" },
          { date: "Jan 2023", title: "School of Mathematics, University of the Witwatersrand", place: "Johannesburg, South Africa" },
          { date: "Jan 2022", title: "School of Mathematics, University of the Witwatersrand", place: "Johannesburg, South Africa" },
          { date: "Jan 2019", title: "Department of Pure and Applied Mathematics, University of Johannesburg", place: "Johannesburg, South Africa" },
          { date: "Summer 2018", title: "Department of Values, Technology and Innovation (TPM), TU Delft", place: "Delft, The Netherlands" }
        ]
      }
    },

    {
      id: "talks",
      enabled: false,
      navLabel: "Talks",
      title: "Talks & Presentations",
      type: "two-column",
      left: {
        heading: "Invited Seminar & Workshop Talks",
        kind: "talks",
        cvRole: "invitedTalks",
        items: [
          { date: "Apr 2026", title: "Questions as cognitive filters", venue: "ICR–CLAiM Seminar, University of Luxembourg", location: "Luxembourg" },
          { date: "Oct 2025", title: "Defeasible reasoning on concepts", venue: "Seminar on Applied Mathematical Logic (Hájek's Seminar), CAS", location: "Prague, Czechia" },
          { date: "Oct 2023", title: "Multi-type logics for interrogative agendas", venue: "CELIA Workshop", location: "Prague, Czechia" },
          { date: "Oct 2023", title: "Explainable AI and categorization", venue: "EGS Research Seminar, Vrije Universiteit Amsterdam", location: "Amsterdam, NL" },
          { date: "Jul 2018", title: "Multi-type rough algebras", venue: "Algebraic Proof Theory for Social Behaviour Workshop, TU Delft", location: "Delft, NL" }
        ]
      },
      right: {
        heading: "Contributed Conference Talks",
        kind: "talks",
        cvRole: "contributedTalks",
        initialLimit: 6,
        items: [
          { date: "Feb 2025", title: "Monotonic modal logic beyond distributivity", venue: "ICLA 2025", location: "Kolkata, India" },
          { date: "Jun 2024", title: "Non-distributive description logic", venue: "TACL 2024", location: "Barcelona, Spain" },
          { date: "May 2024", title: "Description logic for rough concepts", venue: "IJCRS 2024", location: "Halifax, Canada" },
          { date: "Apr 2024", title: "Non-distributive description logic", venue: "ABRI PhD Day, Vrije Universiteit Amsterdam", location: "Amsterdam, NL" },
          { date: "Sep 2023", title: "Causal Kripke models", venue: "MOSAIC 2023", location: "Vienna, Austria" },
          { date: "Sep 2023", title: "Non-distributive description logic", venue: "TABLEAUX 2023", location: "Prague, Czechia" },
          { date: "Jun 2023", title: "Causal Kripke models", venue: "TARK 2023", location: "Oxford, UK" },
          { date: "Mar 2023", title: "Labelled calculi for the logics of rough concepts", venue: "ICLA 2023", location: "Indore, India" },
          { date: "Sep 2022", title: "Subordination algebras as semantic environment of input/output logic", venue: "WoLLIC 2022", location: "Iași, Romania" },
          { date: "Jun 2022", title: "Interrogative agendas, categorization, and decision-making", venue: "TACL 2022", location: "Coimbra, Portugal" },
          { date: "Jun 2022", title: "Probability via logic: semantic analysis and proof theory", venue: "TACL 2022", location: "Coimbra, Portugal" },
          { date: "Mar 2019", title: "Logics for rough concept analysis", venue: "ICLA 2019", location: "New Delhi, India" }
        ]
      }
    },

    {
      id: "teaching",
      enabled: false,
      navLabel: "Teaching & Service",
      title: "Teaching & Academic Service",
      type: "two-column",
      left: {
        heading: "Teaching & Supervision",
        kind: "timeline",
        cvRole: "teaching",
        items: [
          { date: "2025", title: "Instructor / Teaching Assistant — Mathematical Logic", place: "Czech Technical University in Prague (CTU), Prague" },
          { date: "2022 – 2025", title: "Guest Lecturer — “Using Logic as a Tool for Modelling”", place: "VU Amsterdam Summer School, Amsterdam" },
          { date: "2021 – 2025", title: "Teaching Assistant — Ethics (IBA, BK, EOR, EBE)", place: "Vrije Universiteit Amsterdam" },
          { date: "2022 – 2023", title: "B.Sc. Thesis Co-Supervisor", place: "Vrije Universiteit Amsterdam (2 students graduated)" },
          { date: "Sep 2020", title: "Mentor — Mathematics Research Week", place: "Technion – Israel Institute of Technology, Haifa" }
        ],
        footnote: "Completed 2 of 3 modules toward the Dutch University Teaching Qualification (<em>Basiskwalificatie Onderwijs</em>, BKO), Vrije Universiteit Amsterdam."
      },
      right: {
        heading: "Peer Review & Community Service",
        kind: "cards",
        cvRole: "service",
        items: [
          {
            title: "Journal Referee",
            description: "<em>ACM Transactions on Computational Logic</em>, <em>IEEE Transactions on Fuzzy Systems</em>, <em>Synthese</em>, <em>Notre Dame Journal of Formal Logic</em>, <em>International Journal of Approximate Reasoning</em>, <em>Information Sciences</em>, <em>Ethics and Information Technology</em>."
          },
          {
            title: "Conference & Workshop Referee",
            description: "Advances in Modal Logic (AiML 2022, 2024, 2026), TABLEAUX 2023, MOSAIC 2023, ICLA 2023, Logica 2022, FedCSIS (2022, 2023, 2025)."
          }
        ]
      }
    },

    // ---- EXAMPLE OPTIONAL SECTION (Set `enabled: true` anytime to show!) ----
    {
      id: "projects",
      enabled: false,
      navLabel: "Projects",
      title: "Research Projects & Grants",
      note: "Collaborative projects",
      type: "timeline",
      items: [
        {
          date: "2025 – 2028",
          title: "Knowledge in the Age of Distrust (TRUST)",
          place: "OP JAK Project EH23_025/0008711 · Institute of Computer Science, CAS"
        }
      ]
    }
  ],

  // ========================================================================
  // 3. PUBLICATIONS & PREPRINTS LIST
  // ========================================================================
  /*
    COPY-PASTE TEMPLATE FOR A NEW PAPER:
    {
      id: "P4",                  // Label shown in brackets, e.g. "P4", "J10", "C18"
      type: "preprint",          // "preprint" | "journal" | "conference" | "thesis"
      year: 2027,
      title: "Paper Title Here",
      authors: ["First Author", "Krishna Manoorkar"],
      venue: "Journal or Conference Name",
      venueDetails: "pp. 1–20",  // optional (volume, pages, "in press", etc.)
      doi: "10.xxxx/xxxxx",      // optional
      arxiv: "2701.12345",       // optional
      pdf: "",                   // optional direct PDF URL or "assets/mypaper.pdf"
      topics: ["epistemic"],     // optional tags matching topicFilters above
      abstract: "",              // optional abstract text
      bibtexKey: "AuthorManoorkar2027"
    },
  */
  publications: [
    // ---------------- PREPRINTS & SUBMITTED ----------------
    {
      id: "P3",
      type: "preprint",
      year: 2026,
      title: "Cheap talk games with Dempster–Shafer priors",
      authors: ["Willem Conradie", "Krishna B. Manoorkar", "Alessandra Palmigiano", "Nachoem M. Wijnberg"],
      venue: "Preprint",
      arxiv: "2612.18707",
      topics: ["uncertainty", "epistemic"],
      abstract: "We study strategic communication under ambiguity that cannot be adequately represented by a single additive probability distribution. We introduce a cheap-talk framework in which agents' priors are represented by Dempster–Shafer mass functions, allowing belief mass to be assigned to sets of states and providing a unified representation of uncertainty about both the state of the world and other players' beliefs, types, or strategies. We characterize optimal communication strategies under neutral (pignistic), robust (worst-case), and optimistic (best-case) ambiguity resolution, and show how asymmetric priors yield selective truthful revelation, credibility discounting, and strategic incentives for detectable lying.",
      bibtexKey: "ConradieMPW2026CheapTalk"
    },
    {
      id: "P2",
      type: "preprint",
      year: 2026,
      title: "Propositional Dynamic Logic with Program Costs",
      authors: ["Krishna Manoorkar", "Wolfgang Poiger"],
      venue: "Preprint",
      arxiv: "2611.02971",
      topics: ["epistemic", "modal"],
      abstract: "We introduce NPDL, a resource-aware variant of Propositional Dynamic Logic (PDL) capable of accounting for program costs measured by natural numbers (such as time or space in the sense of computability theory). Programs correspond to transition systems weighted by extended natural numbers, and formulas express which properties are reachable within specific cost constraints. Using an adaptation of the Fischer–Ladner filtration technique, we prove decidability and completeness for NPDL and establish upper and lower complexity bounds via translations between standard PDL and NPDL.",
      bibtexKey: "ManoorkarPoiger2026NPDL"
    },
    {
      id: "P1",
      type: "preprint",
      year: 2026,
      title: "Knowledge on a Budget",
      authors: ["Ondřej Majer", "Krishna Manoorkar", "Wolfgang Poiger", "Igor Sedlár"],
      venue: "Preprint",
      arxiv: "2604.11245",
      topics: ["epistemic", "modal"],
      abstract: "In various computational systems, accessing information incurs time, memory, or energy costs. We bridge the gap between qualitative epistemic reasoning and quantitative resource constraints by introducing semiring-annotated topological spaces (seats). Building on Topological Evidence Logic (TEL), we map open sets of evidence to semiring ideals representing the resource budgets sufficient for observation. We develop a family of seat-based epistemic logics with resource-indexed modalities, establish sound and strongly complete axiomatisations, and introduce suitable notions of bisimulation and disjoint union.",
      bibtexKey: "MajerMPS2026Budget"
    },

    // ---------------- PEER-REVIEWED JOURNAL ARTICLES ----------------
    {
      id: "J9",
      type: "journal",
      year: 2025,
      title: "Flexible categorization using formal concept analysis and Dempster–Shafer theory",
      authors: ["Marcel Boersma", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere", "Apostolos Tzimoulis", "Nachoem M. Wijnberg"],
      venue: "International Journal of Approximate Reasoning",
      doi: "10.1016/j.ijar.2025.109548",
      topics: ["uncertainty", "fca"],
      bibtexKey: "BoersmaMPPTW2025IJAR"
    },
    {
      id: "J8",
      type: "journal",
      year: 2025,
      title: "Causal Kripke models",
      authors: ["Ruoding Wang", "Yiwen Ding", "Krishna Manoorkar", "Apostolos Tzimoulis", "Xiaolong Wang"],
      venue: "Synthese",
      doi: "10.1007/s11229-025-05223-z",
      topics: ["causal", "modal"],
      bibtexKey: "WangDMTW2025Synthese"
    },
    {
      id: "J7",
      type: "journal",
      year: 2025,
      title: "Obligations and permissions on selfextensional logics",
      authors: ["Andrea De Domenico", "Ali Farjami", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere", "Xiaolong Wang"],
      venue: "Synthese",
      doi: "10.1007/s11229-025-05207-z",
      topics: ["causal", "modal"],
      bibtexKey: "DeDomenicoFMPPW2025Synthese"
    },
    {
      id: "J6",
      type: "journal",
      year: 2024,
      title: "Polynomial-time checking of generalized Sahlqvist syntactic shape",
      authors: ["Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere"],
      venue: "Theoretical Computer Science",
      doi: "10.1016/j.tcs.2024.114875",
      topics: ["modal"],
      bibtexKey: "ManoorkarPP2024TCS"
    },
    {
      id: "J5",
      type: "journal",
      year: 2024,
      title: "Outlier detection using flexible categorisation and interrogative agendas",
      authors: ["Marcel Boersma", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere", "Apostolos Tzimoulis", "Nachoem M. Wijnberg"],
      venue: "Decision Support Systems",
      doi: "10.1016/j.dss.2024.114196",
      topics: ["fca", "epistemic"],
      bibtexKey: "BoersmaMPPTW2024DSS"
    },
    {
      id: "J4",
      type: "journal",
      year: 2024,
      title: "Modal reduction principles: a parametric shift to graphs",
      authors: ["Willem Conradie", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere"],
      venue: "Journal of Applied Non-Classical Logics",
      doi: "10.1080/11663081.2024.2336377",
      topics: ["modal"],
      bibtexKey: "ConradieMPP2024JANCL"
    },
    {
      id: "J3",
      type: "journal",
      year: 2023,
      title: "Modal reduction principles across relational semantics",
      authors: ["Willem Conradie", "Andrea De Domenico", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere", "Daira Pinto Prieto"],
      venue: "Fuzzy Sets and Systems",
      doi: "10.1016/j.fss.2024.108892",
      topics: ["modal"],
      bibtexKey: "ConradieDMPPP2023FSS"
    },
    {
      id: "J2",
      type: "journal",
      year: 2021,
      title: "Rough concepts",
      authors: ["Willem Conradie", "Sabine Frittella", "Krishna Manoorkar", "Sajad Nazari", "Alessandra Palmigiano", "Apostolos Tzimoulis", "Nachoem M. Wijnberg"],
      venue: "Information Sciences",
      doi: "10.1016/j.ins.2020.05.074",
      topics: ["fca", "modal"],
      bibtexKey: "ConradieFMNPTW2021InfoSci"
    },
    {
      id: "J1",
      type: "journal",
      year: 2020,
      title: "Toward a Dempster–Shafer theory of concepts",
      authors: ["Sabine Frittella", "Krishna Manoorkar", "Alessandra Palmigiano", "Apostolos Tzimoulis", "Nachoem M. Wijnberg"],
      venue: "International Journal of Approximate Reasoning",
      doi: "10.1016/j.ijar.2020.05.004",
      topics: ["uncertainty", "fca"],
      bibtexKey: "FrittellaMPTW2020IJAR"
    },

    // ---------------- REFEREED CONFERENCE & WORKSHOP PROCEEDINGS ----------------
    {
      id: "C17",
      type: "conference",
      year: 2025,
      title: "Hybrid logics with moving names",
      authors: ["Yiwen Ding", "Krishna Manoorkar", "Ni Wayan Switrayni", "Apostolos Tzimoulis"],
      venue: "Workshop on Dynamic Logic – New Trends and Applications (DaLí 2025)",
      venueDetails: "in press",
      topics: ["epistemic", "modal"],
      bibtexKey: "DingMST2025DaLi"
    },
    {
      id: "C16",
      type: "conference",
      year: 2025,
      title: "Probabilistic causal Kripke models",
      authors: ["Yiwen Ding", "Krishna Manoorkar", "Apostolos Tzimoulis", "Ruoding Wang"],
      venue: "Proc. International Workshop on Logic, Rationality and Interaction (LORI 2025)",
      venueDetails: "Springer Nature, p. 51",
      topics: ["causal", "uncertainty"],
      bibtexKey: "DingMTW2025LORI"
    },
    {
      id: "C15",
      type: "conference",
      year: 2025,
      title: "Defeasible reasoning on concepts",
      authors: ["Yiwen Ding", "Krishna Manoorkar", "Ni Wayan Switrayni", "Ruoding Wang"],
      venue: "Asian Workshop on Philosophical Logic (AWPL 2025)",
      venueDetails: "accepted",
      topics: ["fca", "causal"],
      bibtexKey: "DingMSW2025AWPL"
    },
    {
      id: "C14",
      type: "conference",
      year: 2025,
      title: "Monotone modal logic beyond distributivity",
      authors: ["Yiwen Ding", "Krishna Manoorkar", "Alessandra Palmigiano", "Ruoding Wang"],
      venue: "Proc. Indian Conference on Logic and Applications (ICLA 2025)",
      venueDetails: "Springer LNCS 15402, pp. 111–125",
      topics: ["modal"],
      bibtexKey: "DingMPW2025ICLA"
    },
    {
      id: "C13",
      type: "conference",
      year: 2025,
      title: "Fuzzy lattice-based description logic",
      authors: ["Yiwen Ding", "Krishna Manoorkar"],
      venue: "Proc. Workshop on Logical and Semantic Frameworks, with Applications (LSFA 2024)",
      venueDetails: "EPTCS 421, pp. 44–65",
      topics: ["fca", "uncertainty"],
      bibtexKey: "DingManoorkar2025LSFA"
    },
    {
      id: "C12",
      type: "conference",
      year: 2025,
      title: "Query answering in lattice-based description logic",
      authors: ["Krishna Manoorkar", "Ruoding Wang"],
      venue: "Proc. Workshop on Logical and Semantic Frameworks, with Applications (LSFA 2024)",
      venueDetails: "EPTCS 421, pp. 21–43",
      topics: ["fca", "modal"],
      bibtexKey: "ManoorkarWang2025LSFA"
    },
    {
      id: "C11",
      type: "conference",
      year: 2024,
      title: "KLM-style defeasible reasoning on concepts",
      authors: ["Krishna Manoorkar", "Alessandra Palmigiano", "Apostolos Tzimoulis"],
      venue: "What Can FCA Do for Artificial Intelligence? (FCA4AI 2024)",
      venueDetails: "CEUR Workshop Proceedings, Vol. 3911, pp. 9–14",
      topics: ["fca", "causal"],
      bibtexKey: "ManoorkarPT2024FCA4AI"
    },
    {
      id: "C10",
      type: "conference",
      year: 2024,
      title: "Toward the van Benthem characterization theorem for non-distributive modal logic",
      authors: ["Yiwen Ding", "Krishna Manoorkar", "Mattia Panettiere", "Ruoding Wang"],
      venue: "Advances in Modal Logic (AiML 2024)",
      venueDetails: "Vol. 15, pp. 315–334",
      topics: ["modal"],
      bibtexKey: "DingMPW2024AiML"
    },
    {
      id: "C9",
      type: "conference",
      year: 2024,
      title: "Description logic for rough concepts",
      authors: ["Andrea De Domenico", "Krishna Manoorkar", "Alessandra Palmigiano"],
      venue: "Proc. International Joint Conference on Rough Sets (IJCRS 2024)",
      venueDetails: "Springer LNAI 14839, pp. 67–89",
      topics: ["fca", "modal"],
      bibtexKey: "DeDomenicoMP2024IJCRS"
    },
    {
      id: "C8",
      type: "conference",
      year: 2023,
      title: "Non-distributive description logic",
      authors: ["Ineke van der Berg", "Andrea De Domenico", "Giuseppe Greco", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere"],
      venue: "Proc. TABLEAUX 2023",
      venueDetails: "Springer LNAI 14278, pp. 49–69",
      topics: ["fca", "proof"],
      bibtexKey: "VanDerBergDGMPP2023TABLEAUX"
    },
    {
      id: "C7",
      type: "conference",
      year: 2023,
      title: "Causal Kripke models",
      authors: ["Yiwen Ding", "Krishna Manoorkar", "Apostolos Tzimoulis", "Ruoding Wang", "Xiaolong Wang"],
      venue: "Proc. Theoretical Aspects of Rationality and Knowledge (TARK 2023)",
      venueDetails: "EPTCS 379, pp. 185–201",
      topics: ["causal", "epistemic"],
      bibtexKey: "DingMTWW2023TARK"
    },
    {
      id: "C6",
      type: "conference",
      year: 2023,
      title: "Describing and quantifying contradiction between pieces of evidence via Belnap–Dunn logic and Dempster–Shafer theory",
      authors: ["Marta Bílková", "Sabine Frittella", "Daniil Kozhemiachenko", "Ondřej Majer", "Krishna Manoorkar"],
      venue: "Proc. International Symposium on Imprecise Probabilities (ISIPTA 2023)",
      venueDetails: "PMLR 215, pp. 37–47",
      topics: ["uncertainty"],
      bibtexKey: "BilkovaFKMM2023ISIPTA"
    },
    {
      id: "C5",
      type: "conference",
      year: 2023,
      title: "Labelled calculi for lattice-based modal logics",
      authors: ["Ineke van der Berg", "Andrea De Domenico", "Giuseppe Greco", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere"],
      venue: "Proc. ICLA 2023",
      venueDetails: "Springer LNCS 13963, pp. 23–47",
      topics: ["proof", "modal"],
      bibtexKey: "VanDerBergDGMPP2023ICLAa"
    },
    {
      id: "C4",
      type: "conference",
      year: 2023,
      title: "Labelled calculi for the logics of rough concepts",
      authors: ["Ineke van der Berg", "Andrea De Domenico", "Giuseppe Greco", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere"],
      venue: "Proc. ICLA 2023",
      venueDetails: "Springer LNCS 13963, pp. 172–188",
      topics: ["proof", "fca"],
      bibtexKey: "VanDerBergDGMPP2023ICLAb"
    },
    {
      id: "C3",
      type: "conference",
      year: 2022,
      title: "Subordination algebras as semantic environment of input/output logic",
      authors: ["Andrea De Domenico", "Ali Farjami", "Krishna Manoorkar", "Alessandra Palmigiano", "Mattia Panettiere", "Xiaolong Wang"],
      venue: "Proc. WoLLIC 2022",
      venueDetails: "Springer LNCS 13468, pp. 326–343",
      topics: ["causal", "modal"],
      bibtexKey: "DeDomenicoFMPPW2022WoLLIC"
    },
    {
      id: "C2",
      type: "conference",
      year: 2019,
      title: "Logics for rough concept analysis",
      authors: ["Giuseppe Greco", "Peter Jipsen", "Krishna Manoorkar", "Alessandra Palmigiano", "Apostolos Tzimoulis"],
      venue: "Proc. ICLA 2019",
      venueDetails: "Springer LNCS 11600, pp. 144–159",
      topics: ["fca", "proof"],
      bibtexKey: "GrecoJMPT2019ICLA"
    },
    {
      id: "C1",
      type: "conference",
      year: 2018,
      title: "Proper display calculi for rough algebras",
      authors: ["Giuseppe Greco", "Fei Liang", "Krishna Manoorkar", "Alessandra Palmigiano"],
      venue: "Proc. LSFA 2018",
      venueDetails: "ENTCS 344, pp. 101–118",
      topics: ["proof", "modal"],
      bibtexKey: "GrecoLMP2018LSFA"
    },

    // ---------------- DOCTORAL THESIS ----------------
    {
      id: "T1",
      type: "thesis",
      year: 2025,
      title: "Logics for Categorization and Decision-Making",
      authors: ["Krishna Balajirao Manoorkar"],
      venue: "Ph.D. Thesis, Vrije Universiteit Amsterdam",
      venueDetails: "Promotors: Prof. Dr. Alessandra Palmigiano and Prof. Dr. Nachoem M. Wijnberg",
      doi: "10.5463/thesis.1426",
      topics: ["fca", "modal", "uncertainty"],
      abstract: "This thesis develops logical and algebraic frameworks connecting categorization and decision-making, grounded in Formal Concept Analysis (FCA) and modal logic. It introduces novel description logics integrating FCA with classical systems, models multi-agent deliberation via interrogative agendas, and applies these theoretical insights to the design of explainable algorithms for outlier detection.",
      bibtexKey: "Manoorkar2025PhDThesis"
    }
  ]
};
