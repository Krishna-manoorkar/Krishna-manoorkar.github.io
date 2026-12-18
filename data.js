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
      {
        id: "undecidability-residuated-diamond",
        enabled: true,
        defaultOpen: false,
        date: "Dec 2026",
        status: "sketch", // Change to "verified" anytime if you wish to mark it Checked
        tool: "AI-Generated Proof",
        title: "Undecidability and Failure of the Strong Finite Model Property for Lattices with a Residuated Unary Operation",
        topics: ["Lattice-Based Modal Logic", "Undecidability", "Strong Finite Model Property", "Polarities"],
        tex: "assets/notes/undecidability-residuated-diamond.tex",
        summary: String.raw`Let $\Kdia$ denote the class of lattices $(L,\wedge,\vee,\Dia)$ equipped with a residuated unary operation $\Dia$, and let $\Vdiabox$ denote the corresponding variety of expanded algebras $(L,\wedge,\vee,\Dia,\Box)$. By reducing the emptiness problem for unary conjunctive grammars in binary normal form (Jeż and Okhotin, 2010) and constructing infinite countermodels via graded two-sorted polarity-based $\mathrm{LE}$-models, this note shows that the quasi-equational theories of $\Kdia$ and $\Vdiabox$ are undecidable. Consequently, neither $\Kdia$ nor $\Vdiabox$ has the Strong Finite Model Property (and $\Vdiabox$ lacks the Finite Embeddability Property), resolving negatively the unary case $\sigma = (1)$ noted in Buszkowski (2011, Remark 3).`,
        details: String.raw`<h3>1. Statement of Results</h3>
<p>Let $\Kdia$ denote the class of algebras $(L,\wedge,\vee,\Dia)$ in the signature $\{\wedge,\vee,\Dia\}$ such that $(L,\wedge,\vee)$ is a lattice and $\Dia \colon L \to L$ is <em>residuated</em>, meaning that for every $y \in L$ there exists $z \in L$ (necessarily unique) such that for all $x \in L$,
$$\Dia(x) \le y \iff x \le z,$$
where $x \le y$ abbreviates $x \wedge y = x$. Writing $\Box(y)$ for this unique element $z$, let $\Vdiabox$ denote the variety of algebras $(L,\wedge,\vee,\Dia,\Box)$ in the expanded signature $\{\wedge,\vee,\Dia,\Box\}$ axiomatized by the lattice identities together with
$$\Dia(x \vee y) = \Dia(x) \vee \Dia(y), \quad \Box(x \wedge y) = \Box(x) \wedge \Box(y), \quad \Dia(\Box(x)) \le x, \quad x \le \Box(\Dia(x)).$$
Plainly, $\Kdia$ is the exact class of $\{\wedge,\vee,\Dia\}$-reducts of $\Vdiabox$. In every member of $\Kdia$, the operation $\Dia$ is order-preserving and distributes over binary joins; setting $\Dia^0(x) = x$ and $\Dia^{n+1}(x) = \Dia(\Dia^n(x))$, we have $\Dia^n(x \vee y) = \Dia^n(x) \vee \Dia^n(y)$ for all $n \in \mathbb{N}$.</p>

<p>A <em>quasi-identity</em> in a given algebraic signature is an implication of the form
$$(s_1 = t_1 \;\ \& \;\ \dots \;\ \& \;\ s_r = t_r) \implies s_0 = t_0.$$
Recall that a class $\mathcal{C}$ of algebras has the <em>Strong Finite Model Property</em> (SFMP) if every quasi-identity in the signature of $\mathcal{C}$ that fails in some member of $\mathcal{C}$ fails in some finite member of $\mathcal{C}$.</p>

<div class="math-thm">
  <p><strong>Theorem 1.</strong> The quasi-equational theory of $\Kdia$ in the signature $\{\wedge,\vee,\Dia\}$ is undecidable. Consequently, the quasi-equational theory of the variety $\Vdiabox$ in the signature $\{\wedge,\vee,\Dia,\Box\}$ is also undecidable.</p>
</div>

<div class="math-thm">
  <p><strong>Corollary 2.</strong> Neither $\Kdia$ nor $\Vdiabox$ has the Strong Finite Model Property. In particular, $\Vdiabox$ lacks the Finite Embeddability Property.</p>
</div>

<div class="math-proof">
  <p><span class="math-proof-head">Proof of Corollary 2 from Theorem 1.</span> Since $\Kdia$ is the class of $\{\wedge,\vee,\Dia\}$-reducts of the finitely axiomatizable variety $\Vdiabox$ (and is itself axiomatized by finitely many first-order sentences), the set of $\{\wedge,\vee,\Dia\}$-quasi-identities valid in $\Kdia$ is recursively enumerable. On the other hand, one can effectively enumerate all finite $\{\wedge,\vee,\Dia\}$-algebras $(L,\wedge,\vee,\Dia)$, check whether $(L,\wedge,\vee)$ is a lattice and whether $\forall y \in L\,\exists z \in L\,\forall x \in L\;(\Dia(x) \le y \leftrightarrow x \le z)$, and test whether a given quasi-identity fails in $L$; hence the set of quasi-identities refuted in some finite member of $\Kdia$ is also recursively enumerable. If $\Kdia$ had the SFMP, these two recursively enumerable sets would be complements, contradicting Theorem 1. The same holds for $\Vdiabox$ (for varieties of finite signature, SFMP is equivalent to the Finite Embeddability Property). <span class="math-qed">$\square$</span></p>
</div>

<div class="math-def">
  <p><strong>Remark 3.</strong> Corollary 2 resolves negatively the unary case $\sigma = (1)$ noted in [1, Remark 3]. By contrast, the distributive subvariety of $\Vdiabox$ as well as the $\{\wedge,\Dia\}$- and $\{\vee,\Dia\}$-reducts all enjoy the SFMP [1]. Moreover, because the countermodel constructed in Lemma 6 below is a complete lattice (with $\Dia(\bot) = \bot$ and $\Box(\top) = \top$), Theorem 1 and Corollary 2 carry over unchanged to bounded lattices with constants $\{\bot,\top\}$.</p>
</div>

<h3>2. Unary Conjunctive Grammars</h3>
<p>A <em>unary conjunctive grammar</em> in <em>binary normal form</em> [5] is a tuple $G = (\{a\},\mathcal{N},P,S)$, where $\{a\}$ is a one-letter terminal alphabet, $\mathcal{N}$ is a finite set of nonterminals, $S \in \mathcal{N}$ is the start symbol, and $P$ is a finite set of rules, each of one of the two forms
$$A \to a \qquad\text{or}\qquad A \to B_1 C_1 \;\ \& \;\ \dots \;\ \& \;\ B_m C_m \quad (m \ge 1,\; A,B_t,C_t \in \mathcal{N}). \qquad (1)$$
The generated languages $\{L_G(A)\}_{A \in \mathcal{N}}$, with $L_G(A) \subseteq a^+ = \{a^n : n \ge 1\}$, form the componentwise least family of subsets of $a^+$ closed under the rules of $P$:</p>
<ul>
  <li>if $(A \to a) \in P$, then $a^1 \in L_G(A)$;</li>
  <li>if $(A \to B_1 C_1 \ \& \ \dots \ \& \ B_m C_m) \in P$ and $n \ge 1$ is such that for every $t \in \{1,\dots,m\}$ there exist $j_t,k_t \ge 1$ with $j_t + k_t = n$, $a^{j_t} \in L_G(B_t)$, and $a^{k_t} \in L_G(C_t)$, then $a^n \in L_G(A)$.</li>
</ul>
<p>For $B,C \in \mathcal{N}$, we write $L_G(BC) = \{a^{j+k} : a^j \in L_G(B),\; a^k \in L_G(C)\}$; note that every string in $L_G(A)$ has length at least $1$, and every string in $L_G(BC)$ has length at least $2$.</p>

<p>Every conjunctive grammar $G'$ over $\{a\}$ can be effectively converted into a grammar in binary normal form generating $L(G') \cap a^+$, and membership of the empty word $\varepsilon$ in $L(G')$ is decidable by inspection [5, Theorem 1]. By Jeż and Okhotin [4], deciding whether a unary conjunctive grammar generates the empty language is undecidable; hence deciding whether $L_G(S) = \emptyset$ for unary conjunctive grammars $G$ of the form $(1)$ is undecidable.</p>

<h3>3. The Translation $G \mapsto \Phi_G$</h3>
<p>Let $G = (\{a\},\mathcal{N},P,S)$ be a unary conjunctive grammar in binary normal form. Adding a dummy nonterminal $D \notin \mathcal{N}$ and rule $D \to SS$ if necessary (which does not alter $L_G(S)$), we may assume that $P$ contains at least one conjunctive rule. Let
$$e_1 = (B_1,C_1),\quad e_2 = (B_2,C_2),\quad \dots,\quad e_K = (B_K,C_K) \qquad (K \ge 1)$$
be an enumeration of all distinct pairs $(B,C) \in \mathcal{N}^2$ occurring in conjunctive rules of $P$, and set
$$M = K + 1 \ge 2.$$
We introduce a finite set $V_0$ of variables consisting of:</p>
<ul>
  <li>a source $u_0$, a shared sink $z_0$, and a test variable $v_{\mathrm{test}}$;</li>
  <li>for each nonterminal $A \in \mathcal{N}$, a prefix variable $r_A$ and a dual-suffix variable $l^{\mathrm{dual}}_A$;</li>
  <li>for each pair index $I \in \{1,\dots,K\}$, a dedicated sink $z_I$ and a top-suffix variable $l^{\mathrm{top}}_I$;</li>
  <li>mod-$M$ clock variables $m_i$, $n_i$, and $n_{I,i}$ for each $i \in \{0,\dots,M-1\}$ and $I \in \{1,\dots,K\}$.</li>
</ul>

<p>Define $\Phi_G$ to be the finite set of $\{\wedge,\vee,\Dia\}$-inequalities consisting of the following five groups:</p>
<ol style="list-style: none; padding-left: 0.4rem;">
  <li><strong>(G1)</strong> <em>Sink links and mod-$M$ clocks:</em>
    $$\begin{aligned}
      z_0 &\le z_I && (1 \le I \le K), \\
      u_0 &\le m_0, \qquad \Dia(m_i) \le m_{(i+1)\bmod M} && (0 \le i < M), \\
      n_0 &\le z_0, \qquad \Dia(n_{(i+1)\bmod M}) \le n_i && (0 \le i < M), \\
      n_{I,0} &\le z_I, \qquad \Dia(n_{I,(i+1)\bmod M}) \le n_{I,i} && (1 \le I \le K,\; 0 \le i < M).
    \end{aligned}$$
  </li>
  <li><strong>(G2)</strong> <em>Terminal rules:</em> for each rule $(A \to a) \in P$,
    $$\Dia^M(u_0) \le r_A, \qquad \Dia^M(l^{\mathrm{dual}}_A) \le z_0,$$
    and $\Dia^M(l^{\mathrm{top}}_I) \le z_I$ for every $I \in \{1,\dots,K\}$ with $C_I = A$.
  </li>
  <li><strong>(G3)</strong> <em>Bridges:</em> for each $I \in \{1,\dots,K\}$ with $e_I = (B_I,C_I)$,
    $$\Dia^I(r_{B_I}) \le l^{\mathrm{dual}}_{C_I}, \qquad r_{B_I} \le l^{\mathrm{top}}_I.$$
  </li>
  <li><strong>(G4)</strong> <em>Conjunctive rules:</em> for each rule $(A \to e_{I_1} \ \& \ \dots \ \& \ e_{I_m}) \in P$,
    $$\begin{gathered}
      z_{I_1} \wedge \dots \wedge z_{I_m} \wedge m_0 \le r_A, \\
      l^{\mathrm{dual}}_A \le \Dia^{I_1}(u_0) \vee \dots \vee \Dia^{I_m}(u_0) \vee n_0,
    \end{gathered}$$
    and, for every $I \in \{1,\dots,K\}$ with $C_I = A$,
    $$l^{\mathrm{top}}_I \le \Dia^{I_1}(u_0) \vee \dots \vee \Dia^{I_m}(u_0) \vee n_{I,0}.$$
  </li>
  <li><strong>(G5)</strong> <em>Non-emptiness trigger:</em>
    $$v_{\mathrm{test}} \le l^{\mathrm{dual}}_S, \qquad v_{\mathrm{test}} \le \Dia(v_{\mathrm{test}}).$$
  </li>
</ol>

<h3>4. Completeness and Soundness</h3>

<div class="math-thm">
  <p><strong>Lemma 4 (Completeness).</strong> If $L_G(S) \neq \emptyset$, then $\Kdia \models (\Phi_G \implies v_{\mathrm{test}} \le z_0)$.</p>
</div>

<div class="math-proof">
  <p><span class="math-proof-head">Proof.</span> Let $(L,\wedge,\vee,\Dia) \in \Kdia$ satisfy $\Phi_G$ under a valuation that we suppress from the notation. By induction on $q \in \mathbb{N}$, the clock inequalities in (G1) give $\Dia^M(m_0) \le m_0$, $\Dia^M(n_0) \le n_0$, and $\Dia^M(n_{I,0}) \le n_{I,0}$, whence
  $$\Dia^{Mq}(u_0) \le m_0, \qquad \Dia^{Mq}(n_0) \le z_0, \qquad \Dia^{Mq}(n_{I,0}) \le z_I \qquad (1 \le I \le K) \qquad (2)$$
  for all $q \in \mathbb{N}$.</p>

  <p>We next show by induction on derivations in $G$ that for every $A \in \mathcal{N}$ and every $a^n \in L_G(A)$,
  $$\Dia^{Mn}(u_0) \le r_A, \qquad \Dia^{Mn}(l^{\mathrm{dual}}_A) \le z_0, \qquad\text{and}\qquad \Dia^{Mn}(l^{\mathrm{top}}_I) \le z_I \text{ whenever } C_I = A. \qquad (3)$$
  If $a^1 \in L_G(A)$ is derived from $(A \to a) \in P$, then $(3)$ holds directly by (G2).</p>

  <p>Suppose $a^n \in L_G(A)$ is derived via a conjunctive rule $(A \to e_{I_1} \ \& \ \dots \ \& \ e_{I_m}) \in P$, so that for each $t \in \{1,\dots,m\}$ we have $n = j_t + k_t$ with $a^{j_t} \in L_G(B_{I_t})$ and $a^{k_t} \in L_G(C_{I_t})$ satisfying $(3)$. Using the bridges in (G3) and monotonicity of $\Dia$:</p>
  <ul>
    <li>Applying $\Dia^{I_t}$ to $\Dia^{Mj_t}(u_0) \le r_{B_{I_t}}$ gives $\Dia^{Mj_t + I_t}(u_0) \le \Dia^{I_t}(r_{B_{I_t}}) \le l^{\mathrm{dual}}_{C_{I_t}}$; applying $\Dia^{Mk_t}$ then gives
      $$\Dia^{Mn + I_t}(u_0) \le \Dia^{Mk_t}(l^{\mathrm{dual}}_{C_{I_t}}) \le z_0.$$</li>
    <li>Combining $\Dia^{Mj_t}(u_0) \le r_{B_{I_t}} \le l^{\mathrm{top}}_{I_t}$ with $\Dia^{Mk_t}$ gives
      $$\Dia^{Mn}(u_0) \le \Dia^{Mk_t}(l^{\mathrm{top}}_{I_t}) \le z_{I_t}.$$</li>
  </ul>
  <p>Together with $\Dia^{Mn}(u_0) \le m_0$ from $(2)$, the first inequality of (G4) yields
  $$\Dia^{Mn}(u_0) \le z_{I_1} \wedge \dots \wedge z_{I_m} \wedge m_0 \le r_A.$$
  For $l^{\mathrm{dual}}_A$, applying $\Dia^{Mn}$ to the second inequality of (G4) and using join-distributivity of $\Dia^{Mn}$ gives
  $$\Dia^{Mn}(l^{\mathrm{dual}}_A) \le \Dia^{Mn + I_1}(u_0) \vee \dots \vee \Dia^{Mn + I_m}(u_0) \vee \Dia^{Mn}(n_0) \le z_0.$$
  Similarly, for each $I$ with $C_I = A$, we have $\Dia^{Mn + I_t}(u_0) \le z_0 \le z_I$ by (G1) and $\Dia^{Mn}(n_{I,0}) \le z_I$ by $(2)$, so applying $\Dia^{Mn}$ to the third inequality of (G4) yields $\Dia^{Mn}(l^{\mathrm{top}}_I) \le z_I$. This completes the induction for $(3)$.</p>

  <p>Finally, choose $a^n \in L_G(S)$. Iterating $v_{\mathrm{test}} \le \Dia(v_{\mathrm{test}})$ from (G5) gives $v_{\mathrm{test}} \le \Dia^{Mn}(v_{\mathrm{test}})$, so $v_{\mathrm{test}} \le l^{\mathrm{dual}}_S$ and $(3)$ yield
  $$v_{\mathrm{test}} \le \Dia^{Mn}(v_{\mathrm{test}}) \le \Dia^{Mn}(l^{\mathrm{dual}}_S) \le z_0.$$
  <span class="math-qed">$\square$</span></p>
</div>

<p>To prove the converse when $L_G(S) = \emptyset$, we use the two-sorted polarity-based semantics ($\mathrm{LE}$-frames and $\mathrm{LE}$-models) for non-distributive modal logics developed by Conradie, Palmigiano, et al. [2, 3].</p>

<p>Recall that a <em>polarity</em> is a triple $\mathfrak{P} = (A,X,I)$, where $A$ is a set of <em>objects</em>, $X$ is a set of <em>features</em>, and $I \subseteq A \times X$ is an incidence relation. For $B \subseteq A$ and $Y \subseteq X$, define
$$B^\uparrow := \{x \in X : \forall a \in B,\; a \mathrel{I} x\}, \qquad Y^\downarrow := \{a \in A : \forall x \in Y,\; a \mathrel{I} x\}.$$
A subset $B \subseteq A$ (resp. $Y \subseteq X$) is <em>Galois-stable</em> if $B^{\uparrow\downarrow} = B$ (resp. $Y^{\downarrow\uparrow} = Y$). A <em>formal concept</em> of $\mathfrak{P}$ is a pair $c = (\ext{c},\inten{c}) \in \mathcal{P}(A) \times \mathcal{P}(X)$ such that $\ext{c}^\uparrow = \inten{c}$ and $\inten{c}^\downarrow = \ext{c}$. Ordered by $c_1 \le c_2 \iff \ext{c_1} \subseteq \ext{c_2} \iff \inten{c_2} \subseteq \inten{c_1}$, the formal concepts of $\mathfrak{P}$ form a complete lattice $\mathfrak{P}^+$ with binary meet and join
$$c_1 \wedge c_2 = \big(\ext{c_1} \cap \ext{c_2},\; (\ext{c_1} \cap \ext{c_2})^\uparrow\big), \qquad c_1 \vee c_2 = \big((\inten{c_1} \cap \inten{c_2})^\downarrow,\; \inten{c_1} \cap \inten{c_2}\big).$$</p>

<p>An <em>$\mathrm{LE}$-frame</em> (for $\{\wedge,\vee,\Dia\}$) is a tuple $\mathfrak{F} = (A,X,I,R_\Dia)$ such that $\mathfrak{P} = (A,X,I)$ is a polarity and $R_\Dia \subseteq X \times A$ is <em>$I$-compatible</em>, meaning that for every $a \in A$ and $x \in X$, the sections
$$R_\Dia^{(0)}[a] := \{y \in X : y \mathrel{R_\Dia} a\} \qquad\text{and}\qquad R_\Dia^{(1)}[x] := \{b \in A : x \mathrel{R_\Dia} b\}$$
are Galois-stable in $X$ and $A$, respectively. For $B \subseteq A$ and $Y \subseteq X$, write $R_\Dia^{(0)}[B] := \{y \in X : \forall b \in B,\; y \mathrel{R_\Dia} b\} = \bigcap_{b \in B} R_\Dia^{(0)}[b]$ and $R_\Dia^{(1)}[Y] := \{b \in A : \forall y \in Y,\; y \mathrel{R_\Dia} b\} = \bigcap_{y \in Y} R_\Dia^{(1)}[y]$. Since intersections of Galois-stable sets are Galois-stable, the <em>complex algebra</em> $\mathfrak{F}^+ = (\mathfrak{P}^+,\wedge,\vee,\Dia^{\mathfrak{P}^+})$ is well-defined by setting
$$\Dia^{\mathfrak{P}^+}(c) := \Big(\big(R_\Dia^{(0)}[\ext{c}]\big)^\downarrow,\; R_\Dia^{(0)}[\ext{c}]\Big) \qquad (c \in \mathfrak{P}^+).$$
Moreover, $\mathfrak{F}^+ \in \Kdia$: defining $\blacksquare^{\mathfrak{P}^+}(d) := \big(R_\Dia^{(1)}[\inten{d}],\; R_\Dia^{(1)}[\inten{d}]^\uparrow\big) \in \mathfrak{P}^+$, we have for all $c,d \in \mathfrak{P}^+$,
$$\begin{aligned}
  \Dia^{\mathfrak{P}^+}(c) \le d
  &\iff \inten{d} \subseteq R_\Dia^{(0)}[\ext{c}]
   \iff \forall x \in \inten{d},\,\forall a \in \ext{c},\; x \mathrel{R_\Dia} a \\
  &\iff \ext{c} \subseteq R_\Dia^{(1)}[\inten{d}]
   \iff c \le \blacksquare^{\mathfrak{P}^+}(d).
\end{aligned}$$</p>

<p>An <em>$\mathrm{LE}$-model</em> over variables $V_0$ is a pair $\mathfrak{M} = (\mathfrak{F},V)$ where $\mathfrak{F} = (A,X,I,R_\Dia)$ is an $\mathrm{LE}$-frame and $V \colon V_0 \to \mathfrak{P}^+$ is a valuation (with unique homomorphic extension $\overline{V}$ to all $\{\wedge,\vee,\Dia\}$-terms). The satisfaction relation $\Vdash$ (between objects $a \in A$ and terms) and co-satisfaction relation $\succ$ (between features $x \in X$ and terms) are defined inductively by:
$$\begin{aligned}
  \mathfrak{M}, a \Vdash p &\iff a \in \ext{V(p)}, \\
  \mathfrak{M}, x \succ p &\iff x \in \inten{V(p)}, \\
  \mathfrak{M}, a \Vdash \varphi \wedge \psi &\iff \mathfrak{M}, a \Vdash \varphi \text{ and } \mathfrak{M}, a \Vdash \psi, \\
  \mathfrak{M}, x \succ \varphi \wedge \psi &\iff \forall a \in A\;(\mathfrak{M}, a \Vdash \varphi \wedge \psi \Rightarrow a \mathrel{I} x), \\
  \mathfrak{M}, a \Vdash \varphi \vee \psi &\iff \forall x \in X\;(\mathfrak{M}, x \succ \varphi \vee \psi \Rightarrow a \mathrel{I} x), \\
  \mathfrak{M}, x \succ \varphi \vee \psi &\iff \mathfrak{M}, x \succ \varphi \text{ and } \mathfrak{M}, x \succ \psi, \\
  \mathfrak{M}, a \Vdash \Dia \varphi &\iff \forall x \in X\;(\mathfrak{M}, x \succ \Dia \varphi \Rightarrow a \mathrel{I} x), \\
  \mathfrak{M}, x \succ \Dia \varphi &\iff \forall a \in A\;(\mathfrak{M}, a \Vdash \varphi \Rightarrow x \mathrel{R_\Dia} a).
\end{aligned}$$
A routine induction on $\varphi$ shows that $\ext{\overline{V}(\varphi)} = \{a \in A : \mathfrak{M}, a \Vdash \varphi\}$ and $\inten{\overline{V}(\varphi)} = \{x \in X : \mathfrak{M}, x \succ \varphi\}$ [2, 3]. Writing $\mathfrak{M} \models (\varphi \le \psi)$ for $\overline{V}(\varphi) \le_{\mathfrak{F}^+} \overline{V}(\psi)$, we therefore have
$$\mathfrak{M} \models (\varphi \le \psi) \iff \forall a \in A\;(\mathfrak{M}, a \Vdash \varphi \Rightarrow \mathfrak{M}, a \Vdash \psi) \iff \forall x \in X\;(\mathfrak{M}, x \succ \psi \Rightarrow \mathfrak{M}, x \succ \varphi). \qquad (4)$$</p>

<div class="math-thm">
  <p><strong>Lemma 5 (Graded $\mathrm{LE}$-Model).</strong> Let $V_0$ be a finite set and let $(S_N)_{N \ge 0}$ be a sequence of binary relations on $V_0$ such that $(p,p) \in S_0$ for all $p \in V_0$ and $S_a \circ S_b \subseteq S_{a+b}$ for all $a,b \in \mathbb{N}$. Put $A := \mathbb{N} \times V_0$ and $X := \mathbb{N} \times V_0$, define $I \subseteq A \times X$ and $R_\Dia \subseteq X \times A$ by
  $$(a,u) \mathrel{I} (b,w) \iff (u,w) \in S_{a+b}, \qquad (b,w) \mathrel{R_\Dia} (a,u) \iff (u,w) \in S_{a+b+1},$$
  and define $V \colon V_0 \to \mathfrak{P}^+$ by $V(p) := (\{(0,p)\}^{\uparrow\downarrow}, \{(0,p)\}^\uparrow)$ for $p \in V_0$. Then:</p>
  <ol style="list-style: none; padding-left: 0.4rem;">
    <li><strong>(i)</strong> $\mathfrak{F} = (A,X,I,R_\Dia)$ is an $\mathrm{LE}$-frame (so $\mathfrak{F}^+ \in \Kdia$), and $\mathfrak{M} = (\mathfrak{F},V)$ is an $\mathrm{LE}$-model.</li>
    <li><strong>(ii)</strong> For all $p \in V_0$, $k \in \mathbb{N}$, and $(b,w) \in X$,
      $$\mathfrak{M}, (b,w) \succ \Dia^k(p) \iff (p,w) \in S_{k+b}.$$</li>
    <li><strong>(iii)</strong> For all $p,q \in V_0$ and $k \in \mathbb{N}$,
      $$\mathfrak{M} \models (\Dia^k(p) \le q) \iff (p,q) \in S_k.$$</li>
  </ol>
</div>

<div class="math-proof">
  <p><span class="math-proof-head">Proof.</span> (i) For every $(a,u) \in A$ and $(b,w) \in X$, since $a + b + 1 = (a+1) + b = a + (b+1)$, we have
  $$R_\Dia^{(0)}[(a,u)] = \{(a+1,u)\}^\uparrow \qquad\text{and}\qquad R_\Dia^{(1)}[(b,w)] = \{(b+1,w)\}^\downarrow,$$
  which are Galois-stable in $X$ and $A$, respectively. Thus $R_\Dia$ is $I$-compatible, so $\mathfrak{F}$ is an $\mathrm{LE}$-frame and $\mathfrak{M} = (\mathfrak{F},V)$ is an $\mathrm{LE}$-model.</p>

  <p>(ii) We proceed by induction on $k \in \mathbb{N}$. For $k = 0$, $\mathfrak{M}, (b,w) \succ p \iff (b,w) \in \{(0,p)\}^\uparrow \iff (0,p) \mathrel{I} (b,w) \iff (p,w) \in S_b$. Assuming the equivalence holds for $k$, we have $\inten{\overline{V}(\Dia^k(p))} = \{(k,p)\}^\uparrow$ and hence $\ext{\overline{V}(\Dia^k(p))} = \{(k,p)\}^{\uparrow\downarrow}$. Therefore,
  $$\begin{aligned}
    \mathfrak{M}, (b,w) \succ \Dia^{k+1}(p)
    &\iff \forall (a,u) \in \{(k,p)\}^{\uparrow\downarrow},\; (b,w) \mathrel{R_\Dia} (a,u) \\
    &\iff \{(k,p)\}^{\uparrow\downarrow} \subseteq R_\Dia^{(1)}[(b,w)] = \{(b+1,w)\}^\downarrow \\
    &\iff (k,p) \in \{(b+1,w)\}^\downarrow
     \iff (p,w) \in S_{k+b+1},
  \end{aligned}$$
  where the third equivalence uses Galois-stability of $\{(b+1,w)\}^\downarrow$.</p>

  <p>(iii) By $(4)$ and (ii), $\mathfrak{M} \models (\Dia^k(p) \le q)$ holds if and only if $(q,w) \in S_b \implies (p,w) \in S_{k+b}$ for all $(b,w) \in X$. If this condition holds, taking $(b,w) = (0,q)$ and using $(q,q) \in S_0$ gives $(p,q) \in S_k$; conversely, if $(p,q) \in S_k$, then $S_k \circ S_b \subseteq S_{k+b}$ yields $(p,w) \in S_{k+b}$ whenever $(q,w) \in S_b$. <span class="math-qed">$\square$</span></p>
</div>

<div class="math-thm">
  <p><strong>Lemma 6 (Soundness).</strong> If $L_G(S) = \emptyset$, then $\Kdia \not\models (\Phi_G \implies v_{\mathrm{test}} \le z_0)$.</p>
</div>

<div class="math-proof">
  <p><span class="math-proof-head">Proof.</span> Assume $L_G(S) = \emptyset$. Consider the weighted directed graph $\Gamma_G$ on vertex set $V_0$, with edge weights in $\mathbb{N}$, consisting of the following directed edges:</p>
  <ol style="list-style: none; padding-left: 0.4rem;">
    <li><strong>(1)</strong> $z_0 \xrightarrow{0} z_I$ ($1 \le I \le K$) and $v_{\mathrm{test}} \xrightarrow{0} l^{\mathrm{dual}}_S$;</li>
    <li><strong>(2)</strong> $u_0 \xrightarrow{0} m_0$, $n_0 \xrightarrow{0} z_0$, $n_{I,0} \xrightarrow{0} z_I$ ($1 \le I \le K$), and for $0 \le i < M$,
      $$m_i \xrightarrow{1} m_{(i+1)\bmod M}, \qquad n_{(i+1)\bmod M} \xrightarrow{1} n_i, \qquad n_{I,(i+1)\bmod M} \xrightarrow{1} n_{I,i};$$</li>
    <li><strong>(3)</strong> $r_{B_I} \xrightarrow{I} l^{\mathrm{dual}}_{C_I}$ and $r_{B_I} \xrightarrow{0} l^{\mathrm{top}}_I$ for each $1 \le I \le K$ with $e_I = (B_I,C_I)$;</li>
    <li><strong>(4)</strong> for every $A \in \mathcal{N}$ and every $a^n \in L_G(A)$, the edges $u_0 \xrightarrow{Mn} r_A$, $l^{\mathrm{dual}}_A \xrightarrow{Mn} z_0$, and $l^{\mathrm{top}}_I \xrightarrow{Mn} z_I$ for each $1 \le I \le K$ with $C_I = A$.</li>
  </ol>
  <p>For each $N \in \mathbb{N}$, define $(p,q) \in S_N$ if and only if there exists a directed path from $p$ to $q$ in $\Gamma_G$ of total weight $N$. Trivial ($0$-edge) paths give $(p,p) \in S_0$, and concatenation of paths gives $S_a \circ S_b \subseteq S_{a+b}$. Let $\mathfrak{M}_G = (\mathfrak{F}_G,V)$ be the graded $\mathrm{LE}$-model associated to $(S_N)_{N \ge 0}$ by Lemma 5, with complex algebra $\mathfrak{F}_G^+ \in \Kdia$.</p>

  <p>Observe the structure of paths in $\Gamma_G$:</p>
  <ul>
    <li><em>Clocks:</em> No edge leaves $\{m_0,\dots,m_{M-1}\}$, and only $u_0 \xrightarrow{0} m_0$ enters it; hence $(u,m_0) \in S_a$ holds iff either $u = u_0$ and $a \equiv 0 \pmod{M}$, or $u = m_i$ and $a \equiv -i \pmod{M}$ (and no $m_i$ has a path to any $z_J$). Symmetrically, no edge enters $\{n_0,\dots,n_{M-1}\}$ from outside and it exits solely via $n_0 \xrightarrow{0} z_0$ (and $z_0 \xrightarrow{0} z_J$), so $(n_0,w) \in S_b$ holds iff either $w = n_{(-b)\bmod M}$, or $b \equiv 0 \pmod{M}$ and $w \in \{z_0,z_1,\dots,z_K\}$. Likewise, $(n_{I,0},w) \in S_b$ holds iff either $w = n_{I,(-b)\bmod M}$, or $b \equiv 0 \pmod{M}$ and $w = z_I$. Note that $u_0$ has no path to any $n_i$ or $n_{I,i}$.</li>
    <li><em>Paths from $u_0$ to $z_0$ and $z_J$:</em> Outside the clock cycles, every edge moves strictly along the layers
      $$\{v_{\mathrm{test}},u_0\} \to \{r_A\} \to \{l^{\mathrm{dual}}_A, l^{\mathrm{top}}_I\} \to \{z_0\} \to \{z_1,\dots,z_K\}.$$
      Consequently, every path from $u_0$ to $z_0$ has the form $u_0 \xrightarrow{Mj} r_{B_I} \xrightarrow{I} l^{\mathrm{dual}}_{C_I} \xrightarrow{Mk} z_0$ of weight $M(j+k) + I$ with $a^j \in L_G(B_I)$ and $a^k \in L_G(C_I)$. Since $1 \le I \le K < M$, the remainder modulo $M$ uniquely determines $I$, and $j + k \ge 2$; therefore, for all $q \in \mathbb{N}$ and $1 \le I \le K$,
      $$(u_0,z_0) \in S_{Mq + I} \iff q \ge 2 \text{ and } a^q \in L_G(B_I C_I). \qquad (5)$$
      Similarly, a path from $u_0$ to $z_J$ ($1 \le J \le K$) either factors through $z_0 \xrightarrow{0} z_J$ (of weight $\equiv I \not\equiv 0 \pmod{M}$) or takes the unshifted bridge $u_0 \xrightarrow{Mj} r_{B_J} \xrightarrow{0} l^{\mathrm{top}}_J \xrightarrow{Mk} z_J$ (of weight $M(j+k) \equiv 0 \pmod{M}$). Hence, for all $q \in \mathbb{N}$ and $1 \le I,J \le K$,
      $$\begin{aligned}
        (u_0,z_J) \in S_{Mq} &\iff q \ge 2 \text{ and } a^q \in L_G(B_J C_J), && (6) \\
        (u_0,z_J) \in S_{Mq + I} &\iff q \ge 2 \text{ and } a^q \in L_G(B_I C_I). && (7)
      \end{aligned}$$</li>
  </ul>

  <p>We verify using $(4)$ that $\mathfrak{M}_G$ validates (G1)–(G5) and refutes $v_{\mathrm{test}} \le z_0$:</p>

  <p><em>(G1)–(G3) and $v_{\mathrm{test}} \le l^{\mathrm{dual}}_S$:</em> Each of these inequalities has the form $\Dia^k(p) \le q$ where $p \xrightarrow{k} q$ is an edge of $\Gamma_G$ (for (G2), $(A \to a) \in P$ implies $a^1 \in L_G(A)$, providing the weight-$M$ edges in (4)). Thus $(p,q) \in S_k$, so $\mathfrak{M}_G \models (\Dia^k(p) \le q)$ by Lemma 5(iii).</p>

  <p><em>(G4):</em> Fix a rule $(A \to e_{I_1} \ \& \ \dots \ \& \ e_{I_m}) \in P$.</p>
  <ul>
    <li><em>Prefix inequality (via $\Vdash$ on objects):</em> Suppose $\mathfrak{M}_G, (a,u) \Vdash z_{I_1} \wedge \dots \wedge z_{I_m} \wedge m_0$, so $\mathfrak{M}_G, (a,u) \Vdash m_0$ and $\mathfrak{M}_G, (a,u) \Vdash z_{I_t}$ for all $1 \le t \le m$. For any variable $p \in V_0$, $(p,p) \in S_0$ gives $\mathfrak{M}_G, (0,p) \succ p$, so $\mathfrak{M}_G, (a,u) \Vdash p$ implies $(a,u) \mathrel{I} (0,p)$, i.e., $(u,p) \in S_a$. Applying this to $m_0$ and $z_{I_t}$ yields $(u,m_0) \in S_a$ and $(u,z_{I_t}) \in S_a$ ($1 \le t \le m$). Since no $m_i$ can reach $z_{I_1}$, we must have $u = u_0$ and $a = Mq$ for some $q \in \mathbb{N}$; by $(6)$, $q \ge 2$ and $a^q \in \bigcap_{t=1}^m L_G(B_{I_t} C_{I_t}) \subseteq L_G(A)$. Hence $u_0 \xrightarrow{Mq} r_A$ is an edge of $\Gamma_G$, so $(u_0,r_A) \in S_{Mq}$. For every $(b,w) \in X$ with $\mathfrak{M}_G, (b,w) \succ r_A$ (that is, $(r_A,w) \in S_b$), path concatenation yields $(u_0,w) \in S_{Mq+b}$, i.e., $(Mq,u_0) \mathrel{I} (b,w)$; therefore $\mathfrak{M}_G, (a,u) \Vdash r_A$.</li>
    <li><em>Dual-suffix inequality (via $\succ$ on features):</em> Suppose $\mathfrak{M}_G, (b,w) \succ \Dia^{I_1}(u_0) \vee \dots \vee \Dia^{I_m}(u_0) \vee n_0$. By the co-satisfaction clause for $\vee$ and Lemma 5(ii), this means $(n_0,w) \in S_b$ and $(u_0,w) \in S_{I_t + b}$ for all $1 \le t \le m$. Since $u_0$ cannot reach any $n_i$, the characterization of $(n_0,w) \in S_b$ forces $b = Mq$ ($q \in \mathbb{N}$) and $w \in \{z_0,z_1,\dots,z_K\}$. By $(5)$ and $(7)$, $(u_0,w) \in S_{Mq + I_t}$ implies $q \ge 2$ and $a^q \in \bigcap_{t=1}^m L_G(B_{I_t} C_{I_t}) \subseteq L_G(A)$. Hence $l^{\mathrm{dual}}_A \xrightarrow{Mq} z_0$ is an edge of $\Gamma_G$ (followed by $z_0 \xrightarrow{0} z_J$ if $w = z_J$), so $(l^{\mathrm{dual}}_A,w) \in S_{Mq} = S_b$, i.e., $\mathfrak{M}_G, (b,w) \succ l^{\mathrm{dual}}_A$.</li>
    <li><em>Top-suffix inequalities (via $\succ$ on features):</em> For each $1 \le I \le K$ with $C_I = A$, suppose $\mathfrak{M}_G, (b,w) \succ \Dia^{I_1}(u_0) \vee \dots \vee \Dia^{I_m}(u_0) \vee n_{I,0}$. Then $(n_{I,0},w) \in S_b$ and $(u_0,w) \in S_{I_t + b}$ ($1 \le t \le m$), forcing $b = Mq$ and $w = z_I$ with $q \ge 2$ and $a^q \in L_G(A) = L_G(C_I)$. This gives the edge $l^{\mathrm{top}}_I \xrightarrow{Mq} z_I$, so $(l^{\mathrm{top}}_I,z_I) \in S_{Mq}$, i.e., $\mathfrak{M}_G, (b,w) \succ l^{\mathrm{top}}_I$.</li>
  </ul>

  <p><em>(G5) and refutation of $v_{\mathrm{test}} \le z_0$:</em> Because $L_G(S) = \emptyset$, the vertex $l^{\mathrm{dual}}_S$ has out-degree $0$ in $\Gamma_G$. Since $v_{\mathrm{test}} \xrightarrow{0} l^{\mathrm{dual}}_S$ is the only outgoing edge from $v_{\mathrm{test}}$, we have $(v_{\mathrm{test}},w) \in S_N$ only when $N = 0$ and $w \in \{v_{\mathrm{test}}, l^{\mathrm{dual}}_S\}$. By Lemma 5(ii), no $(b,w) \in X$ satisfies $\mathfrak{M}_G, (b,w) \succ \Dia(v_{\mathrm{test}})$ (as $1 + b \ge 1$), so $\mathfrak{M}_G \models (v_{\mathrm{test}} \le \Dia(v_{\mathrm{test}}))$ holds vacuously. On the other hand, $(z_0,z_0) \in S_0$ and $(v_{\mathrm{test}},z_0) \notin S_0$ give $\mathfrak{M}_G, (0,z_0) \succ z_0$ and $\mathfrak{M}_G, (0,z_0) \not\succ v_{\mathrm{test}}$, so $\mathfrak{M}_G \not\models (v_{\mathrm{test}} \le z_0)$.</p>

  <p>Evaluating in the complex algebra $\mathfrak{F}_G^+ \in \Kdia$ under $V$ therefore satisfies $\Phi_G$ and refutes $v_{\mathrm{test}} \le z_0$. <span class="math-qed">$\square$</span></p>
</div>

<div class="math-proof">
  <p><span class="math-proof-head">Proof of Theorem 1.</span> Given a unary conjunctive grammar $G = (\{a\},\mathcal{N},P,S)$ in binary normal form, the finite set of $\{\wedge,\vee,\Dia\}$-inequalities $\Phi_G$ is effectively computable from $G$. By Lemmas 4 and 6,
  $$L_G(S) \neq \emptyset \iff \Kdia \models (\Phi_G \implies v_{\mathrm{test}} \le z_0) \iff \Vdiabox \models (\Phi_G \implies v_{\mathrm{test}} \le z_0),$$
  where the second equivalence holds because $\Phi_G \implies v_{\mathrm{test}} \le z_0$ is $\Box$-free and $\Kdia$ is the $\{\wedge,\vee,\Dia\}$-reduct of $\Vdiabox$. Since emptiness of unary conjunctive grammars in binary normal form is undecidable [4], both quasi-equational theories are undecidable. <span class="math-qed">$\square$</span></p>
</div>

<h3>References</h3>
<ol>
  <li>W. Buszkowski, <em>Interpolation and FEP for logics of residuated algebras</em>, Logic Journal of the IGPL <strong>19</strong> (2011), no. 3, 437–454.</li>
  <li>W. Conradie, S. Frittella, A. Palmigiano, M. Piazzai, A. Tzimoulis, and N. Wijnberg, <em>Categories: How I learned to stop worrying and love two sorts</em>, in <em>Logic, Language, Information, and Computation (WoLLIC 2017)</em>, Lecture Notes in Computer Science, vol. 10388, Springer, 2017, pp. 92–109.</li>
  <li>W. Conradie, A. Palmigiano, C. Robinson, and N. Wijnberg, <em>Non-distributive logics: from semantics to meaning</em>, in A. Rezuș (ed.), <em>Contemporary Logic and Computing</em>, Landscapes in Logic, vol. 1, College Publications, 2020.</li>
  <li>A. Jeż and A. Okhotin, <em>Conjunctive grammars over a unary alphabet: undecidability and unbounded growth</em>, Theory of Computing Systems <strong>46</strong> (2010), no. 1, 27–58.</li>
  <li>A. Okhotin, <em>Conjunctive grammars</em>, Journal of Automata, Languages and Combinatorics <strong>6</strong> (2001), no. 4, 519–535.</li>
</ol>`
      },

      {
        id: "monotone-map-b4",
        enabled: true,
        defaultOpen: false,
        date: "Dec 2026",
        status: "sketch", // Change to "verified" anytime if you wish to mark it Checked
        tool: "AI-Generated Proof",
        title: "A Monotone Map on the Four-Element Boolean Algebra Not Generated by Normal Modal Operators",
        topics: ["Boolean Algebras", "Modal Operators", "Monotone Maps"],
        tex: "assets/notes/monotone-map-b4.tex",
        summary: String.raw`Every normal Box operator and every normal Diamond operator on a Boolean algebra is monotone, and hence so is every map in the semigroup they generate under composition. This note gives an elementary, self-contained proof that the converse fails already on the four-element Boolean algebra $B_4$: there is a monotone unary map $f \colon B_4 \to B_4$ fixing both $0$ and $1$ that cannot be written as any finite composition of normal Box and Diamond operators. It further shows that $B_4$ is the smallest Boolean algebra admitting such a counterexample, classifies all $34$ maps in the generated semigroup on $B_4$ (out of the $36$ monotone maps), and exhibits an eight-element example showing that endpoint-preserving compositions need not reduce to single normal operators on larger Boolean algebras.`,
        details: String.raw`<h3>1. Preliminaries and Main Result</h3>
<p>Let $(B, \wedge, \vee, \neg, 0, 1)$ be a Boolean algebra equipped with its standard partial order $x \le y \iff x \wedge y = x$. A unary map $g \colon B \to B$ is <em>monotone</em> if $x \le y$ implies $g(x) \le g(y)$ for all $x, y \in B$.</p>

<div class="math-def">
  <p><strong>Definition 1.</strong> Let $B$ be a Boolean algebra.</p>
  <ol>
    <li>A map $\Box \colon B \to B$ is a <em>normal Box operator</em> if it preserves finite meets, i.e.,
      $$\Box 1 = 1 \qquad\text{and}\qquad \Box(x \wedge y) = \Box x \wedge \Box y \quad \text{for all } x, y \in B.$$</li>
    <li>A map $\Diamond \colon B \to B$ is a <em>normal Diamond operator</em> if it preserves finite joins, i.e.,
      $$\Diamond 0 = 0 \qquad\text{and}\qquad \Diamond(x \vee y) = \Diamond x \vee \Diamond y \quad \text{for all } x, y \in B.$$</li>
  </ol>
  <p>We write $\mathcal{O}_{\Box}(B)$ and $\mathcal{O}_{\Diamond}(B)$ for the sets of all normal Box and normal Diamond operators on $B$, respectively, and
  $$\mathcal{S}(B) := \langle \mathcal{O}_{\Box}(B) \cup \mathcal{O}_{\Diamond}(B) \rangle$$
  for the semigroup of unary maps $B \to B$ generated under composition by $\mathcal{O}_{\Box}(B) \cup \mathcal{O}_{\Diamond}(B)$. (Because $\id_B \in \mathcal{O}_{\Box}(B) \cap \mathcal{O}_{\Diamond}(B)$, $\mathcal{S}(B)$ is already a monoid.)</p>
</div>

<p>Every operator in $\mathcal{O}_{\Box}(B) \cup \mathcal{O}_{\Diamond}(B)$ is monotone: if $x \le y$, then $\Box x = \Box(x \wedge y) = \Box x \wedge \Box y \le \Box y$, and dually for $\Diamond$. Since monotonicity is preserved under composition, every map in $\mathcal{S}(B)$ is monotone.</p>

<p>Now let $B_4 = \{0, a, b, 1\}$ be the four-element Boolean algebra, where $a$ and $b = \neg a$ are the two atoms ($a \wedge b = 0$ and $a \vee b = 1$). Define $f \colon B_4 \to B_4$ by</p>
$$\begin{array}{c|cccc} x & 0 & a & b & 1 \\ \hline f(x) & 0 & b & b & 1 \end{array} \qquad (1)$$

<div class="math-thm">
  <p><strong>Theorem 1.</strong> The map $f \colon B_4 \to B_4$ defined in $(1)$ is monotone and fixes both $0$ and $1$, yet $f \notin \mathcal{S}(B_4)$. Moreover, $B_4$ is a Boolean algebra of minimal cardinality admitting a monotone unary map outside $\mathcal{S}(B)$.</p>
</div>

<h3>2. Direct Proof of Theorem 1</h3>
<p>Note first why $f$ itself is neither a normal Box operator nor a normal Diamond operator:
$$f(a \wedge b) = f(0) = 0 \neq b = b \wedge b = f(a) \wedge f(b),$$
and dually
$$f(a \vee b) = f(1) = 1 \neq b = b \vee b = f(a) \vee f(b).$$
To rule out arbitrary finite compositions without a brute-force search, we track which pairs of elements can be identified by the first non-bijective factor.</p>

<div class="math-proof">
  <p><span class="math-proof-head">Proof of Theorem 1.</span> The nontrivial comparable pairs in $B_4$ are $0 < a < 1$, $0 < b < 1$, and $0 < 1$. Because $0 \le b \le 1$, the map $f$ is monotone, and clearly $f(0) = 0$ and $f(1) = 1$.</p>
  <p>Observe that $\im(f) = \{0, b, 1\}$ has cardinality $3$. Since $|B_4| = 4$ and $|\im(f)| = 3$, there is a <em>unique</em> two-element subset of $B_4$ on which $f$ is constant, namely $\{a, b\}$.</p>
  <p>Suppose toward a contradiction that $f \in \mathcal{S}(B_4)$, and write
  $$f = g_n \circ g_{n-1} \circ \dots \circ g_1$$
  with $n \ge 1$ and each $g_i \in \mathcal{O}_{\Box}(B_4) \cup \mathcal{O}_{\Diamond}(B_4)$. Since $|\im(f)| = 3$, every factor must satisfy $|\im(g_i)| \ge 3$, and not all $g_i$ can be bijections on $B_4$. Let $k \in \{1, \dots, n\}$ be the least index such that $g_k$ is not bijective. Then $|\im(g_k)| = 3$, while the prefix
  $$\alpha := g_{k-1} \circ \dots \circ g_1$$
  (interpreted as $\id_{B_4}$ when $k = 1$) is a monotone bijection on $B_4$. Any monotone bijection $\alpha$ on $B_4$ fixes the bounds: from $0 \le \alpha^{-1}(0)$ we obtain $\alpha(0) \le 0$, so $\alpha(0) = 0$, and similarly $\alpha(1) = 1$. Hence $\alpha$ restricts to a permutation of $\{a, b\}$.</p>
  <p>We claim that $g_k(a) \neq g_k(b)$:</p>
  <ul>
    <li>If $g_k \in \mathcal{O}_{\Box}(B_4)$ and $g_k(a) = g_k(b) = c$, then
      $$g_k(0) = g_k(a \wedge b) = g_k(a) \wedge g_k(b) = c \wedge c = c,$$
      so $g_k$ maps $\{0, a, b\}$ to $c$. Thus $\im(g_k) \subseteq \{c, g_k(1)\}$ has cardinality at most $2$, contradicting $|\im(g_k)| = 3$.</li>
    <li>Dually, if $g_k \in \mathcal{O}_{\Diamond}(B_4)$ and $g_k(a) = g_k(b) = c$, then
      $$g_k(1) = g_k(a \vee b) = g_k(a) \vee g_k(b) = c \vee c = c,$$
      so $g_k$ maps $\{a, b, 1\}$ to $c$ and $\im(g_k) \subseteq \{g_k(0), c\}$ has cardinality at most $2$, again a contradiction.</li>
  </ul>
  <p>Because $|B_4| = 4$ and $|\im(g_k)| = 3$, the map $g_k$ identifies some pair of distinct elements $\{u, v\} \neq \{a, b\}$. Since $\alpha$ fixes $0$ and $1$ and permutes $\{a, b\}$, the preimage pair $\{u', v'\} := \{\alpha^{-1}(u), \alpha^{-1}(v)\}$ also consists of two distinct elements of $B_4$ with $\{u', v'\} \neq \{a, b\}$. Yet
  $$(g_k \circ \alpha)(u') = g_k(u) = g_k(v) = (g_k \circ \alpha)(v'),$$
  and post-composing with $g_n \circ \dots \circ g_{k+1}$ yields $f(u') = f(v')$, contradicting that $\{a, b\}$ is the unique pair of distinct elements identified by $f$. Therefore $f \notin \mathcal{S}(B_4)$.</p>
  <p>Finally, we verify minimality of $|B_4| = 4$. On a one-element Boolean algebra ($0 = 1$), the unique unary map is $\id$, which lies in $\mathcal{S}$. On the two-element Boolean algebra $B_2 = \{0, 1\}$, there are only three monotone unary maps: the identity map (in $\mathcal{O}_{\Box} \cap \mathcal{O}_{\Diamond}$), the constant-$0$ map (in $\mathcal{O}_{\Diamond}$), and the constant-$1$ map (in $\mathcal{O}_{\Box}$). Any Boolean algebra $B$ with $|B| > 2$ contains an element $x \notin \{0, 1\}$; then $0, x, \neg x, 1$ are pairwise distinct (if $x = \neg x$, then $x = x \wedge \neg x = 0$, impossible), so $|B| \ge 4$. <span class="math-qed">$\square$</span></p>
</div>

<h3>3. Complete Classification of $\mathcal{S}(B_4)$</h3>
<p>Using the coordinate representation $B_4 \cong \{0, 1\}^2$, we can determine the entire semigroup $\mathcal{S}(B_4)$ without enumerating a $28 \times 28$ composition table, and recover a sharp structural characterization of endpoint-preserving maps in $\mathcal{S}(B_4)$.</p>
<p>Identify $B_4$ with $\{0, 1\}^2$ via
$$0 \leftrightarrow (0, 0), \qquad a \leftrightarrow (1, 0), \qquad b \leftrightarrow (0, 1), \qquad 1 \leftrightarrow (1, 1).$$
A map $h \colon \{0, 1\}^2 \to \{0, 1\}^2$, written $h(x, y) = (p(x, y), q(x, y))$, is monotone (respectively, in $\mathcal{O}_{\Box}$ or $\mathcal{O}_{\Diamond}$) if and only if both coordinate functions $p, q \colon \{0, 1\}^2 \to \{0, 1\}$ have the corresponding property.</p>
<p>There are exactly six monotone Boolean functions $\{0, 1\}^2 \to \{0, 1\}$:
$$\mathcal{M}_1 = \{0,\, 1,\, x,\, y,\, x \wedge y,\, x \vee y\}.$$
(Indeed, if $p(0, 0) = 1$ then monotonicity forces $p \equiv 1$; if $p(1, 1) = 0$ then $p \equiv 0$; otherwise $p(0, 0) = 0$ and $p(1, 1) = 1$, and all four assignments on $\{(1, 0), (0, 1)\}$ are monotone.) Consequently, there are $6^2 = 36$ monotone unary maps on $B_4$.</p>
<ul>
  <li>Among $p \in \mathcal{M}_1$, the condition $p(1, 1) = 1$ excludes $0$, and meet-preservation excludes $x \vee y$ since $(1, 0) \wedge (0, 1) = (0, 0)$. The remaining four functions $\{1, x, y, x \wedge y\}$ preserve $1$ and $\wedge$, giving $|\mathcal{O}_{\Box}(B_4)| = 4^2 = 16$.</li>
  <li>Dually, $\mathcal{O}_{\Diamond}(B_4)$ consists of all $(p, q)$ with $p, q \in \{0, x, y, x \vee y\}$, giving $|\mathcal{O}_{\Diamond}(B_4)| = 4^2 = 16$.</li>
  <li>Their intersection consists of the $2^2 = 4$ maps with $p, q \in \{x, y\}$, so
    $$|\mathcal{O}_{\Box}(B_4) \cup \mathcal{O}_{\Diamond}(B_4)| = 16 + 16 - 4 = 28.$$</li>
</ul>

<div class="math-thm">
  <p><strong>Proposition 2.</strong> The semigroup $\mathcal{S}(B_4)$ has cardinality $34$. Explicitly, $\mathcal{S}(B_4)$ consists of the $28$ single operators in $\mathcal{O}_{\Box}(B_4) \cup \mathcal{O}_{\Diamond}(B_4)$ together with the six additional maps
  $$(1, 0),\quad (0, 1),\quad (0, x \wedge y),\quad (x \wedge y, 0),\quad (1, x \vee y),\quad (x \vee y, 1). \qquad (2)$$
  The only monotone unary maps on $B_4$ not belonging to $\mathcal{S}(B_4)$ are
  $$f(x, y) = (x \wedge y,\, x \vee y) \qquad\text{and}\qquad \widetilde{f}(x, y) = (x \vee y,\, x \wedge y).$$</p>
</div>

<div class="math-proof">
  <p><span class="math-proof-head">Proof.</span> Set $A := \{0, x \vee y\}$ and $C := \{1, x \wedge y\}$. A monotone map $(p, q) \in \mathcal{M}_1^2$ fails to lie in $\mathcal{O}_{\Box}(B_4) \cup \mathcal{O}_{\Diamond}(B_4)$ if and only if $(p, q) \notin \{1, x, y, x \wedge y\}^2$ and $(p, q) \notin \{0, x, y, x \vee y\}^2$, which happens precisely when one coordinate lies in $A$ and the other lies in $C$:
  $$\mathcal{M}_1^2 \setminus \bigl(\mathcal{O}_{\Box}(B_4) \cup \mathcal{O}_{\Diamond}(B_4)\bigr) = (A \times C) \cup (C \times A).$$
  Since $A \cap C = \emptyset$ and $|A| = |C| = 2$, this complement consists of $2 \cdot 2 + 2 \cdot 2 = 8$ maps: the six maps in $(2)$ together with $f = (x \wedge y, x \vee y)$ and $\widetilde{f} = (x \vee y, x \wedge y)$.</p>
  <p>Each of the six maps in $(2)$ is a two-step composition of a normal Box operator and a normal Diamond operator:
  $$\begin{aligned}
    (1, 0) &= \bigl((u, v) \mapsto (u, 0)\bigr) \circ \bigl((x, y) \mapsto (1, y)\bigr) \in \mathcal{O}_{\Diamond} \circ \mathcal{O}_{\Box}, \\
    (0, x \wedge y) &= \bigl((u, v) \mapsto (0, v)\bigr) \circ \bigl((x, y) \mapsto (x, x \wedge y)\bigr) \in \mathcal{O}_{\Diamond} \circ \mathcal{O}_{\Box}, \\
    (1, x \vee y) &= \bigl((u, v) \mapsto (1, v)\bigr) \circ \bigl((x, y) \mapsto (x, x \vee y)\bigr) \in \mathcal{O}_{\Box} \circ \mathcal{O}_{\Diamond},
  \end{aligned}$$
  and post-composing with the coordinate-swap automorphism $\sigma(u, v) = (v, u) \in \mathcal{O}_{\Box} \cap \mathcal{O}_{\Diamond}$ yields $(0, 1)$, $(x \wedge y, 0)$, and $(x \vee y, 1)$ as well.</p>
  <p>By contrast, $f \notin \mathcal{S}(B_4)$ by Theorem 1, and $\widetilde{f} = \sigma \circ f \notin \mathcal{S}(B_4)$ because otherwise $f = \sigma \circ \widetilde{f}$ would lie in $\mathcal{S}(B_4)$. Since every element of $\mathcal{S}(B_4)$ is monotone, the claim follows. <span class="math-qed">$\square$</span></p>
</div>

<p>Because none of the six maps in $(2)$ fixes both $(0, 0)$ and $(1, 1)$, Proposition 2 immediately implies the endpoint-preserving lemma for $B_4$:</p>

<div class="math-thm">
  <p><strong>Corollary 3.</strong> If $h \in \mathcal{S}(B_4)$ satisfies $h(0) = 0$ and $h(1) = 1$, then $h \in \mathcal{O}_{\Box}(B_4) \cup \mathcal{O}_{\Diamond}(B_4)$.</p>
</div>

<h3>4. Larger Boolean Algebras</h3>
<p>Corollary 3 is specific to Boolean algebras of cardinality at most $4$ and does not generalize to larger Boolean algebras: once $|B| \ge 8$, an endpoint-preserving composition of a normal Box operator and a normal Diamond operator need not be a single normal operator.</p>

<div class="math-thm">
  <p><strong>Proposition 4.</strong> On the eight-element Boolean algebra $B_8 = \{0, 1\}^3$, there exists $h \in \mathcal{S}(B_8)$ fixing both $0 = (0, 0, 0)$ and $1 = (1, 1, 1)$ such that $h \notin \mathcal{O}_{\Box}(B_8) \cup \mathcal{O}_{\Diamond}(B_8)$.</p>
</div>

<div class="math-proof">
  <p><span class="math-proof-head">Proof.</span> Define $\Diamond \in \mathcal{O}_{\Diamond}(B_8)$ and $\Box \in \mathcal{O}_{\Box}(B_8)$ by
  $$\Diamond(x, y, z) = (x,\, y,\, y \vee z), \qquad \Box(u, v, w) = (u \wedge v,\, v,\, w).$$
  Their composition $h := \Box \circ \Diamond \in \mathcal{S}(B_8)$ is given by
  $$h(x, y, z) = (x \wedge y,\, y,\, y \vee z),$$
  which clearly satisfies $h(0, 0, 0) = (0, 0, 0)$ and $h(1, 1, 1) = (1, 1, 1)$. However:</p>
  <ul>
    <li>$h \notin \mathcal{O}_{\Box}(B_8)$, because for $u = (0, 1, 0)$ and $v = (0, 0, 1)$ we have $h(u \wedge v) = h(0, 0, 0) = (0, 0, 0)$, whereas $h(u) \wedge h(v) = (0, 1, 1) \wedge (0, 0, 1) = (0, 0, 1)$;</li>
    <li>$h \notin \mathcal{O}_{\Diamond}(B_8)$, because for $u = (1, 0, 0)$ and $v = (0, 1, 0)$ we have $h(u \vee v) = h(1, 1, 0) = (1, 1, 1)$, whereas $h(u) \vee h(v) = (0, 0, 0) \vee (0, 1, 1) = (0, 1, 1)$. <span class="math-qed">$\square$</span></li>
  </ul>
</div>`
      },

      // ---- TEMPLATE FOR FUTURE NOTES (keep `enabled: false` until ready) ----
      {
        id: "template-future-note",
        enabled: false,
        date: "Jan 2027",
        status: "sketch", // "sketch" | "verified" | "observation"
        tool: "LLM Exploration",
        title: "Template: Next observation or proof sketch",
        topics: ["Modal Logic"],
        summary: String.raw`Short summary (supports LaTeX math like $\Box \varphi$).`,
        details: String.raw`<p>Full text and equations here.</p>`,
        pdf: "",
        tex: "",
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
