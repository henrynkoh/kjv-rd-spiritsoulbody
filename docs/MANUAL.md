# User Manual — KJV × 흠정역 (Spirit, Soul, Body)

Complete guide to installing, using, and customizing the app.

---

## 1. What This App Does

- Shows **KJV-only** Bible verses aligned to the Milk Series lecture on **spirit, soul, and body** (영, 혼, 몸).
- Organizes verses into **categories** (first principles, blood, fall, salvation, resurrection, etc.).
- Displays each verse in a **table**: Reference | KJV | 흠정역 (한글). The Korean column is for you to fill from **흠정역 한글성경전서**.

---

## 2. Requirements

- **Node.js** 18 or newer
- **npm** (or yarn / pnpm)

Check versions:

```bash
node -v   # e.g. v20.x
npm -v    # e.g. 10.x
```

---

## 3. Installation

### Option A: From the project folder

```bash
cd /path/to/kjv-rd-spiritsoulbody
npm install
```

### Option B: From a clone

```bash
git clone <repo-url> kjv-rd-spiritsoulbody
cd kjv-rd-spiritsoulbody
npm install
```

---

## 4. Running the App

### Development (with hot reload)

```bash
npm run dev
```

- App: **http://localhost:3000**
- Edits to code/verses refresh automatically.

### Production build

```bash
npm run build
npm start
```

- Serves the built app (default port 3000 unless you set `PORT`).

### Lint (optional)

```bash
npm run lint
```

---

## 5. Using the Interface

- **Home page:** Lists all categories. Each category has a table.
- **Table columns:**
  - **Reference** — e.g. Genesis 2:7, Romans 5:9
  - **KJV** — King James Version text (source: KJV only)
  - **흠정역 (한글)** — Korean; shows “—” until you add text in `lib/verses.ts`

Scroll to browse categories and verses. No login or settings required.

---

## 6. Adding 흠정역 Korean Text

1. Open **`lib/verses.ts`** in an editor.
2. Find the verse (by reference or category).
3. Set the **`kr`** property to the exact text from **흠정역 한글성경전서** (no other translation).

Example:

```ts
{
  ref: "Genesis 2:7",
  kjv: "And the LORD God formed man of the dust of the ground...",
  kr: "여호와 하나님께서 땅의 흙으로 사람을 지으시고...",  // from 흠정역
},
```

4. Save the file. In dev mode the page will reload and show the new Korean text.

---

## 7. Adding or Editing Verses

- **Edit existing:** In `lib/verses.ts`, change `ref`, `kjv`, or `kr` inside the right category’s `verses` array.
- **Add a verse:** Add a new object `{ ref: "...", kjv: "...", kr: "..." }` to the appropriate category’s `verses` array.
- **Add a category:** Add a new object to the `categories` array with `id`, `title`, and `verses` (see existing entries for format).

Keep **KJV** as the only source for English text; use **흠정역** only for the `kr` field.

---

## 8. Deploying (e.g. Vercel)

1. Push the project to GitHub (or another Git host).
2. In [Vercel](https://vercel.com), import the repo.
3. Use default settings (framework: Next.js).
4. Deploy. Your site URL will be shown after build.

For other hosts: run `npm run build` and serve the output of `.next` with a Node server (`npm start`), or use the host’s Next.js guide.

---

## 9. Project Structure (what matters for use)

| Path | Purpose |
|------|--------|
| `app/page.tsx` | Main page and table layout |
| `app/layout.tsx` | HTML shell and global styles |
| `app/globals.css` | Styles |
| `lib/verses.ts` | **All verse data** (categories, ref, kjv, kr) |

---

## 10. Troubleshooting

- **Port in use:** Set another port: `PORT=3001 npm run dev`
- **Blank Korean column:** Fill `kr` in `lib/verses.ts` from 흠정역.
- **Build errors:** Run `npm install` again and `npm run build`; check Node 18+.

For more step-by-step guidance, see [TUTORIAL.md](TUTORIAL.md).
