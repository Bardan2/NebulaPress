# Project Details: NebulaPress

Yo document ma hamile yo blog project ma k k kaam gareko xau, k features haru xan, ra technical kura haru kasari setup gariyeko xa vanne kura ekdam sajilo vasa ma explain gariyeko xa.

---

## 1. Project Overview
Yo euta modern **MDX-based Blog Application** ho jaslai **Next.js 15** use garera banayieko xa. Yesma user harule blog post haru padna, tag anusar filter garna, ra pagination use garna sakxan.

## 2. Key Features
- **Dynamic Routing**: Pratyek blog post ko euta unique slug huncha (e.g., `/blog/first-post`).
- **MDX support**: Markdown vasa ma React components haru use garna milne banayieko xa.
- **Paginated Listing**: Blog list page ma ekai choti dherai post nabhavera page wise (1, 2, 3...) divide gariyeko xa.
- **Tag System**: Post harulai categories/tags ko adhar ma filter garna sakincha.
- **Responsive & Beautiful Design**: Tailwind CSS v4 use garera modern, glassmorphic design banayieko xa jo mobile ra desktop dubai ma ramro dekhincha.
- **Smooth Animations**: Framer Motion use garera entry animations ra hover effects haru add gariyeko xa.

## 3. Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Content**: MDX (next-mdx-remote)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Data Parsing**: Gray-matter (Frontmatter parse garna)

## 4. MDX Kasari Use Gariyeko Xa?
MDX (Markdown + JSX) lai hamile `content/blog` folder ma rakheka xau.
- **Frontmatter**: File ko mathi `---` vitra metadata (title, date, tags, image) rakhincha.
- **Utility**: `src/lib/mdx.js` file vitra hamile logic lekheka xau jasle file system bata mdx file reading ra parsing garcha.
- **Rendering**: `src/app/blog/[slug]/page.jsx` ma `MDXRemote` component use garera tyo mdx content lai HTML ma convert garera display gariyeko xa.

## 5. Folder Structure
```text
/
├── content/blog/       # Sabai MDX blog posts haru yahan hunxan
├── docs/               # Yo documentation folder
├── src/
│   ├── app/            # Next.js App Router (Pages & Layouts)
│   ├── components/     # Reusable UI elements (PostCard, Tag, Navbar...)
│   ├── lib/            # MDX utilities and helper functions
│   └── styles/         # Global CSS and Tailwind configurations
```

## 6. Important Bug Fixes
Project banauda kehi important problems haru solve gariyeko thiyo:
- **Next.js 15 Params Fix**: Next.js 15 ma `params` ra `searchParams` haru asynchronous hunchan, jaslai use garna `await` garnu parne thiyo. Maile tyo fix gareko xu jasle 404 error huna didaina.
- **Client Component Directive**: Form-motion Server component ma sidhai use garna mildaina thiyo, tyosaile `PostCard.jsx` lai `'use client'` banayera tyo solve gariyeko xa.

---

## 7. How to Run?
1. **Dependencies install garnus**:
   ```bash
   npm install
   ```
2. **Dev server start garnus**:
   ```bash
   npm run dev
   ```
3. **Open browser**: [http://localhost:3000](http://localhost:3000)

Abh tapai ko project fully functional ra documented xa! Happy Coding!
