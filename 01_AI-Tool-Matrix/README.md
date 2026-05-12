# AI Tool Matrix — Editing Guide


---

## 🌐 Viewing the Matrix

Download folder, then just open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
No server needed — it runs entirely as a local file.

---


## 📁 Folder Structure

```
ai-matrix/
├── index.html              ← Open this in a browser to view the matrix
├── README.md               ← This file
│
├── data/
│   ├── tools.js            ← ✏️ EDIT THIS to update tool info
│   └── glossary.js         ← ✏️ EDIT THIS to add/change definitions
│
├── styles/
│   └── main.css            ← Colors, fonts, layout
│
├── scripts/
│   └── app.js              ← Rendering + filter + sort logic
│
└── screenshots/            ← Drop your tool screenshots here
    └── (place .png files here named to match tool IDs)
```

---

## ✏️ How to Edit Tools

Open `data/tools.js` — each tool is a plain JS object. Edit any field:

```js
{
  id: "wallacei",               // unique slug, used for screenshot filename
  name: "Wallacei",             // display name
  url: "https://...",           // tool website
  screenshot: null,             // set to "wallacei.png" once you add screenshot
  group: "optimization",        // analysis | carbon | optimization | generative
  aiTech: "ML — Evolutionary Algorithm (NSGA-II)",
  aiBehavior: "multi",          // predictive | generative | reasoning | multi
  aiBehaviorLabel: "Generative + Predictive",
  archPhase: "Schematic Design → Design Development",
  lifecycle: "Design (Stage 4)",
  expertise: "advanced",        // beginner | intermediate | advanced
  expertiseLabel: "Advanced",
  costTier: "free",             // free | freemium | paid
  costLabel: "Free",
  integration: "Grasshopper (Rhino)",
  privacy: {
    status: "ok",               // ok | warn | check
    text: "Fully local — no data leaves your machine",
    policyUrl: null             // or "https://..."
  },
  useCase: {
    body: "Short example scenario...",
    notesPlaceholder: "Add your own notes..."
  },
  source: { name: "Source Name", url: "https://..." }
}
```

---

## 📸 Adding Screenshots

1. Take a screenshot of the tool interface
2. Save it as a `.png` named after the tool's `id` (e.g. `wallacei.png`)
3. Drop it in the `screenshots/` folder
4. In `data/tools.js`, change `screenshot: null` → `screenshot: "wallacei.png"`

### Screenshot filename reference:
| Tool | Filename |
|---|---|
| Autodesk Forma | `autodesk-forma.png` |
| infrared.city | `infrared-city.png` |
| Cove.tool | `cove-tool.png` |
| Enscape Impact | `enscape-impact.png` |
| OneClick LCA | `oneclick-lca.png` |
| Madaster | `madaster.png` |
| QEA Tech | `qea-tech.png` |
| Wallacei | `wallacei.png` |
| Opossum | `opossum.png` |
| LunchboxML | `lunchboxml.png` |
| Finch | `finch.png` |
| Hypar | `hypar.png` |
| Autodesk Generative Design | `autodesk-gen-design.png` |

---

## ➕ Adding a New Tool

Copy any existing tool object in `data/tools.js`, paste it at the end of the array (before the closing `]`), and fill in the fields. The matrix re-renders automatically.

---

## 🎨 Changing Colors / Fonts

Edit the CSS variables at the top of `styles/main.css`:

```css
:root {
  --green:    #1a7a3c;   /* main accent color */
  --green-lt: #e6f4ec;   /* light green background */
  --blue:     #0070a8;   /* links + generative AI color */
  --bg:       #f4f6f4;   /* page background */
  --surface:  #ffffff;   /* cards + table background */
  ...
}
```

---

## 📖 Adding Glossary Terms

Open `data/glossary.js` and add a new entry:

```js
"your-term-key": {
  icon: "🔬",
  term: "Full Term Name",
  category: "Category",
  def: "Your definition here.",
  source: "Source Name",
  sourceUrl: "https://source-url.com"
}
```

Then add a pattern to `JARGON_PATTERNS` at the bottom of the same file:
```js
[/\bYour Term\b/gi, "your-term-key"],
```

---

*Assignment #1 — AI Tool Matrix*
