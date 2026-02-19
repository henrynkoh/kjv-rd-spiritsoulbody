# KJV × 흠정역 — Spirit, Soul, Body

A Next.js app that collects **KJV-only** Bible verses aligned to the Milk Series lecture on human constitution (spirit, soul, body — 영, 혼, 몸) and presents them in categorized tables with Korean from **흠정역 한글성경전서**.

## Features

- **KJV only**: All verse text is from the King James Version; no other Bible sources are used.
- **Tables by category**: Verses are grouped by theme (first principles, spirit/soul/body, blood, fall, salvation, resurrection, etc.).
- **Dual column**: Each row shows the verse reference, KJV text, and a column for 흠정역 한글성경전서 (Korean). The Korean column is left for you to fill from that translation.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Filling the Korean column

Edit `lib/verses.ts`: for each verse, set the `kr` property to the corresponding text from **흠정역 한글성경전서** only. Leave as `""` until you add it.

## Build

```bash
npm run build
npm start
```

## Documentation

| Document | Description |
|----------|-------------|
| [QUICKSTART.md](QUICKSTART.md) | Get running in under 2 minutes |
| [docs/MANUAL.md](docs/MANUAL.md) | Full user manual (install, use, deploy, troubleshoot) |
| [docs/TUTORIAL.md](docs/TUTORIAL.md) | Step-by-step tutorial (first run, adding 흠정역, new verses) |
| [docs/ads/](docs/ads/) | Ready-to-use copy for Facebook, Instagram, Threads, Blogger, Naver blog, Tistory, WordPress, newsletter, email |

## Categories (summary)

1. First principles & milk  
2. Human constitution: spirit, soul, body  
3. Creation: heavens and earth  
4. Image of God, Son, Firstborn  
5. God is Spirit; angels as spirits  
6. Blood, shedding of blood, life in blood  
7. Soul as person; inward man; spirit of man  
8. Word for soul; Spirit for spirit  
9. Darkness, Satan, Lucifer  
10. Eden, tree of life, tree of knowledge, fall  
11. Curse, sinful flesh, death  
12. Salvation: blood of Christ, redemption  
13. One died for all; head and body  
14. Resurrection: body change  
15. Law, murder, coveting  
16. Obedience & faith of Jesus  
17. Life and death: body vs soul  
18. Circumcision of Christ  
19. Clean beast, lamb without blemish  
20. Adoption, sons of God  
21. Flesh and blood (Hebrews)  
22. Witness: blood and water  
23. Noah: violence and peace  
24. Body dead because of sin; Spirit life  
