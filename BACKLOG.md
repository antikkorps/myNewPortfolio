# BACKLOG

Sujets identifiés à traiter dans des sessions ultérieures, par ordre de
priorité.

---

## ✅ Faits (mergés sur `main`)

### Stack & sécurité

- Migration **Remix v2 → React Router v7** (`@react-router/{dev,node,serve,fs-routes}`)
- `npm audit` ramené de 15 vulns (6 moderate / 9 high) à **0** côté projet
- Headers de sécurité Netlify-style (`public/_headers`) : HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, cache long pour assets/og/favicon
- **Déploiement Vercel SSR** via `@vercel/react-router` preset (conditionné à `VERCEL=1` pour ne pas casser `react-router-serve` local). `vercel.json` force `framework: "react-router"`.
- **Fix CodeQL** : sanitization stricte des URLs YouTube via allowlist exact (plus d'`endsWith("youtube.com")`), helper extrait dans `app/lib/youtube.ts` avec 20 tests dédiés couvrant les look-alikes (`evilyoutube.com`, `youtu.be.evil.com`), schemes `javascript:`/`data:`, IDs invalides, traversal.

### Blog

- Articles MDX avec **Shiki dual-theme** (`github-light` / `github-dark`)
- Pagination, recherche server-side avec **highlight** des matches via `<mark>`
- RSS feed `/blog/rss.xml` + autodiscovery `<link rel=alternate>`
- Heading anchors (rehype-slug + rehype-autolink-headings)
- Table of contents fixed (xl+) avec IntersectionObserver, ancres en simple-clic (handler manuel + `preventScrollReset` pour ne pas concurrencer `<ScrollRestoration>` de RR7)
- Tags clickables → `/blog/tags/$tag`
- Prev/next article au pied de chaque article
- Frontmatter `draft: true` : filtré en prod, **visible en dev** (`NODE_ENV=development`) avec badge "Brouillon" sur l'index et l'article
- **Lazy frontmatter** : split `posts-meta.server.ts` (server-only, frontmatter via `import.meta.glob({ import: 'frontmatter' })`) vs `posts.ts` (component glob). `/blog` index passe de 73 KB à ~5 KB côté client.
- **Lazy MDX** : `posts.ts` utilise désormais un glob non-eager + `React.lazy` + `<Suspense>`. Chaque article devient son propre chunk Vite, `/blog/$slug` chute de **~110 KB → 35 KB**. La TOC utilise un MutationObserver pour récupérer les headings après que le chunk lazy soit hydraté côté client (le SSR streame déjà l'article complet, donc OK pour les bots et le first paint plein écran).

### SEO

- `<html lang="fr">`, méta site-wide (`author`, `robots:max-image-preview`, `theme-color`, `og:site_name`, `og:locale`, JSON-LD Person + WebSite) statiques dans `<Layout>` (RR7 override les méta parent par défaut)
- **Open Graph pré-générés au build** : `scripts/build-og.ts` (tsx) génère `public/og/<slug>.png` + `default.png` (1200×630 PNG via satori + resvg). `npm run build` chaîne `build:og && react-router build`. Plus de Vercel Function pour les OG → 0 cold start, servi depuis le CDN edge. La route runtime `app/routes/og[.]png.tsx` est supprimée.
- **JSON-LD complet** : Person + WebSite site-wide ; Blog + BreadcrumbList sur `/blog` ; **BlogPosting** enrichi (ImageObject avec dimensions, publisher, articleSection, wordCount, timeRequired, dateModified) + BreadcrumbList sur articles ; BreadcrumbList sur tag pages
- Sitemap.xml : ISO-8601 lastmod, priority/changefreq différenciés, namespace image avec `<image:image>` par article, tag pages incluses
- Favicon Dicebear PNG dynamique (`/favicon.png`, cache 30j)
- Preload font Lora dans `links()` (anti-FOUT)
- og:image:width/height/alt + twitter:image:alt sur articles
- 404 status canonique (`throw new Response(..., { status: 404 })`), ErrorBoundary custom avec navigation `<a href>` (force reload propre)
- `SITE_URL` → `https://dev2go.vercel.app` (production)

### Pages

- **Préfetch agressif sur la pagination** : `prefetch="render"` sur les liens prev/next de `/blog`, le chunk de la page voisine est chargé dès que l'index s'affiche.
- **`/` (home)** éditoriale : hero "Architecte cloud, solutions web et outillage dev", derniers articles loadés server-side, quick-links
- **`/a-propos`** : texte LogiBOP / DAW Rust / GoTK / security, liens externes
- **`/projets`** : sections "En ligne" (incl. LogiBOP & GoTK en tête) / "Archives", embed YouTube en `<dialog>` natif (toEmbedUrl validé)
- **`/tech-stacks`** : refonte sobre, catégorisée (Frontend/Backend/Langages/Données/Infra), Remix→RR, Nest→Fastify, ajout Go/Rust/Python/TypeScript
- **`/contact`** unifié : page éditoriale (palette + ton du blog), liens directs (email, LinkedIn, GitHub, téléphone) puis formulaire dans la même page. `/sendmail` redirige en 301 vers `/contact`. Helpers anti-abus extraits dans `app/lib/contact.server.ts` (validation, sanitization, honeypot, rate-limit IP). Plus d'image Unsplash externe, plus d'`AnimatedProfile`.
- **Mail via Resend + interface agnostique** : `app/lib/mailer.server.ts` expose un `sendMail()` provider-agnostique ; l'implémentation utilise le SDK Resend. Domaine d'envoi sur `fvienot.link` (DNS Cloudflare), token API Vercel-scoped. Plus de credentials Gmail SMTP en clair dans l'env. Pour swapper vers un autre provider plus tard, réécrire le corps de `sendMail()` — l'action `/contact` ne bouge pas.

### Tests & CI

- **Vitest** unit : `lib/{format,seo,site,posts-meta.server,youtube}` (~49 tests)
- **Vitest** components : `mdx/{Note,Warning,Aside}`, `BlogAvatar`, `TableOfContents` (9 tests)
- **Vitest** security scan : grep des secrets dans `build/client/assets/*.js` — `process.env.EMAIL_*`, dotenv, AWS/Google/GitHub key signatures (11 tests)
- **Playwright** e2e : routes 200/404, JSON-LD Person/WebSite/BlogPosting/BreadcrumbList, sitemap valide, recherche/pagination, 404 page (29 tests)
- **Lighthouse CI** sur chaque PR (`.github/workflows/lighthouse.yml` + `lighthouserc.json`) : 4 URLs, desktop preset, 3 runs avec median. Budgets : perf ≥ 0.9, a11y ≥ 0.95, SEO ≥ 0.95 (error), best-practices ≥ 0.9 (warn). Rapport HTML uploadé sur temporary-public-storage.

---

## 🚧 À faire — par priorité

- **Remplacer `Github` et `Linkedin` par des SVG maison** (`app/routes/contact.tsx`, `app/routes/projets.tsx`) pour débloquer lucide-react v1 : la v1 a sorti les icônes de marque du paquet principal. En attendant, le majeur est gelé dans `.github/dependabot.yml` et la PR #68 a été fermée.

---

## 🐞 Connu / à surveiller

- **ESLint 10 tourne avec deux plugins hors support déclaré** : `eslint-plugin-react` (7.37) et `eslint-plugin-jsx-a11y` (6.10) n'acceptent officiellement qu'ESLint ≤ 9. Les `overrides` de `package.json` lèvent ce blocage ; leurs règles recommandées passent par les fonctions de repli internes des plugins (`context.sourceCode` à la place des méthodes retirées), et `test/eslint-config.test.ts` échoue si un plugin cesse de signaler. La version de React est fixée en dur dans `eslint.config.js`, car la détection auto appelle `context.getFilename()`, supprimé en v10 ; le même test échoue si elle décroche de la version installée. Ne pas activer `react/jsx-filename-extension` : elle appelle aussi `getFilename()` et planterait. Retirer les `overrides` et revenir à `"detect"` quand les deux plugins publient le support d'ESLint 10.
- **3 vulns moderate** dans `@vercel/static-config` → `ajv` (transitives de `@vercel/react-router`). **Pas fixable** sans upstream. Acceptable car Vercel-side et build-time only.
- **`vercel.json`** force `framework: "react-router"`. Si Vercel renomme/retire ce slug, redeploy en échec — fallback : passer le Framework Preset à "Other" depuis le dashboard.
- Le hack `<a href>` dans `ErrorBoundary` (au lieu de `<Link>`) est un workaround pour un comportement RR7 buggué. À retester quand RR7 sort une release qui patche.

---

## 💡 À envisager plus tard

- **Articles connexes** sous chaque article (par tags partagés)
- **Analytics sobres** (Plausible self-hosted ou Umami)
- **PWA manifest** + service worker pour offline-first
- **Tests visuels** (Percy / Chromatic) sur les composants MDX et la home
- **i18n** si une version EN devient pertinente
- **Pre-render les pages statiques** (`/`, `/a-propos`, `/tech-stacks`, `/projets`) via `prerender` dans `react-router.config.ts` pour servir du HTML statique sans toucher à la function
