# Portfolio Codebase Audit Context

Factual reference extracted directly from `d:\portfolio_v2\portfolio` (excluding `node_modules`, `dist`, `build`, `.git`, and lockfiles).

---

## 1. Stack & Layout Shell

- **Framework & Entry**:
  - React `18.2.0` (`StrictMode`) mounted in `src/main.jsx` (`createRoot(document.getElementById('root'))`).
  - `history.scrollRestoration = 'manual'` set in `src/main.jsx`.
  - Bundler: Vite `7.1.7` (`@vitejs/plugin-react` `5.0.4`).
  - `vite.config.js`: splits `three` / `@react-three` into `three-vendor` chunk (excluded from `modulePreload`), `@emailjs` into `emailjs`, and remaining `node_modules` into `vendor`; `chunkSizeWarningLimit: 1500`.
- **Styling & UI Libraries**:
  - Tailwind CSS `3.4.18` with PostCSS `8.5.6` and Autoprefixer `10.4.21`.
  - `tailwind.config.js`: scans `./index.html` and `./src/**/*.{js,ts,jsx,tsx}`; `theme.extend` is empty (`{}`), `plugins` is empty (`[]`), so default Tailwind breakpoints apply:
    - `sm`: `640px`
    - `md`: `768px`
    - `lg`: `1024px`
    - `xl`: `1280px`
    - `2xl`: `1536px`
  - Icons: `react-icons` `5.5.0` (`fi`, `fa6`, `si`, `tb`, `md`).
  - Forms / Email: `@emailjs/browser` `4.4.1` (dynamically imported inside `ContactModal3D.jsx` on form submit).
- **3D & Animation Libraries**:
  - `three` `0.185.1`, `@react-three/fiber` `8.18.0`, `@react-three/drei` `9.122.0`.
  - `gsap` `3.15.0` (used in `InitialLoader3D.jsx` and `CosmicClickAnimation.jsx`).
  - `@splinetool/react-spline` `4.1.0` is listed in `package.json` dependencies, but has no imports in `src/`.
- **Router / Navigation Structure**:
  - Single-page application with no router package (`react-router-dom` is not installed).
  - Section navigation uses hash URLs (`#home`, `#about`, `#project`, `#certificates`, `#contact`) coordinated by:
    - `SectionMountProvider` (`src/context/SectionMountProvider.jsx`): tracks mounted section IDs in a `Set` (initially `["home"]`), mounts hash target on load, and prefetches `"about"`, `"project"`, `"certificates"`, `"contact"` via `requestIdleCallback` (or `setTimeout(..., 1200)` fallback).
    - `useNavScroll` (`src/hooks/useNavScroll.js`): prevents default link jump, mounts/prefetches target section, calls `window.history.pushState(null, "", "#${sectionId}")`, and triggers `scrollToSection(sectionId)`.
    - `scrollToSection` (`src/utils/scrollToSection.js`): polls `requestAnimationFrame` (up to 40 frames) for `document.getElementById(sectionId)`, then calls `window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })` with `HEADER_OFFSET = 88`.
    - `HashScrollHandler` (`src/components/HashScrollHandler.jsx`): handles initial `window.location.hash` and `hashchange` events.
- **Global Stylesheets & Theme Tokens (`src/index.css`)**:
  - Base font on `body`: `Arial, Helvetica, sans-serif`; `overflow-x: hidden`; `background-color: var(--space-void)`; `color: var(--star-white)`.
  - Monospace UI labels/copy use Tailwind `font-mono` or `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`; `InitialLoader3D.jsx` uses `'Courier New', Courier, monospace` in inline styles.
  - CSS Custom Properties (`:root`):
    - `--space-void: #02030a`
    - `--deep-space: #050816`
    - `--cosmic-navy: #0b1026`
    - `--nebula-blue: #1e3a8a`
    - `--star-white: #f8fafc`
    - `--ice-blue: #7dd3fc`
    - `--cosmic-cyan: #22d3ee`
    - `--nebula-violet: #8b5cf6`
    - `--border-subtle: rgba(34, 211, 238, 0.18)`
    - `--border-active: rgba(34, 211, 238, 0.45)`
    - `--glass-surface: rgba(5, 8, 22, 0.55)`
    - `--glass-surface-strong: rgba(5, 8, 22, 0.85)`
    - `--glow-cyan: 0 0 24px rgba(34, 211, 238, 0.25)`
    - `--glow-blue: 0 0 24px rgba(59, 130, 246, 0.25)`
  - Utility classes in `src/index.css`: `.hud-panel`, `.hud-tag`, `.hud-beacon`, `.hero-fade-up`, `.header-animate-in`, `.contact-overlay`, `.contact-panel`, `.scroll-top-btn`, `.mobile-nav-panel`, `.hero-spline-container`, `.hero-spline-canvas`, `.hero-3d-fallback`.
- **Top-Level Page Flow (Top to Bottom in `src/App.jsx`)**:
  1. `<SectionMountProvider>` (context wrapper)
  2. `<CosmicClickAnimation />` (fixed fullscreen click-effect layer, `z-[9999]`, `pointer-events-none`)
  3. `<InitialLoader3D />` (fixed fullscreen 3D loader overlay, `zIndex: 9999`, unmounts after completion)
  4. `<HashScrollHandler />` (headless hash listener)
  5. `<GlobalBackground3D />` (fixed fullscreen WebGL canvas + radial blur overlays, `z-0`, `pointer-events-none`)
  6. `<Header />` (fixed top bar, `z-50`; also renders `<ContactModal3D />` via `createPortal` to `document.body`)
  7. `<main className="relative z-10">`:
     - `<Suspense fallback={<HeroFallback />}><HeroSection /></Suspense>` (`#home`)
     - `<LazySection sectionId="about" minHeight="80vh"><AboutSection /></LazySection>` (`#about`)
     - `<LazySection sectionId="project" minHeight="100vh"><ProjectSection /></LazySection>` (`#project`)
     - `<LazySection sectionId="certificates" minHeight="70vh"><CertificatesSection /></LazySection>` (`#certificates`)
     - `<LazySection sectionId="contact" minHeight="60vh"><ContactSection /></LazySection>` (`#contact`)
  8. `<ScrollToTop />` (fixed `bottom-8 right-8`, `z-50`, rendered when `window.scrollY > 300`)
  - *Note*: There is no `<footer>` element in `App.jsx` or any section component.

---

## 2. Directory & Component Tree

```text
index.html                              # HTML shell; title "Mihir | Full Stack Developer", favicon /src/assets/LOGO.png
public/
  MIHIR.pdf                             # Downloadable CV linked in AboutSection.jsx
  MIHIR_Resume.pdf                      # Unused resume PDF in public/
  vite.svg                              # Default Vite icon
src/
  main.jsx                              # ReactDOM root mount & manual scrollRestoration
  App.jsx                               # Top-level layout shell & lazy-loaded section sequence
  index.css                             # Tailwind directives, CSS variables, HUD classes, keyframes
  context/
    sectionMountContext.js              # React Context for section mounting state
    SectionMountProvider.jsx            # Tracks mounted sections, idle-prefetches section chunks
  hooks/
    useInView.js                        # IntersectionObserver hook (fires once on intersection)
    useNavScroll.js                     # Smooth section navigation & hover/focus prefetch hook
    useSectionMount.js                  # Consumer hook for SectionMountContext
  utils/
    scrollToSection.js                  # Polls DOM for sectionId and scrolls with 88px header offset
    sectionPrefetch.js                  # Dynamic import map for lazy section chunk preloading
  components/
    CosmicClickAnimation.jsx            # Global GSAP pointerdown shockwave & spark burst overlay
    InitialLoader3D.jsx                 # 1165-line fullscreen 3D plasma/starfield boot loader (GSAP + R3F)
    GlobalBackground3D.jsx              # Fixed fullscreen 3D starfield, ScrollSceneRig (NeuralSphere), & Particles
    HashScrollHandler.jsx               # Syncs URL hash on initial load & hashchange
    LazySection.jsx                     # Mounts section children on IntersectionObserver or nav request
    Reveal.jsx                          # Scroll-triggered fade/translate entrance wrapper
    ContactModal3D.jsx                  # Portal modal with R3F wireframe sphere & EmailJS contact form
    ThreeScene.jsx                      # Interactive 3D cube scene (present in repo, not imported in App/sections)
    Hero/
      NeuralSphere.jsx                  # Fibonacci sphere mesh + instanced nodes + clickable tech labels
      Particles.jsx                     # Instanced ambient star dust with cursor repulsion
  features/
    navigation/
      Header.jsx                        # Fixed navbar, desktop links, social icons, mobile drawer, ContactModal3D trigger
      ScrollToTop.jsx                   # Floating scroll-to-top button (>300px scroll)
    home/
      HeroSection.jsx                   # #home section: HUD card, typing title, mission copy, 2 CTA buttons
      AboutSection.jsx                  # #about section: 2-col layout (bio/CV/experience + portrait/social links)
    project/
      ProjectSection.jsx                # #project section: 4 project cards, 3 competency subsystems, 20-item tech matrix
    certificates/
      CertificatesSection.jsx           # #certificates section: 5 academic certificates + 3 extracurricular cards
    contact/
      ContactSection.jsx                # #contact section: 5-row contact info console card
  assets/
    LOGO.png, nexus.png, btech.png, cdac.png, Foundational CSharp with Microsoft.png, Mastering Java + SpringBoot.png, MIHIR_Revised.pdf, react.svg
    optimized/*.webp                    # Sharp-optimized WebP images imported by sections & InitialLoader3D
```

---

## 3. Section-by-Section Content & Placement Map

### 0. Initial Overlay: `InitialLoader3D` (Unmounts after boot sequence)
- **Placement**: `position: fixed; inset: 0; zIndex: 9999`.
- **Layout**: Fullscreen flex column (`justify-between`) over a fullscreen R3F `<Canvas>` (`DeepSpaceScene` with plasma core, starfield, orbiting satellite, debris field) and two radial-gradient nebula blurs.
- **Visible Text**:
  - Title (`h1`): `"MIHIR SINGH NETAM"`
  - Dynamic Subtitle (`p`, updates by progress):
    - `< 20%`: `"INITIALIZING NAVIGATION SYSTEMS..."`
    - `< 42%`: `"ESTABLISHING NEURAL CONNECTION..."`
    - `< 65%`: `"CALIBRATING SPATIAL COORDINATES..."`
    - `< 88%`: `"SYNCHRONIZING STAR MAP..."`
    - `< 99%`: `"DEVELOPER UNIVERSE DETECTED..."`
    - `>= 99%`: `"ENTERING MIHIR'S UNIVERSE"`
  - Progress readout: `"{progress}%"` (`0%` to `100%` over `3.0s`).
  - Bottom-right accent: `"✦"`.
- **Interactive**: `onMouseMove` drives parallax `mousePosRef`; `onMouseEnter`/`onMouseLeave` toggles `isHovered`.

### 1. Header / Navigation (`Header.jsx`)
- **Placement**: `fixed top-0 left-0 w-full z-50`, height `h-16 md:h-20`, `backdrop-blur-md bg-slate-950/60 border-b border-cyan-500/15`.
- **Layout**: Single horizontal flex row (`justify-between`) inside `container mx-auto px-4 sm:px-6 lg:px-8`.
  - **Left (Brand)**: `LOGO.png` (`40x40`, `rounded-xl`), `"MIHIR"`, `"// COMMAND CENTER"`.
  - **Center (`hidden lg:flex`)**: 5 bracketed nav links:
    1. `[ 01 // HOME ]` (`#home`)
    2. `[ 02 // ABOUT ]` (`#about`)
    3. `[ 03 // MISSIONS ]` (`#project`)
    4. `[ 04 // ARCHIVES ]` (`#certificates`)
    5. `[ 05 // TRANSMISSION ]` (`#contact`)
  - **Right (`hidden md:flex`)**:
    - Status pill: pulsing cyan dot + `"SYS.ONLINE"`
    - Social links (`target="_blank"`): GitHub (`https://github.com/Mihu008/Mihu008`), LinkedIn (`https://linkedin.com/in/mihirnetam-08m`), Instagram (`https://instagram.com/mihu_singh.07?igsh=bjhndjl4bHB2MTVx`).
    - Primary CTA button: `"INITIATE UPLINK"` (opens `ContactModal3D`).
  - **Mobile Toggle (`md:hidden`)**: Hamburger/Close button (`aria-label="Toggle Navigation Console"`).
- **Mobile Drawer (`.mobile-nav-panel`, `md:hidden`)**:
  - Top bar: `"NAV CONSOLE // SECTOR 08"` + `"ONLINE"` badge.
  - Vertical stack of the 5 nav links with `›` hover indicator.
  - Centered row of 3 social icons (GitHub, LinkedIn, Instagram).
  - Full-width CTA button: `"ESTABLISH TRANSMISSION"` (closes drawer & opens `ContactModal3D`).

### 2. Modal: `ContactModal3D` (Portal to `document.body`)
- **Trigger**: `"INITIATE UPLINK"` (desktop header) or `"ESTABLISH TRANSMISSION"` (mobile drawer).
- **Layout**: Fixed centered backdrop (`z-[9999]`, `max-w-md`), `pointer-events-none` R3F `<Canvas>` (`ModalSphere` wireframe icosahedron) behind form content.
- **Visible Text & Form Fields**:
  - Badge: `"COMMUNICATION BEACON // UPLINK"`
  - Heading (`h2`): `"Establish Transmission"`
  - Close button (`FiX`, `aria-label="Close transmission console"`)
  - Form (`sendEmail` via `@emailjs/browser`):
    - `CALLSIGN // YOUR NAME` (`input[name="user_name"]`, required, placeholder `"Commander / Explorer Name"`)
    - `COMM-CHANNEL // YOUR EMAIL` (`input[type="email"][name="user_email"]`, required, placeholder `"frequency@domain.com"`)
    - `TRANSMISSION PAYLOAD // MESSAGE` (`textarea[name="message"]`, 4 rows, required, placeholder `"Initiate communication, project collaboration, or inquiry..."`)
    - Submit button: `"[ DISPATCH TRANSMISSION // UPLINK ]"` (loading state: `"DISPATCHING TRANSMISSION..."`)
  - Success state (`isSent`): `"TRANSMISSION DISPATCHED"` / `"Signal acknowledged by sector MIHIR-01. Response frequency will open shortly!"` (auto-closes after `1800ms`).
- **Interactive**: Backdrop click & `Escape` key close modal; locks `document.body.style.overflow = "hidden"` while open.

### 3. Hero Section (`#home` — `HeroSection.jsx`)
- **Placement**: First section in `<main>`, `min-h-[100dvh]`, centered flex column (`pt-28 pb-16 px-4 sm:px-6 lg:px-12`).
- **Layout**: Single centered glassmorphic card (`max-w-4xl`, `p-6 sm:p-10 md:p-12`, `rounded-3xl`).
- **Visible Content (top to bottom inside card)**:
  1. Top HUD bar: pulsing dot + `"COMMAND CENTER // SECTOR: 08-M"` (left), `"COORDS: 21.09°N · 81.03°E"` (`hidden sm:inline-block`, right).
  2. Status pill: `"● SYSTEM STATUS: ONLINE // FULL-STACK ARCHITECT"`.
  3. `h1`: `"Mihir Singh Netam"`.
  4. `h2` (typewriter loop cycling 4 strings):
     - `"Full Stack Developer · Backend Architect"`
     - `"AI Systems Builder · Backend Engineer"`
     - `"Backend Developer · Automation & API Systems"`
     - `"Frontend Developer · UI/UX Designer"`
  5. Body copy (2 paragraphs):
     - `"I engineer scalable web architectures, automation pipelines, and autonomous AI agent platforms — designing tool-calling systems, orchestration layers, distributed task routing, and contextual memory management."`
     - `"Architecting with precision: low-latency REST/event-driven backends, clean component systems, and resilient production infrastructure."`
  6. Action buttons (`flex-wrap justify-center gap-4`):
     - Primary link (`#project`): `"[ EXPLORE UNIVERSE ]"`
     - Secondary link (`#contact`): `"[ ESTABLISH CONTACT ]"`
  7. Bottom HUD bar: `"INTERFACE // HUD-V2.6"`, `"TELEMETRY SYNCHRONIZED"` (pulsing), `"VELOCITY // 7.8 KM/S"`.

### 4. About & Experience Section (`#about` — `AboutSection.jsx`)
- **Placement**: Second section (`min-h-screen`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: `max-w-7xl` 2-column grid (`grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`).
- **Left Column (Planetary Dossier Console)**:
  1. Badge: `"PLANETARY PROFILE // MIHIR-01"`
  2. `h2`: `"Inside The Core Architecture"`
  3. 2-column Metrics Grid:
     - `CLASSIFICATION:` `"Full-Stack Engineering System"`
     - `CURRENT STATUS:` `"Exploring"`
  4. Bio paragraphs (2): highlights `"Full-Stack Architect"` in an inline cyan pill; describes distributed systems, backend orchestration, autonomous agent systems, API pipelines, and production infrastructure.
  5. Download CTA (`a` with `href="/MIHIR.pdf"` `download="MIHIR.pdf"` `target="_blank"`): `"[ ACCESS DOSSIER // TECHNICAL CV ]"` + download icon.
  6. Experience / Mission Logs block (`// MISSION LOGS & ORBITAL DEPLOYMENTS` | `VERIFIED RECORDS`):
     - Card 1: `"Full-Stack Developer"` — `"Botivate Services LLP · Production Systems"` — `"2026.07 - 2026.10"`
     - Card 2: `"Full-Stack Developer Intern"` — `"Botivate Services LLP · Architecture & APIs"` — `"2026.02 - 2026.06"`
- **Right Column (Viewport Biometric Frame, `max-w-[480px]`)**:
  1. Top bar: `"VIEWPORT // BIOMETRIC SENSOR"` | `"ACTIVE SCAN"`
  2. Portrait image (`Me.webp`, `aspect-[4/5]`, `width={600} height={750}`) with corner overlays `"┌ ENTITY: MIHIR-01"` and `"SECTOR: 08-M ┘"`.
  3. Footer bar (`// UPLINK FREQUENCIES:`): 3 icon links:
     - LinkedIn (`https://linkedin.com/in/mihirnetam-08m`, `target="_blank"`)
     - Twitter/X (`href="#"` — placeholder)
     - Instagram (`https://instagram.com/mihu_singh.07?igsh=bjhndjl4bHB2MTVx`, `target="_blank"`)

### 5. Projects, Competencies & Skills Section (`#project` — `ProjectSection.jsx`)
- **Placement**: Third section (`min-h-screen`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: `max-w-7xl` vertical stack of 3 subsections:
  1. **Header**: Badge `"MISSION CATALOG // CELESTIAL EXPLORATION SYSTEMS"`, `h2` `"Featured Orbital Missions"`.
  2. **Project Cards Grid** (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8`):
     - **Mission-01 — Nexus AI**: `nexus.webp` (`object-cover object-left-top`), status `"DEPLOYED"`, description of AI orchestration system, tags `["React", "Java", "PostgreSQL", "Docker"]`, Live (`https://nexus-ai-mihu.vercel.app/`), GitHub (`https://github.com/Mihu008/nexus-frontend`).
     - **Mission-02 — Orbia ERP**: `orbia.webp`, status `"DEPLOYED"`, description of enterprise integration platform, tags `["React", "Express", "PostgreSQL", "JWT"]`, Live (`https://orbia-f-v2.vercel.app`), GitHub (`https://github.com/Mihu008/orbia-f-v2`).
     - **Mission-03 — WhatsApp CRM App**: `whatsapp.webp`, status `"DEPLOYED"`, description of WebSocket messaging app, tags `["React", "Node.js", "WebSockets", "MongoDB"]`, Live (`"#"` — hidden by `!== "#"` check), GitHub (`"#"` — hidden by `!== "#"` check).
     - **Mission-04 — NovaQuery - AI SQL Studio**: `novaquery.webp`, status `"DEPLOYED"`, description of PostgreSQL workspace & AI SQL IDE, tags `["Next.js", "Node.js", "PostgreSQL", "TypeScript", "Tailwind"]`, Live (`https://nova-query.vercel.app/`), GitHub (`https://github.com/Mihu008/nova-query`).
     - *Interaction*: Hovering a card reveals a `backdrop-blur-sm` overlay over the image with circular/rounded icon links for Live Demo and Source Code (when not `"#"`).
  3. **Competencies Panel** (`mt-24`, single glassmorphic card, `p-8 sm:p-12`):
     - Badge: `"ENGINEERING SUBSYSTEMS & ARCHITECTURAL CAPABILITIES"`
     - `SUBSYSTEM 01 // Core Propulsion & Back-End Architecture`: 6 items in `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
     - `SUBSYSTEM 02 // Guidance Systems & Front-End Engineering`: 6 items in `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
     - `SUBSYSTEM 03 // Structural Reliability & Cloud Operations`: 5 items in `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
  4. **Technology Galaxy (Skills Matrix)** (`mt-20`):
     - Badge: `"TECHNOLOGY GALAXY // ORBITAL NODES MATRIX"`
     - Grid: `grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4` displaying 20 cards with name, percentage, and colored icon:
       - Java (`86%`), React (`79%`), Next.js (`82%`), TypeScript (`80%`), Javascript (`84%`), Three.js (`78%`), Tailwind (`88%`), PostgreSQL (`94%`), Spring Boot (`62%`), Supabase (`78%`), MongoDB (`92%`), MySQL (`76%`), Docker (`75%`), AWS (`73%`), Vercel (`85%`), Render (`76%`), GitHub (`89%`), Framer Motion (`72%`), Postman (`81%`), Nodejs (`63%`).

### 6. Certificates & Extracurriculars Section (`#certificates` — `CertificatesSection.jsx`)
- **Placement**: Fourth section (`min-h-[70vh]`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: `max-w-7xl` vertical stack of 2 grids:
  1. **Academic Certificates**:
     - Badge: `"INTERSTELLAR ACHIEVEMENT ARCHIVE // VERIFIED CREDENTIALS"`
     - `h2`: `"Archival Flight Records"`
     - Grid: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 xl:gap-6 mb-24`
     - 5 cards (`CRED-001` to `CRED-005`, `aspect-[4/3]`, `VERIFIED`, `ID: 01`..`05`):
       1. `"Full-Stack Developer Internship"` — `"Botivate Services LLP"` (`internship.webp`)
       2. `"Java + Springboot Masterclass"` — `"Udemy"` (`Mastering Java + SpringBoot.webp`)
       3. `"Full Stack Developer"` — `"CDAC Hyderabad"` (`cdac.webp`)
       4. `"Foundational C# with Microsoft"` — `"FreeCodeCamp"` (`Foundational CSharp with Microsoft.webp`)
       5. `"Computer Science Engineering"` — `"Bhilai Institute of Technology Durg"` (`btech.webp`)
     - *Note*: Titles use `line-clamp-1`; cards are non-interactive (no click-to-zoom modal or external credential verification links).
  2. **Extracurricular Activities**:
     - Badge: `"EXPEDITION LOGS & CULTURAL ENDEAVORS"`
     - `h2`: `"Expedition & Leadership"`
     - Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto`
     - 3 cards (`EXPEDITION-01` to `EXPEDITION-03`, `aspect-[16/10]`):
       1. `"TEDx Performer & Cultural Lead"` — `"TEDxBITDurg"` (`TedxBITD.webp`)
       2. `"OJAS Dance Winner & Team Lead"` — `"BIT Durg - OJAS Fest"` (`ojas.webp`)
       3. `"Starlight Performer & Volunteer"` — `"BIT Durg - Starlight"` (`starlight.webp`)

### 7. Contact Section (`#contact` — `ContactSection.jsx`)
- **Placement**: Fifth (final) section (`min-h-[60vh]`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: Centered `max-w-4xl` header + `max-w-xl` single-column glassmorphic card (`p-8 sm:p-12`).
- **Visible Content**:
  - Badge: `"SUB-SPACE TRANSMISSION // FREQUENCY OPEN"`
  - `h2`: `"Establish Transmission"`
  - Console header: `"CHANNEL ID // COMM-SEC-08"` | `"AWAITING UPLINK"`
  - 5 static list items (not wrapped in `<a>` / `mailto:` / `tel:` links):
    1. `DEVELOPMENT EXPERIENCE`: `"4+ years of software engineering & architecture"`
    2. `SECTOR COORDINATES`: `"Rajnandgaon, Chhattisgarh, India"`
    3. `LANGUAGE`: `"English, Hindi"`
    4. `DIRECT TRANSMISSION`: `import.meta.env.VITE_EMAIL`
    5. `VOICE FREQUENCY`: `import.meta.env.VITE_PHONE`

### 8. Footer & Floating Controls
- **Footer**: None present in the codebase.
- **ScrollToTop (`ScrollToTop.jsx`)**: Fixed `bottom-8 right-8 z-50` circular button, visible when `window.scrollY > 300`, calls `window.scrollTo({ top: 0, behavior: "smooth" })`.
- **CosmicClickAnimation (`CosmicClickAnimation.jsx`)**: Fixed `inset-0 z-[9999] pointer-events-none` layer listening to `window` `pointerdown`.

---

## 4. Motion, Media & Responsiveness Details

- **Scroll Behavior**:
  - `html` has `scroll-behavior: auto` in `src/index.css`; `section[id], .section-scroll-anchor` sets `scroll-margin-top: 5.5rem`.
  - Programmatic smooth scrolling uses `window.scrollTo({ top, behavior: "smooth" })` in `scrollToSection.js` (with `HEADER_OFFSET = 88`), `HashScrollHandler.jsx`, and `ScrollToTop.jsx`.
  - `GlobalBackground3D.jsx` listens to `window` `scroll` (`{ passive: true }`) and maps `scrollY / (scrollHeight - innerHeight)` (`0` to `1`) to `ScrollSceneRig` 3D coordinates (`targetX`, `targetY`, `targetZ`, `rotation.y`) using `THREE.MathUtils.lerp`.
- **Page, Scroll & Hover Animations**:
  - `InitialLoader3D`: GSAP timeline fades in HUD (`0.5s`–`0.9s` staggered), runs `3.0s` `power2.inOut` progress tween, then runs exit timeline (`0.45s` HUD slide-up + `0.85s` loader `scale: 1.18`, `blur(18px)` fade-out).
  - `Header`: CSS `@keyframes header-fade-down` (`0.7s ease forwards`) with `.header-delay-nav` (`0.25s`), `.header-delay-social` (`0.45s`), `.header-delay-cta` (`0.55s`). Nav links animate underline `w-0` to `w-full` (`300ms`).
  - `HeroSection`: CSS `@keyframes hero-fade-up` (`1s ease forwards`, `translateY(48px)` to `0`) with `.hero-delay-1` (`0.35s`) and `.hero-delay-2` (`0.65s`). Typewriter runs via `setTimeout` (`700ms` initial delay, `50ms` per char typing, `2500ms` pause, `30ms` per char deleting).
  - `Reveal.jsx`: `IntersectionObserver` with `{ threshold: 0.12, rootMargin: "0px 0px -8% 0px" }`; disconnects after first intersection; transitions `opacity` and `transform` (`32px` offset) over `700ms ease` with optional `delay` (`index * 80` on Project & Certificate cards, `120` on About portrait & Contact card).
  - `LazySection.jsx`: `useInView` with `{ rootMargin: "400px 0px", threshold: 0 }`.
  - `CosmicClickAnimation.jsx`: On `pointerdown`, spawns a DOM burst at `(clientX, clientY)` animated via GSAP: core flash (`0.28s`), cyan ring (`0.55s`, `scale: 2.2`), violet ring (`0.68s`, `scale: 2.8`, `0.04s` delay), 6 radial sparks (`0.48s`, `0.02s` delay); removes DOM node on `onComplete`.
  - **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` in `src/index.css` forces `0.01ms !important` animation/transition durations; `Reveal.jsx`, `GlobalBackground3D.jsx`, `ThreeScene.jsx`, and `CosmicClickAnimation.jsx` all check `window.matchMedia("(prefers-reduced-motion: reduce)").matches` to skip animations/3D canvases.
- **Media & Canvas Usage**:
  - Images: WebP assets in `src/assets/optimized/` loaded with `loading="lazy"` and `decoding="async"` and explicit `width`/`height` (`AboutSection`: `600x750`, `ProjectSection`: `480x320`, `CertificatesSection`: `480x360` and `500x315`). `Header.jsx` imports unoptimized `src/assets/LOGO.png`.
  - Video: None.
  - WebGL Canvases:
    1. `InitialLoader3D`: R3F `<Canvas>` (`dpr` default, `fov: 48`).
    2. `GlobalBackground3D`: Fixed R3F `<Canvas>` (`dpr={[1, 2]}`, `fov: 45`), `FarSpaceStars` (`1200` desktop / `600` mobile), `NeuralSphere` (`180` nodes desktop / `108` mobile; radius `2.3` desktop / `1.7` mobile), `Particles` (`220` desktop / `100` mobile).
    3. `ContactModal3D`: R3F `<Canvas>` (`fov: 50`) inside modal when open.
- **Responsiveness & Breakpoint Overrides**:
  - `GlobalBackground3D.jsx`: JS resize listener sets `isMobile = window.innerWidth < 768`, reducing star/node/particle counts and scaling horizontal scroll rig displacement by `0.35`.
  - `Header.jsx`: Desktop nav links appear at `lg:flex` (`>=1024px`); social icons, status pill, and CTA button appear at `md:flex` (`>=768px`); mobile toggle & drawer render below `md` (`md:hidden`). *Note*: Between `768px` (`md`) and `1023px` (`lg`), neither desktop nav links (`lg:flex`) nor the mobile menu button (`md:hidden`) are visible.
  - `HeroSection.jsx`: Coordinates hidden below `sm` (`hidden sm:inline-block`); typography scales `text-4xl sm:text-6xl lg:text-7xl`.
  - `AboutSection.jsx`: `grid-cols-1 lg:grid-cols-2`; padding `px-4 md:px-10 lg:px-24`.
  - `ProjectSection.jsx`: Projects `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`; Competencies `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`; Tech Matrix `grid-cols-2 md:grid-cols-3 lg:grid-cols-5`.
  - `CertificatesSection.jsx`: Academic `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5`; Extracurricular `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.

---

## 5. Key Code Excerpts

### Main Layout Shell (`src/App.jsx`)

```jsx
import { lazy, Suspense } from "react"
import Header from "./features/navigation/Header"
import ScrollToTop from "./features/navigation/ScrollToTop"
import LazySection from "./components/LazySection"
import HashScrollHandler from "./components/HashScrollHandler"
import GlobalBackground3D from "./components/GlobalBackground3D"
import InitialLoader3D from "./components/InitialLoader3D"
import CosmicClickAnimation from "./components/CosmicClickAnimation"
import { SectionMountProvider } from "./context/SectionMountProvider"

const HeroSection = lazy(() => import("./features/home/HeroSection"));
const AboutSection = lazy(() => import("./features/home/AboutSection"));
const ProjectSection = lazy(() => import("./features/project/ProjectSection"));
const CertificatesSection = lazy(() => import("./features/certificates/CertificatesSection"));
const ContactSection = lazy(() => import("./features/contact/ContactSection"));

const HeroFallback = () => (
  <div className="min-h-screen bg-[#050816]" aria-hidden="true" />
);

export default function App() {
  return (
    <SectionMountProvider>
      <CosmicClickAnimation />
      <InitialLoader3D />
      <HashScrollHandler />
      {/* Global Continuous Three.js 3D Background */}
      <GlobalBackground3D />
      
      <Header />
      <main className="relative z-10">
        <Suspense fallback={<HeroFallback />}>
          <HeroSection />
        </Suspense>

        <LazySection sectionId="about" minHeight="80vh">
          <AboutSection />
        </LazySection>

        <LazySection sectionId="project" minHeight="100vh">
          <ProjectSection />
        </LazySection>

        <LazySection sectionId="certificates" minHeight="70vh">
          <CertificatesSection />
        </LazySection>

        <LazySection sectionId="contact" minHeight="60vh">
          <ContactSection />
        </LazySection>
      </main>
      <ScrollToTop />
    </SectionMountProvider>
  )
}
```

### Navigation Bar (`src/features/navigation/Header.jsx`)

```jsx
import logoImg from "../../assets/LOGO.png";
import { FiGithub, FiLinkedin, FiInstagram, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import { useNavScroll } from "../../hooks/useNavScroll";
import ContactModal3D from "../../components/ContactModal3D";

const INSTAGRAM_URL = "https://instagram.com/mihu_singh.07?igsh=bjhndjl4bHB2MTVx";
const NAV_MAPPING = [
  { id: "home", label: "01 // HOME", name: "Home" },
  { id: "about", label: "02 // ABOUT", name: "About" },
  { id: "project", label: "03 // MISSIONS", name: "Missions" },
  { id: "certificates", label: "04 // ARCHIVES", name: "Archives" },
  { id: "contact", label: "05 // TRANSMISSION", name: "Transmission" },
];

const Header = () => {
  const { navigateToSection, prefetchOnHover } = useNavScroll();
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((open) => !open);

  const handleNavClick = (e, sectionId) => {
    navigateToSection(e, sectionId, () => setIsOpen(false));
  };

  const [contactFormOpen, setContactFormOpen] = useState(false);
  const openContactForm = () => setContactFormOpen(true);
  const closeContactForm = () => setContactFormOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md bg-slate-950/60 border-b border-cyan-500/15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Brand & Telemetry */}
        <div className="header-animate-in flex items-center gap-3">
          <img
            src={logoImg}
            alt="Mihir Spacecraft Logo"
            className="h-10 w-10 rounded-xl object-contain shadow-[0_0_16px_rgba(34,211,238,0.35)] border border-cyan-500/40"
          />
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-extrabold font-mono tracking-wider bg-gradient-to-r from-white via-cyan-100 to-blue-300 bg-clip-text text-transparent">
              MIHIR
            </span>
            <span className="text-[10px] font-mono tracking-widest text-cyan-400/80 uppercase">
              // COMMAND CENTER
            </span>
          </div>
        </div>

        {/* Spacecraft Navigation Items */}
        <nav className="lg:flex hidden items-center space-x-6 xl:space-x-8 header-animate-in header-delay-nav">
          {NAV_MAPPING.map((item) => (
            <a
              key={item.id}
              className="relative text-gray-300 hover:text-cyan-300 font-mono text-xs xl:text-sm tracking-wider transition-colors duration-300 group py-1.5"
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              onMouseEnter={() => prefetchOnHover(item.id)}
              onFocus={() => prefetchOnHover(item.id)}
            >
              <span className="text-cyan-400/60 group-hover:text-cyan-300 mr-1.5 transition-colors">
                [
              </span>
              <span>{item.label}</span>
              <span className="text-cyan-400/60 group-hover:text-cyan-300 ml-1.5 transition-colors">
                ]
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            </a>
          ))}
        </nav>

        {/* Telemetry Status & Social Uplinks */}
        <div className="md:flex hidden items-center space-x-4 header-animate-in header-delay-social">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-[11px] font-mono text-cyan-300 mr-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
            <span>SYS.ONLINE</span>
          </div>

          <a
            className="text-gray-300 hover:text-cyan-300 transition-colors duration-300 p-2 rounded-lg hover:bg-cyan-500/10"
            href="https://github.com/Mihu008/Mihu008"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub Uplink"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <a
            className="text-gray-300 hover:text-cyan-300 transition-colors duration-300 p-2 rounded-lg hover:bg-cyan-500/10"
            href="https://linkedin.com/in/mihirnetam-08m"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn Frequency"
          >
            <FiLinkedin className="w-4 h-4" />
          </a>
          <a
            className="text-gray-300 hover:text-cyan-300 transition-colors duration-300 p-2 rounded-lg hover:bg-cyan-500/10"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Visual Comms"
          >
            <FiInstagram className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={openContactForm}
            className="header-animate-in header-delay-cta ml-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 text-cyan-200 font-bold font-mono text-xs tracking-wider hover:bg-cyan-500/30 hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300"
          >
            INITIATE UPLINK
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={toggleMenu}
            className="p-2 rounded-lg text-cyan-300 border border-cyan-500/20 bg-cyan-500/10 active:scale-95 transition-transform"
            aria-expanded={isOpen}
            aria-label="Toggle Navigation Console"
          >
            {isOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Console Drawer */}
      <div
        className="mobile-nav-panel md:hidden backdrop-blur-2xl bg-slate-950/95 border-b border-cyan-500/25 px-6 py-6 space-y-6"
        data-open={isOpen}
      >
        <div className="flex items-center justify-between pb-3 border-b border-cyan-500/15">
          <span className="text-xs font-mono text-cyan-400 tracking-wider">NAV CONSOLE // SECTOR 08</span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
            ONLINE
          </span>
        </div>

        <nav className="flex flex-col space-y-3">
          {NAV_MAPPING.map((item) => (
            <a
              className="text-gray-300 hover:text-cyan-300 font-mono text-sm tracking-wider py-2 flex items-center justify-between group"
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              onFocus={() => prefetchOnHover(item.id)}
            >
              <span>{item.label}</span>
              <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">›</span>
            </a>
          ))}
        </nav>

        <div className="pt-4 border-t border-cyan-500/15">
          <div className="flex space-x-6 justify-center mb-4">
            <a href="https://github.com/Mihu008/Mihu008" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-300">
              <FiGithub className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/mihirnetam-08m" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-300 hover:text-cyan-300">
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-300 hover:text-cyan-300">
              <FiInstagram className="w-5 h-5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              toggleMenu();
              openContactForm();
            }}
            className="block w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600/30 to-blue-600/30 border border-cyan-400/40 font-bold font-mono text-xs tracking-wider text-cyan-200 text-center"
          >
            ESTABLISH TRANSMISSION
          </button>
        </div>
      </div>

      <ContactModal3D isOpen={contactFormOpen} onClose={closeContactForm} />
    </header>
  );
};

export default Header;
```

### Hero Section (`src/features/home/HeroSection.jsx`)

```jsx
import { useState, useEffect } from "react";
import { useNavScroll } from "../../hooks/useNavScroll";

const TITLES = [
  "Full Stack Developer · Backend Architect",
  "AI Systems Builder · Backend Engineer",
  "Backend Developer · Automation & API Systems",
  "Frontend Developer · UI/UX Designer"
];

const HeroSection = () => {
  const { navigateToSection, prefetchOnHover } = useNavScroll();
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const currentTitle = TITLES[loopNum % TITLES.length];
    let timer;

    if (isDeleting) {
      if (typedText === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      } else {
        timer = setTimeout(() => {
          setTypedText(currentTitle.substring(0, typedText.length - 1));
        }, 30);
      }
    } else {
      if (typedText === currentTitle) {
        timer = setTimeout(() => setIsDeleting(true), 2500);
      } else {
        const isFirstStart = loopNum === 0 && typedText === "";
        timer = setTimeout(() => {
          setTypedText(currentTitle.substring(0, typedText.length + 1));
        }, isFirstStart ? 700 : 50);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum]);

  return (
    <section
      id="home"
      className="min-h-[100dvh]
        flex flex-col items-center justify-center
        px-4 sm:px-6 lg:px-12
        pt-28 pb-16
        relative
        overflow-hidden"
    >
      {/* Centered Command Center Console Card */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className="relative backdrop-blur-xl bg-slate-950/50 border border-cyan-500/25 rounded-3xl p-6 sm:p-10 md:p-12 shadow-[0_0_70px_rgba(5,8,22,0.7),inset_0_0_30px_rgba(34,211,238,0.03)] w-full flex flex-col items-center">

          {/* Top telemetry HUD Bar */}
          <div className="w-full flex items-center justify-between pb-4 mb-6 border-b border-cyan-500/15 text-[11px] font-mono text-cyan-400/80">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
              <span className="tracking-widest uppercase">COMMAND CENTER // SECTOR: 08-M</span>
            </div>
            <span className="hidden sm:inline-block tracking-wider text-gray-400/80">
              COORDS: 21.09°N · 81.03°E
            </span>
          </div>

          {/* Status Capsule */}
          <div className="hero-fade-up hero-delay-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono mb-6 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
            <span className="text-cyan-400 font-bold">●</span>
            <span>SYSTEM STATUS: ONLINE // FULL-STACK ARCHITECT</span>
          </div>

          {/* Name Header */}
          <h1 className="hero-fade-up hero-delay-1 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-blue-300 drop-shadow-[0_0_25px_rgba(34,211,238,0.2)]">
            Mihir Singh Netam
          </h1>

          {/* Animated Typing Title */}
          <h2 className="hero-fade-up hero-delay-1 text-cyan-300 text-lg sm:text-2xl md:text-3xl font-semibold leading-tight flex items-center justify-center gap-2 min-h-[2.5rem] mb-6">
            <span>
              {typedText}
              <span className="ml-1 inline-block w-[3px] h-[1em] bg-cyan-400 animate-pulse align-middle shadow-[0_0_8px_#22d3ee]" />
            </span>
          </h2>

          {/* Mission Briefing Paragraphs */}
          <div className="hero-fade-up hero-delay-2 font-mono max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-gray-300/90 flex flex-col gap-4 mb-8">
            <p>
              I engineer scalable web architectures, automation pipelines, and autonomous AI agent platforms — designing tool-calling systems, orchestration layers, distributed task routing, and contextual memory management.
            </p>
            <p className="text-gray-400 text-xs sm:text-sm">
              Architecting with precision: low-latency REST/event-driven backends, clean component systems, and resilient production infrastructure.
            </p>
          </div>

          {/* Interstellar Action Buttons */}
          <div className="hero-fade-up hero-delay-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#project"
              onClick={(e) => navigateToSection(e, "project")}
              onMouseEnter={() => prefetchOnHover("project")}
              onFocus={() => prefetchOnHover("project")}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold font-mono text-xs sm:text-sm tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)] hover:-translate-y-0.5"
            >
              [ EXPLORE UNIVERSE ]
            </a>
            <a
              href="#contact"
              onClick={(e) => navigateToSection(e, "contact")}
              onMouseEnter={() => prefetchOnHover("contact")}
              onFocus={() => prefetchOnHover("contact")}
              className="px-7 py-3.5 rounded-xl bg-slate-950/80 hover:bg-slate-900/90 border border-cyan-400/40 hover:border-cyan-300 text-cyan-200 font-bold font-mono text-xs sm:text-sm tracking-wider transition-all duration-300 backdrop-blur-md hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:-translate-y-0.5"
            >
              [ ESTABLISH CONTACT ]
            </a>
          </div>

          {/* Bottom telemetry indicators */}
          <div className="w-full flex items-center justify-between pt-6 mt-8 border-t border-cyan-500/15 text-[10px] font-mono text-cyan-400/60">
            <span>INTERFACE // HUD-V2.6</span>
            <span className="animate-pulse text-cyan-300">TELEMETRY SYNCHRONIZED</span>
            <span>VELOCITY // 7.8 KM/S</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
```

### Primary Project & Card Component (`src/features/project/ProjectSection.jsx` — 295 lines; structure + exact JSX blocks)

```jsx
// Lines 26-91: Data arrays `projects` (4 items) and `techStack` (20 items)
// Lines 93-191: Section Header & Project Cards Grid
        {/* Project Cards Grid (Mission Modules) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 80} className="h-full">
              <article className="h-full backdrop-blur-xl bg-slate-950/50 border border-cyan-500/25 rounded-2xl flex flex-col group hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(34,211,238,0.22)] transition-all duration-300 overflow-hidden">
                
                {/* Image Container with Telemetry Header */}
                <div className="w-full h-48 sm:h-56 relative overflow-hidden bg-slate-900/80">
                  <div className="absolute top-2 left-3 z-10 px-2 py-0.5 rounded bg-slate-950/80 border border-cyan-500/25 text-[10px] font-mono text-cyan-300 tracking-wider">
                    MISSION-0{project.id}
                  </div>

                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full ${project.objectFit || "object-cover"} transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100`}
                    loading="lazy"
                    decoding="async"
                    width={480}
                    height={320}
                  />

                  {/* Links Overlay */}
                  <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-5">
                    {project.liveLink !== "#" && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:text-white hover:bg-cyan-500/40 hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                        title="Orbital Live Demo"
                      >
                        <FiExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    {project.githubLink !== "#" && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:text-white hover:bg-cyan-500/40 hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                        title="Flight Source Code"
                      >
                        <FiGithub className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white text-lg font-bold group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-[10px] font-mono text-cyan-400/70 uppercase">
                      DEPLOYED
                    </span>
                  </div>
                  <p className="text-gray-300/90 font-mono text-xs sm:text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-cyan-500/20">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={`${project.id}-${tag}-${tagIdx}`}
                        className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

// Lines 193-261: Engineering Subsystems (3 subsystem groups, `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
// Lines 263-289: Technology Galaxy (20 techStack cards, `grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4`)
          <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {techStack.map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="backdrop-blur-xl bg-slate-950/50 border border-cyan-500/20 rounded-2xl p-5 flex flex-col justify-between group hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-200 font-mono text-xs font-semibold">{tech.name}</span>
                  <span className="text-cyan-300 font-mono text-xs">{tech.percentage}</span>
                </div>
                <div className="flex justify-center items-center py-3">
                  <tech.icon
                    className="w-12 h-12 transition-transform group-hover:scale-110 drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                    style={{ color: tech.color }}
                  />
                </div>
              </div>
            ))}
          </div>
```

### Global CSS & Animation Config (`src/index.css` — 255 lines; full structure & key blocks)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  /* Nav scroll is handled in JS for reliable lazy-section targeting */
  scroll-behavior: auto;
}

section[id],
.section-scroll-anchor {
  scroll-margin-top: 5.5rem;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

:root {
  --space-void: #02030a;
  --deep-space: #050816;
  --cosmic-navy: #0b1026;
  --nebula-blue: #1e3a8a;
  --star-white: #f8fafc;
  --ice-blue: #7dd3fc;
  --cosmic-cyan: #22d3ee;
  --nebula-violet: #8b5cf6;
  --border-subtle: rgba(34, 211, 238, 0.18);
  --border-active: rgba(34, 211, 238, 0.45);
  --glass-surface: rgba(5, 8, 22, 0.55);
  --glass-surface-strong: rgba(5, 8, 22, 0.85);
  --glow-cyan: 0 0 24px rgba(34, 211, 238, 0.25);
  --glow-blue: 0 0 24px rgba(59, 130, 246, 0.25);
}

body {
  overflow-x: hidden;
  font-family: Arial, Helvetica, sans-serif;
  margin: 0;
  padding: 0;
  width: 100%;
  position: relative;
  background-color: var(--space-void);
  color: var(--star-white);
}

/* HUD Telemetry & Spacecraft Utilities (.hud-panel, .hud-tag, .hud-beacon) */
@keyframes beacon-pulse {
  0%, 100% { opacity: 0.4; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.15); box-shadow: 0 0 14px var(--cosmic-cyan); }
}

/* Hero text entrance */
@keyframes hero-fade-up {
  from { opacity: 0; transform: translateY(48px); }
  to { opacity: 1; transform: translateY(0); }
}
.hero-fade-up { animation: hero-fade-up 1s ease forwards; opacity: 0; }
.hero-delay-1 { animation-delay: 0.35s; }
.hero-delay-2 { animation-delay: 0.65s; }

/* Header entrance */
@keyframes header-fade-down {
  from { opacity: 0; transform: translateY(-24px); }
  to { opacity: 1; transform: translateY(0); }
}
.header-animate-in { animation: header-fade-down 0.7s ease forwards; opacity: 0; }
.header-delay-nav { animation-delay: 0.25s; }
.header-delay-social { animation-delay: 0.45s; }
.header-delay-cta { animation-delay: 0.55s; }

/* Contact modal, scroll-top-btn, and mobile-nav-panel */
.contact-overlay { animation: fade-in 0.25s ease forwards; }
.contact-panel { animation: panel-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.scroll-top-btn { animation: scroll-top-in 0.3s ease forwards; }

.mobile-nav-panel {
  overflow: hidden;
  transition: opacity 0.25s ease, max-height 0.3s ease;
}
.mobile-nav-panel[data-open="false"] {
  max-height: 0;
  opacity: 0;
  pointer-events: none;
}
.mobile-nav-panel[data-open="true"] {
  max-height: 480px;
  opacity: 1;
}
```

### Scroll Reveal Wrapper (`src/components/Reveal.jsx`)

```jsx
import { useEffect, useRef, useState } from "react";

const OFFSET = {
  up: "translateY(32px)",
  down: "translateY(-32px)",
  left: "translateX(-32px)",
  right: "translateX(32px)",
  none: "none",
};

export default function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 700,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = OFFSET[direction] ?? OFFSET.up;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : hiddenTransform,
        transition: `opacity ${duration}ms ease ${delay}ms, transform ${duration}ms ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
```
