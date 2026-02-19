# Tutorial — KJV × 흠정역 (Spirit, Soul, Body)

Step-by-step guide from zero to a running app with your own 흠정역 text.

---

## Part 1: Run the app (5 minutes)

### Step 1.1 — Open the project

Open a terminal and go to the project folder:

```bash
cd /path/to/kjv-rd-spiritsoulbody
```

### Step 1.2 — Install dependencies

```bash
npm install
```

Wait until it finishes (no errors).

### Step 1.3 — Start the dev server

```bash
npm run dev
```

You should see something like:

```
▲ Next.js 14.x.x
- Local: http://localhost:3000
```

### Step 1.4 — Open in the browser

Open **http://localhost:3000**. You should see:

- A title like “KJV × 흠정역”
- Several section headings (categories)
- Tables with columns: Reference | KJV | 흠정역 (한글)
- Korean column showing “—” where not yet filled

---

## Part 2: Add 흠정역 text to one verse (5 minutes)

### Step 2.1 — Open the verse data file

In your editor, open:

**`lib/verses.ts`**

### Step 2.2 — Find a verse

Search for a reference, e.g. `Genesis 2:7`. You’ll see something like:

```ts
{
  ref: "Genesis 2:7",
  kjv: "And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.",
  kr: "",
},
```

### Step 2.3 — Get the 흠정역 text

Open **흠정역 한글성경전서** (print or digital) and find the same verse. Copy the Korean text exactly.

### Step 2.4 — Paste into `kr`

Change the verse to:

```ts
{
  ref: "Genesis 2:7",
  kjv: "And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.",
  kr: "여호와 하나님께서 땅의 흙으로 사람을 지으시고 그 코에 생명의 호흡을 불어넣으시니 사람이 살아 있는 혼이 되었느니라.",
},
```

(Use the real 흠정역 text if different.)

### Step 2.5 — Save and check

Save `lib/verses.ts`. If `npm run dev` is still running, the page will reload. On the app you should see the Korean text in the 흠정역 column for Genesis 2:7.

---

## Part 3: Add a new verse to an existing category (5 minutes)

### Step 3.1 — Choose category and verse

Decide the category (e.g. “Human constitution: spirit, soul, body”) and the verse (KJV + 흠정역).

### Step 3.2 — Locate the category in `lib/verses.ts`

Find the category in the `categories` array, e.g.:

```ts
{
  id: "spirit-soul-body",
  title: "Human constitution: spirit, soul, body (영, 혼, 몸)",
  verses: [
    // ... existing verses
  ],
},
```

### Step 3.3 — Add a new entry

Add a new object to the `verses` array:

```ts
{
  ref: "1 Corinthians 15:45",
  kjv: "And so it is written, The first man Adam was made a living soul; the last Adam was made a quickening spirit.",
  kr: "(흠정역 해당 구절을 여기에 넣으세요)",
},
```

Save the file and check the app.

---

## Part 4: Build for production (2 minutes)

### Step 4.1 — Build

```bash
npm run build
```

Wait until the build completes successfully.

### Step 4.2 — Run production server

```bash
npm start
```

Open **http://localhost:3000** again. You’re now running the optimized build.

---

## Part 5: Optional — Add a new category

### Step 5.1 — Copy an existing category

In `lib/verses.ts`, copy one full category object (including `id`, `title`, `verses`).

### Step 5.2 — Paste and edit

Paste it inside the `categories` array and change:

- `id` — short English key (e.g. `"my-topic"`)
- `title` — display title (e.g. `"My Topic (한글 제목)"`)
- `verses` — array of `{ ref, kjv, kr }` for that topic

### Step 5.3 — Save

Save the file. The new category will appear on the main page.

---

## Summary checklist

- [ ] Run `npm install` and `npm run dev`
- [ ] Open http://localhost:3000 and see categories and tables
- [ ] Edit `lib/verses.ts` and add 흠정역 text to at least one verse
- [ ] Optionally add a new verse or a new category
- [ ] Run `npm run build` and `npm start` for production

For a one-page summary, see [QUICKSTART.md](../QUICKSTART.md). For full options and deployment, see [MANUAL.md](MANUAL.md).
