# Portfolio Codebase Audit Context (v2)

Factual reference extracted directly from `d:\portfolio_v2\portfolio` (excluding `node_modules`, `dist`, `build`, `.git`, and lockfiles).

---

## 1. Stack & Layout Shell

- **Framework & Entry**:
  - React `18.2.0` (`StrictMode`) mounted in `src/main.jsx` (`createRoot(document.getElementById('root'))`).
  - `history.scrollRestoration = 'manual'` set in `src/main.jsx`.
  - Bundler: Vite `7.1.7` (`@vitejs/plugin-react` `5.0.4`).
  - `vite.config.js`: splits `three` / `@react-three` into `three-vendor` (excluded from `modulePreload`), `@emailjs` into `emailjs`, and remaining `node_modules` into `vendor`; `chunkSizeWarningLimit: 1500`.
- **Styling & UI Libraries**:
  - Tailwind CSS `3.4.18` with PostCSS `8.5.6` and Autoprefixer `10.4.21`.
  - `tailwind.config.js`: scans `./index.html` and `./src/**/*.{js,ts,jsx,tsx}`; `theme.extend` is `{}` and `plugins` is `[]`, using default Tailwind breakpoints (`sm`: `640px`, `md`: `768px`, `lg`: `1024px`, `xl`: `1280px`, `2xl`: `1536px`).
  - Icons: `react-icons` `5.5.0` (`fi`, `fa6`, `si`, `tb`, `md`).
  - Forms / Email: `@emailjs/browser` `4.4.1` (dynamically imported in `ContactModal3D.jsx` on form submit).
- **3D & Animation Libraries**:
  - `three` `0.185.1`, `@react-three/fiber` `8.18.0`, `@react-three/drei` `9.122.0`.
  - `gsap` `3.15.0` (used in `InitialLoader3D.jsx`; `CosmicClickAnimation.jsx` also imports `gsap` but is not mounted).
  - `@splinetool/react-spline` `4.1.0` is listed in `package.json`, with no imports in `src/`.
- **Router / Navigation Structure**:
  - Single-page application with no router package.
  - Hash-anchor navigation (`#home`, `#about`, `#project`, `#certificates`, `#contact`) coordinated by `SectionMountProvider`, `useNavScroll`, `scrollToSection` (`HEADER_OFFSET = 88`), and `HashScrollHandler`.
- **Global Stylesheets & Theme Tokens (`src/index.css`)**:
  - Base font on `body`: `Arial, Helvetica, sans-serif`; `overflow-x: hidden`; `background-color: var(--space-void)`; `color: var(--star-white)`.
  - Monospace elements use Tailwind `font-mono` or `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`; `InitialLoader3D.jsx` uses `'Courier New', Courier, monospace` inline.
  - `:root` tokens:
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
- **Top-Level Page Flow (Top to Bottom in `src/App.jsx`)**:
  1. `<SectionMountProvider>`
  2. `<InitialLoader3D />` (fixed fullscreen 3D boot overlay, `zIndex: 9999`, unmounts after completion or skip)
  3. `<HashScrollHandler />` (headless)
  4. `<GlobalBackground3D />` (fixed fullscreen 3D canvas + radial blur overlays, `z-0`, `pointer-events-none`)
  5. `<Header />` (fixed top bar, `z-50`, includes `<ContactModal3D />` portal)
  6. `<main className="relative z-10">`:
     - `<Suspense fallback={<HeroFallback />}><HeroSection /></Suspense>` (`#home`)
     - `<LazySection sectionId="about" minHeight="80vh"><AboutSection /></LazySection>` (`#about`)
     - `<LazySection sectionId="project" minHeight="100vh"><ProjectSection /></LazySection>` (`#project`)
     - `<LazySection sectionId="certificates" minHeight="70vh"><CertificatesSection /></LazySection>` (`#certificates`)
     - `<LazySection sectionId="contact" minHeight="60vh"><ContactSection /></LazySection>` (`#contact`)
  7. `<Footer />` (`<footer>` element in `src/features/navigation/Footer.jsx`, rendered directly below `</main>`)
  8. `<ScrollToTop />` (fixed `bottom-8 right-8`, `z-50`, rendered when `window.scrollY > 300`)
  - **Confirmation on `<CosmicClickAnimation />` and `<footer>`**:
    - `<CosmicClickAnimation />` is **not** rendered anywhere in `src/App.jsx` (the file remains in `src/components/CosmicClickAnimation.jsx` unused).
    - A `<footer>` element **is** present via `<Footer />` rendered directly below `</main>` in `src/App.jsx`.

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
  App.jsx                               # Top-level layout shell: InitialLoader3D, GlobalBackground3D, Header, main sections, Footer, ScrollToTop
  index.css                             # Tailwind directives, CSS variables, HUD classes, entrance/modal keyframes, reduced-motion rules
  context/
    sectionMountContext.js              # React Context for section mount state
    SectionMountProvider.jsx            # Tracks mounted sections, idle-prefetches section chunks
  hooks/
    useInView.js                        # IntersectionObserver hook (fires once on intersection)
    useNavScroll.js                     # Smooth section navigation & hover/focus prefetch hook
    useSectionMount.js                  # Consumer hook for SectionMountContext
  utils/
    scrollToSection.js                  # Polls DOM for sectionId and scrolls with 88px header offset
    sectionPrefetch.js                  # Dynamic import map for lazy section chunk preloading
  components/
    InitialLoader3D.jsx                 # Fullscreen 3D plasma/starfield boot loader (~1.2s total, Skip button & Escape dismiss)
    GlobalBackground3D.jsx              # Fixed fullscreen 3D starfield, ScrollSceneRig (NeuralSphere), & Particles (pauses on hidden tab)
    HashScrollHandler.jsx               # Syncs URL hash on initial load & hashchange
    LazySection.jsx                     # Mounts section children on IntersectionObserver or nav request
    Reveal.jsx                          # Scroll-triggered fade/translate entrance wrapper (450ms, 18px offset)
    ContactModal3D.jsx                  # Portal modal with R3F wireframe sphere & EmailJS contact form
    CosmicClickAnimation.jsx            # Unused GSAP click shockwave component (not mounted in App.jsx)
    ThreeScene.jsx                      # Unused interactive 3D cube component (not imported in App/sections)
    Hero/
      NeuralSphere.jsx                  # Fibonacci sphere mesh + instanced nodes + clickable tech labels
      Particles.jsx                     # Instanced ambient star dust with cursor repulsion
  features/
    navigation/
      Header.jsx                        # Fixed navbar, desktop links (lg:flex), social/CTA (md:flex), mobile/tablet drawer (lg:hidden), ContactModal3D
      Footer.jsx                        # Footer with brand/role, 5 section links, 3 social links, and dynamic year copyright
      ScrollToTop.jsx                   # Floating scroll-to-top button (>300px scroll)
    home/
      HeroSection.jsx                   # #home section: HUD card, recruiter status, typing titles, sans-serif bio, View Projects / Contact Me CTAs
      AboutSection.jsx                  # #about section: 2-col layout (bio, CV download, Botivate timeline, portrait, GitHub/LinkedIn/Instagram links)
    project/
      ProjectSection.jsx                # #project section: 4 project cards with always-visible footer links, 3 competency subsystems, 3-category tech stack
    certificates/
      CertificatesSection.jsx           # #certificates section: 5 academic certificates + 3 extracurricular cards with click-to-inspect lightbox modal
    contact/
      ContactSection.jsx                # #contact section: 5-row contact card with clickable mailto:/tel: links and fallbacks
  assets/
    LOGO.png, nexus.png, btech.png, cdac.png, Foundational CSharp with Microsoft.png, Mastering Java + SpringBoot.png, MIHIR_Revised.pdf, react.svg
    optimized/*.webp                    # Sharp-optimized WebP images
```

---

## 3. Section-by-Section Content & Placement Map

### 0. Initial Overlay: `InitialLoader3D` (`src/components/InitialLoader3D.jsx`)
- **Placement**: `position: fixed; inset: 0; zIndex: 9999`.
- **Layout**: Fullscreen flex column (`justify-between`) over R3F `<Canvas>` (`DeepSpaceScene`) and two radial-gradient blurs.
- **Visible Text**:
  - `h1`: `"MIHIR SINGH NETAM"`
  - Subtitle (`p`): `"LOADING PORTFOLIO..."` (`p < 95`) → `"READY"` (`p >= 95`)
  - Progress readout: `"{progress}%"` (`0%` to `100%`)
  - Bottom-right accent: `"✦"` (`bottom: 74px, right: 36px`)
  - Bottom-right button: `"Skip"` (`bottom: 24px, right: 24px`, `aria-label="Skip loading screen"`)
- **Interactive**: `"Skip"` button and `Escape` key immediately call `dismissLoader()`; `onMouseMove` drives parallax; `onMouseEnter`/`onMouseLeave` toggles `isHovered`.

### 1. Header / Navigation (`src/features/navigation/Header.jsx`)
- **Placement**: `fixed top-0 left-0 w-full z-50`, height `h-16 md:h-20`.
- **Layout**: Flex row (`justify-between`) inside `container mx-auto px-4 sm:px-6 lg:px-8`.
  - **Left**: `LOGO.png` (`h-10 w-10`), `"MIHIR"`, `"// COMMAND CENTER"`.
  - **Center (`lg:flex hidden`)**: 5 nav links:
    1. `[ 01 // HOME ]` (`#home`)
    2. `[ 02 // ABOUT ]` (`#about`)
    3. `[ 03 // PROJECTS ]` (`#project`)
    4. `[ 04 // CREDENTIALS ]` (`#certificates`)
    5. `[ 05 // CONTACT ]` (`#contact`)
  - **Right (`md:flex hidden`)**:
    - Status pill: pulsing cyan dot + `"SYS.ONLINE"`
    - External social links (`target="_blank"`, `rel="noopener noreferrer"`):
      - GitHub: `https://github.com/Mihu008/Mihu008`
      - LinkedIn: `https://linkedin.com/in/mihirnetam-08m`
      - Instagram: `https://instagram.com/mihu_singh.07?igsh=bjhndjl4bHB2MTVx`
    - CTA button: `"HIRE / CONTACT"` (opens `ContactModal3D`)
  - **Mobile & Tablet Toggle (`lg:hidden flex items-center`)**: Menu toggle button (`aria-expanded={isOpen}`, `aria-label="Toggle Navigation Console"`).
- **Mobile & Tablet Drawer (`.mobile-nav-panel lg:hidden`)**:
  - Header bar: `"NAV CONSOLE // SECTOR 08"` | `"ONLINE"`
  - Vertical stack of the 5 `NAV_MAPPING` links
  - Centered row of GitHub, LinkedIn, Instagram links
  - Full-width CTA button: `"GET IN TOUCH"` (closes drawer & opens `ContactModal3D`)
- **Placeholder Check**: Zero `href="#"` links.

### 2. Modal: `ContactModal3D` (`src/components/ContactModal3D.jsx`, Portal to `document.body`)
- **Trigger**: `"HIRE / CONTACT"` or `"GET IN TOUCH"` in `Header.jsx`.
- **Layout**: Fixed centered backdrop (`z-[9999]`, `max-w-md`), `pointer-events-none` R3F `<Canvas>` (`ModalSphere`) behind form.
- **Visible Text & Form**:
  - Badge: `"COMMUNICATION BEACON // UPLINK"`
  - `h2`: `"Get In Touch"`
  - Close button (`FiX`, `aria-label="Close transmission console"`)
  - Form (`@emailjs/browser`):
    - Label `"YOUR NAME"` (`input[name="user_name"]`, required, placeholder `"Your Name"`)
    - Label `"YOUR EMAIL"` (`input[type="email"][name="user_email"]`, required, placeholder `"you@company.com"`)
    - Label `"MESSAGE"` (`textarea[name="message"]`, 4 rows, required, placeholder `"Share a role, project collaboration, or inquiry..."`)
    - Submit button: `"SEND MESSAGE"` (submitting: `"SENDING MESSAGE..."`)
  - Success state (`isSent`): `"TRANSMISSION DISPATCHED"` / `"Signal acknowledged by sector MIHIR-01. Response frequency will open shortly!"` (auto-closes after `1800ms`).
- **Interactive**: Backdrop click & `Escape` close modal; locks `document.body.style.overflow = "hidden"`.

### 3. Hero Section (`#home` — `src/features/home/HeroSection.jsx`)
- **Placement**: First section in `<main>`, `min-h-[100dvh]`, centered flex column (`pt-28 pb-16 px-4 sm:px-6 lg:px-12`).
- **Layout**: Single centered glassmorphic card (`max-w-4xl`, `p-6 sm:p-10 md:p-12`, `rounded-3xl`).
- **Visible Content (top to bottom)**:
  1. Top HUD bar: pulsing dot + `"PORTFOLIO // FULL-STACK & AI SYSTEMS"` (left), `"OPEN TO ROLES · REMOTE / RELOCATION"` (`hidden sm:inline-block`, right).
  2. Status pill: `"● AVAILABLE FOR FULL-STACK, BACKEND & AI ENGINEER ROLES"`.
  3. `h1`: `"Mihir Singh Netam"`.
  4. `h2` (typewriter loop cycling 3 titles):
     - `"Full-Stack Developer · Java & React"`
     - `"Backend & API Systems Engineer"`
     - `"AI Agent & Automation Builder"`
  5. Bio paragraphs (`font-sans`, 2 paragraphs):
     - `"I build production full-stack web applications, low-latency REST/event-driven APIs, and AI agent platforms using Java, Spring Boot, React, Next.js, Node.js, and PostgreSQL."`
     - `"Experienced in shipping modular ERP/CRM systems, RAG & tool-calling workflows, and containerized cloud deployments."`
  6. CTAs (`flex-wrap justify-center gap-4`):
     - `"View Projects"` (`href="#project"`)
     - `"Contact Me"` (`href="#contact"`)
  7. Bottom bar: `"JAVA · REACT · NODE · POSTGRES"`, `"READY TO SHIP"` (pulsing), `"B.TECH CSE · PG-DAC"`.

### 4. About & Experience Section (`#about` — `src/features/home/AboutSection.jsx`)
- **Placement**: Second section (`min-h-screen`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: `max-w-7xl` 2-column grid (`grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`).
- **Left Column**:
  1. Badge: `"PLANETARY PROFILE // MIHIR-01"`
  2. `h2`: `"Inside The Core Architecture"`
  3. 2-column Metrics Grid:
     - `CLASSIFICATION:` `"Full-Stack Engineering System"`
     - `CURRENT STATUS:` `"Open to Full-Time Roles (Immediate)"`
  4. Bio paragraphs (2): highlights `"Full-Stack Architect"`.
  5. Download CTA (`href="/MIHIR.pdf"`, `download="MIHIR.pdf"`, `target="_blank"`): `"[ ACCESS DOSSIER // TECHNICAL CV ]"`.
  6. Experience Timeline (`// MISSION LOGS & ORBITAL DEPLOYMENTS` | `VERIFIED RECORDS`):
     - Card 1: `"Full-Stack Developer"` — `"Botivate Services LLP · Raipur"` — `"Jul 2026 – Oct 2026"`
     - Card 2: `"Backend Developer Intern"` — `"Botivate Services LLP · Raipur"` — `"Feb 2026 – Jun 2026"`
- **Right Column (`max-w-[480px]`)**:
  1. Header: `"VIEWPORT // BIOMETRIC SENSOR"` | `"ACTIVE SCAN"`
  2. Portrait (`Me.webp`, `aspect-[4/5]`, `width={600} height={750}`) with corner overlays `"┌ ENTITY: MIHIR-01"` and `"SECTOR: 08-M ┘"`.
  3. Footer (`// UPLINK FREQUENCIES:`): 3 working links (`target="_blank"`, `rel="noopener noreferrer"`):
     - GitHub (`https://github.com/Mihu008/Mihu008`)
     - LinkedIn (`https://linkedin.com/in/mihirnetam-08m`)
     - Instagram (`https://instagram.com/mihu_singh.07?igsh=bjhndjl4bHB2MTVx`)
- **Placeholder Check**: Dead `href="#"` Twitter/X link removed; zero `href="#"` links remain.

### 5. Projects, Competencies & Tech Stack Section (`#project` — `src/features/project/ProjectSection.jsx`)
- **Placement**: Third section (`min-h-screen`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: `max-w-7xl` vertical stack of 3 subsections:
  1. **Header & Featured Engineering Projects**:
     - Badge: `"SELECTED WORK // PRODUCTION & ARCHITECTURE"`
     - `h2`: `"Featured Engineering Projects"`
     - Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8`
     - 4 Project Cards (each with top-left `PROJECT-0{id}` tag, WebP image, title, `DEPLOYED`/`INTERNAL` label, sans-serif description, monospace `highlight` note with left cyan border, tech tags, and always-visible action footer):
       1. **Nexus AI** (`DEPLOYED`): `nexus.webp`; highlight: `"Architecture: pgvector RAG memory, multi-step tool routing & Dockerized services"`; tags: `React`, `Java`, `PostgreSQL`, `Docker`; footer: `Live Demo` (`https://nexus-ai-mihu.vercel.app/`) + `Source Code` (`https://github.com/Mihu008/nexus-frontend`).
       2. **Orbia ERP** (`DEPLOYED`): `orbia.webp`; highlight: `"Architecture: JWT/RBAC auth, modular REST APIs & transactional PostgreSQL sync"`; tags: `React`, `Express`, `PostgreSQL`, `JWT`; footer: `Live Demo` (`https://orbia-f-v2.vercel.app`) + `Source Code` (`https://github.com/Mihu008/orbia-f-v2`).
       3. **WhatsApp CRM App** (`INTERNAL`): `whatsapp.webp`; description covers WebSocket instant chat, RBAC, and automated workflow triggers; highlight: `"Architecture: Bidirectional WebSocket events, RBAC permissions & automated triggers"`; tags: `React`, `Node.js`, `WebSockets`, `MongoDB`; footer: `Internal Production Module` badge (no broken `#` links rendered).
       4. **NovaQuery - AI SQL Studio** (`DEPLOYED`): `novaquery.webp`; highlight: `"Architecture: Interactive schema visualization, EXPLAIN analysis & AI SQL generation"`; tags: `Next.js`, `Node.js`, `PostgreSQL`, `TypeScript`, `Tailwind`; footer: `Live Demo` (`https://nova-query.vercel.app/`) + `Source Code` (`https://github.com/Mihu008/nova-query`).
  2. **Engineering Subsystems (Competencies)** (`mt-24`, `p-8 sm:p-12`):
     - Badge: `"ENGINEERING SUBSYSTEMS & ARCHITECTURAL CAPABILITIES"`
     - 3 `h3` groups (`SUBSYSTEM 01` 6 items, `SUBSYSTEM 02` 6 items, `SUBSYSTEM 03` 5 items) in `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`.
  3. **Technology Stack (No Percentages)** (`mt-20`):
     - Badge: `"TECHNOLOGY STACK // PRODUCTION TOOLING"`
     - 3 categorized groups (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4`), each with category heading and tier pill:
       - `// Backend & Databases` (`Core Stack`): Java, Spring Boot, Node.js, PostgreSQL, MongoDB, MySQL, Supabase
       - `// Frontend & UI` (`Production`): React, Next.js, TypeScript, JavaScript, Tailwind CSS, Three.js, Framer Motion
       - `// DevOps, Cloud & Tools` (`Cloud & Tools`): Docker, AWS, Vercel, Render, GitHub, Postman

### 6. Credentials & Extracurriculars Section (`#certificates` — `src/features/certificates/CertificatesSection.jsx`)
- **Placement**: Fourth section (`min-h-[70vh]`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: `max-w-7xl` vertical stack of 2 interactive `<button type="button">` card grids + portal lightbox modal (`selectedCert`):
  1. **Academic & Technical Credentials**:
     - Badge: `"VERIFIED CREDENTIALS // ACADEMIC & TECHNICAL"`
     - `h2`: `"Credentials & Certifications"`
     - Grid: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 xl:gap-6 mb-24`
     - 5 cards (`CRED-001`–`CRED-005`, `aspect-[4/3]`, full untruncated titles, hover overlay `"Click to inspect"`):
       1. `"Full-Stack Developer Internship"` — `"Botivate Services LLP"` (`internship.webp`)
       2. `"Java + Springboot Masterclass"` — `"Udemy"` (`Mastering Java + SpringBoot.webp`)
       3. `"Full Stack Developer"` — `"CDAC Hyderabad"` (`cdac.webp`)
       4. `"Foundational C# with Microsoft"` — `"FreeCodeCamp"` (`Foundational CSharp with Microsoft.webp`)
       5. `"Computer Science Engineering"` — `"Bhilai Institute of Technology Durg"` (`btech.webp`)
  2. **Extracurricular Activities**:
     - Badge: `"EXPEDITION LOGS & CULTURAL ENDEAVORS"`
     - `h2`: `"Expedition & Leadership"`
     - Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto`
     - 3 cards (`EXPEDITION-01`–`EXPEDITION-03`, `aspect-[16/10]`, hover overlay `"Click to inspect"`):
       1. `"TEDx Performer & Cultural Lead"` — `"TEDxBITDurg"` (`TedxBITD.webp`)
       2. `"OJAS Dance Winner & Team Lead"` — `"BIT Durg - OJAS Fest"` (`ojas.webp`)
       3. `"Starlight Performer & Volunteer"` — `"BIT Durg - Starlight"` (`starlight.webp`)
- **Lightbox Modal (`selectedCert`)**: Rendered via `createPortal(..., document.body)` at `z-[9999]` with `role="dialog"`, `aria-modal="true"`, header (`code // issuer` + `title` + `FiX` close button), `max-h-[70vh] object-contain` image, optional description footer, backdrop click close, `Escape` key close, and `document.body.style.overflow = "hidden"`.

### 7. Contact Section (`#contact` — `src/features/contact/ContactSection.jsx`)
- **Placement**: Fifth section (`min-h-[60vh]`, `py-24 lg:px-24 md:px-10 px-4`).
- **Layout**: Centered `max-w-4xl` header + `max-w-xl` glassmorphic card (`p-8 sm:p-12`).
- **Visible Content**:
  - Badge: `"SUB-SPACE TRANSMISSION // FREQUENCY OPEN"`
  - `h2`: `"Establish Transmission"`
  - Console header: `"CHANNEL ID // COMM-SEC-08"` | `"AWAITING UPLINK"`
  - 5 list rows:
    1. `TARGET ROLES`: `"Full-Stack / Backend / AI Engineer (0–2 YOE)"` (static text)
    2. `SECTOR COORDINATES`: `"Rajnandgaon, Chhattisgarh, India"` (static text)
    3. `LANGUAGE`: `"English, Hindi"` (static text)
    4. `DIRECT TRANSMISSION`: `mailto:${VITE_EMAIL}` anchor when `VITE_EMAIL` is defined; static fallback `"Email available via contact form"` otherwise.
    5. `VOICE FREQUENCY`: `tel:${VITE_PHONE.replace(/\s+/g, "")}` anchor when `VITE_PHONE` is defined; static fallback `"Available upon request"` otherwise.

### 8. Footer & Floating Controls
- **Footer (`src/features/navigation/Footer.jsx`)**:
  - `<footer>` with `relative z-10 border-t border-cyan-500/20 bg-slate-950/75 backdrop-blur-xl`.
  - Layout: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6`.
  - Content: Brand `"MIHIR SINGH NETAM"` + `"Full-Stack Developer · Backend & AI Systems"`, 5 smooth-scroll nav links (`Home`, `About`, `Projects`, `Credentials`, `Contact`), 3 social icon links (GitHub, LinkedIn, Instagram), and bottom copyright bar `"© {new Date().getFullYear()} Mihir Singh Netam. All rights reserved."`.
- **ScrollToTop (`src/features/navigation/ScrollToTop.jsx`)**: Fixed `bottom-8 right-8 z-50` button, visible when `window.scrollY > 300`, scrolls smoothly to top.

---

## 4. Motion, Media & Responsiveness Details

- **Scroll Behavior**:
  - `html` has `scroll-behavior: auto`; `section[id], .section-scroll-anchor` uses `scroll-margin-top: 5.5rem`.
  - `scrollToSection.js` uses `HEADER_OFFSET = 88` and `window.scrollTo({ top, behavior: "smooth" })`.
  - `GlobalBackground3D.jsx` maps scroll ratio (`0`–`1`) to `ScrollSceneRig` 3D position/rotation via `THREE.MathUtils.lerp`.
- **Loader Timing & Controls (`InitialLoader3D.jsx`)**:
  - Entrance timeline: `0.25s`–`0.45s` staggered HUD tweens; progress counter `0` → `100` runs `0.9s` (`ease: "power2.out"`); exit timeline runs `0.2s` HUD fade-up + `0.35s` loader fade/scale (`1.06`) without blur.
  - Dismissible anytime via `"Skip"` button or `Escape` key (`dismissLoader()` kills GSAP tweens on `loaderRef` and `hudWrapperRef` and sets `isLoading` to `false`).
- **Canvas `dpr`, Pause & Visibility Handling**:
  - `GlobalBackground3D.jsx`: `<Canvas frameloop={isTabVisible ? "always" : "never"} dpr={[1, 1.5]} ...>`. Listens to `document` `visibilitychange` (`!document.hidden`) to pause WebGL rendering when the tab is backgrounded. Mobile counts (`window.innerWidth < 768`): `FarSpaceStars` `350` (desktop `1200`), `Particles` `60` (desktop `220`), `NeuralSphere` `nodeCount={140}` (which `NeuralSphere` scales by `0.6` → `84` nodes; desktop `180`).
  - `InitialLoader3D.jsx`: `<Canvas>` uses default `dpr` and `fov: 48` while mounted.
  - `ContactModal3D.jsx`: `<Canvas>` uses default `dpr` and `fov: 50` while modal is open.
- **Entrance & Scroll Animation Durations and Delays**:
  - `src/index.css`:
    - `.hero-fade-up`: `0.55s ease forwards`, `.hero-delay-1`: `0.1s`, `.hero-delay-2`: `0.2s`.
    - `.header-animate-in`: `0.7s ease forwards`, `.header-delay-nav`: `0.1s`, `.header-delay-social`: `0.18s`, `.header-delay-cta`: `0.25s`.
  - `Reveal.jsx`: `IntersectionObserver` (`threshold: 0.12`, `rootMargin: "0px 0px -8% 0px"`), default `duration = 450`ms, `OFFSET` = `18px` (`up`/`down`/`left`/`right`), staggered `delay` props (`index * 80` on Project & Certificate cards; `120` on About portrait & Contact card).
  - `LazySection.jsx`: `useInView` with `rootMargin: "400px 0px"`.
  - `@media (prefers-reduced-motion: reduce)`: forces `0.01ms !important` CSS durations; disables `GlobalBackground3D` and bypasses `Reveal` hidden state.
- **Image & Lightbox Behavior**:
  - WebP images in `src/assets/optimized/` use `loading="lazy"`, `decoding="async"`, and explicit `width`/`height`. `Header.jsx` uses `src/assets/LOGO.png`.
  - `CertificatesSection.jsx` opens clicked cards in a portal lightbox (`max-h-[70vh] w-auto object-contain`) with `Escape` and backdrop dismissal.
- **Breakpoints & Truncation**:
  - `Header.jsx`: desktop nav `lg:flex hidden`; status/social/CTA `md:flex hidden`; mobile/tablet toggle & drawer `lg:hidden` (covering `360px`–`1023px`).
  - `HeroSection.jsx`: coordinates `hidden sm:inline-block`; heading `text-4xl sm:text-6xl lg:text-7xl`.
  - `AboutSection.jsx`: `grid-cols-1 lg:grid-cols-2`; padding `px-4 md:px-10 lg:px-24`.
  - `ProjectSection.jsx`: projects `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`; competencies `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`; tech stack `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7`.
  - `CertificatesSection.jsx`: academic `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5`; extracurricular `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`. Zero `line-clamp-*` classes remain anywhere in `src/`.
  - `Footer.jsx`: `flex-col md:flex-row`.

---

## 5. Key Code Excerpts

### `src/App.jsx`

```jsx
import { lazy, Suspense } from "react"
import Header from "./features/navigation/Header"
import Footer from "./features/navigation/Footer"
import ScrollToTop from "./features/navigation/ScrollToTop"
import LazySection from "./components/LazySection"
import HashScrollHandler from "./components/HashScrollHandler"
import GlobalBackground3D from "./components/GlobalBackground3D"
import InitialLoader3D from "./components/InitialLoader3D"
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
      <Footer />
      <ScrollToTop />
    </SectionMountProvider>
  )
}
```

### `src/features/navigation/Header.jsx`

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
  { id: "project", label: "03 // PROJECTS", name: "Projects" },
  { id: "certificates", label: "04 // CREDENTIALS", name: "Credentials" },
  { id: "contact", label: "05 // CONTACT", name: "Contact" },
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
            HIRE / CONTACT
          </button>
        </div>

        {/* Mobile & Tablet Toggle Button */}
        <div className="lg:hidden flex items-center">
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

      {/* Mobile & Tablet Navigation Console Drawer */}
      <div
        className="mobile-nav-panel lg:hidden backdrop-blur-2xl bg-slate-950/95 border-b border-cyan-500/25 px-6 py-6 space-y-6"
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
            GET IN TOUCH
          </button>
        </div>
      </div>

      <ContactModal3D isOpen={contactFormOpen} onClose={closeContactForm} />
    </header>
  );
};

export default Header;
```

### `src/features/navigation/Footer.jsx`

```jsx
import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import { useNavScroll } from "../../hooks/useNavScroll";

const FOOTER_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "project", label: "Projects" },
  { id: "certificates", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

const Footer = () => {
  const { navigateToSection, prefetchOnHover } = useNavScroll();

  return (
    <footer className="relative z-10 border-t border-cyan-500/20 bg-slate-950/75 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-sm font-extrabold font-mono tracking-wider text-white">
            MIHIR SINGH NETAM
          </span>
          <span className="text-xs font-mono text-cyan-400/75">
            Full-Stack Developer · Backend &amp; AI Systems
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => navigateToSection(e, link.id)}
              onMouseEnter={() => prefetchOnHover(link.id)}
              onFocus={() => prefetchOnHover(link.id)}
              className="text-xs sm:text-sm font-mono text-gray-300 hover:text-cyan-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Mihu008/Mihu008"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-gray-300 hover:text-cyan-300 hover:border-cyan-300 transition-colors"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/mihirnetam-08m"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-gray-300 hover:text-cyan-300 hover:border-cyan-300 transition-colors"
          >
            <FiLinkedin className="w-4 h-4" />
          </a>
          <a
            href="https://instagram.com/mihu_singh.07?igsh=bjhndjl4bHB2MTVx"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-gray-300 hover:text-cyan-300 hover:border-cyan-300 transition-colors"
          >
            <FiInstagram className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-cyan-500/10 py-4 px-4 text-center text-[11px] font-mono text-gray-400">
        © {new Date().getFullYear()} Mihir Singh Netam. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
```

### `src/features/home/HeroSection.jsx`

```jsx
import { useState, useEffect } from "react";
import { useNavScroll } from "../../hooks/useNavScroll";

const TITLES = [
  "Full-Stack Developer · Java & React",
  "Backend & API Systems Engineer",
  "AI Agent & Automation Builder"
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
              <span className="tracking-widest uppercase">PORTFOLIO // FULL-STACK & AI SYSTEMS</span>
            </div>
            <span className="hidden sm:inline-block tracking-wider text-gray-400/80">
              OPEN TO ROLES · REMOTE / RELOCATION
            </span>
          </div>

          {/* Status Capsule */}
          <div className="hero-fade-up hero-delay-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono mb-6 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
            <span className="text-cyan-400 font-bold">●</span>
            <span>AVAILABLE FOR FULL-STACK, BACKEND & AI ENGINEER ROLES</span>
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
          <div className="hero-fade-up hero-delay-2 font-sans max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-gray-300/90 flex flex-col gap-4 mb-8">
            <p>
              I build production full-stack web applications, low-latency REST/event-driven APIs, and AI agent platforms using Java, Spring Boot, React, Next.js, Node.js, and PostgreSQL.
            </p>
            <p className="text-gray-400 text-xs sm:text-sm">
              Experienced in shipping modular ERP/CRM systems, RAG &amp; tool-calling workflows, and containerized cloud deployments.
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
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => navigateToSection(e, "contact")}
              onMouseEnter={() => prefetchOnHover("contact")}
              onFocus={() => prefetchOnHover("contact")}
              className="px-7 py-3.5 rounded-xl bg-slate-950/80 hover:bg-slate-900/90 border border-cyan-400/40 hover:border-cyan-300 text-cyan-200 font-bold font-mono text-xs sm:text-sm tracking-wider transition-all duration-300 backdrop-blur-md hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:-translate-y-0.5"
            >
              Contact Me
            </a>
          </div>

          {/* Bottom telemetry indicators */}
          <div className="w-full flex items-center justify-between pt-6 mt-8 border-t border-cyan-500/15 text-[10px] font-mono text-cyan-400/60">
            <span>JAVA · REACT · NODE · POSTGRES</span>
            <span className="animate-pulse text-cyan-300">READY TO SHIP</span>
            <span>B.TECH CSE · PG-DAC</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
```

### `src/features/project/ProjectSection.jsx` (327 lines; full structure + exact JSX blocks)

```jsx
// Lines 1-113: Icon/image imports, `projects` (4 items), `techCategories` (3 categories / 20 items)
// Lines 115-218: Section Header & Project Cards Grid
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {projects.map((project, index) => {
            const isInternal = project.liveLink === "#" && project.githubLink === "#";

            return (
              <Reveal key={project.id} delay={index * 80} className="h-full">
                <article className="h-full backdrop-blur-xl bg-slate-950/50 border border-cyan-500/25 rounded-2xl flex flex-col group hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(34,211,238,0.22)] transition-all duration-300 overflow-hidden">
                  {/* Image Container */}
                  <div className="w-full h-48 sm:h-52 relative overflow-hidden bg-slate-900/80">
                    <div className="absolute top-2 left-3 z-10 px-2 py-0.5 rounded bg-slate-950/80 border border-cyan-500/25 text-[10px] font-mono text-cyan-300 tracking-wider">
                      PROJECT-0{project.id}
                    </div>

                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full ${project.objectFit || "object-cover"} transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100`}
                      loading="lazy"
                      decoding="async"
                      width={480}
                      height={320}
                    />
                  </div>

                  {/* Card Details */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-white text-lg font-bold group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-[10px] font-mono text-cyan-400/80 uppercase shrink-0">
                        {isInternal ? "INTERNAL" : "DEPLOYED"}
                      </span>
                    </div>

                    <p className="text-gray-300/90 font-sans text-xs sm:text-sm leading-relaxed mb-3">
                      {project.description}
                    </p>

                    <p className="text-cyan-200/80 font-mono text-[11px] leading-relaxed mb-4 pl-2.5 border-l-2 border-cyan-400/40 flex-grow">
                      {project.highlight}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-cyan-500/20">
                      {project.tags.map((tag, tagIdx) => (
                        <span
                          key={`${project.id}-${tag}-${tagIdx}`}
                          className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Always-Visible Action Footer */}
                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-3 border-t border-cyan-500/15">
                      {project.liveLink !== "#" && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/30 border border-cyan-400/35 hover:border-cyan-300 text-cyan-200 hover:text-white font-mono text-xs font-semibold transition-all duration-200"
                        >
                          <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubLink !== "#" && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-cyan-500/25 hover:border-cyan-400/50 text-gray-200 hover:text-cyan-200 font-mono text-xs font-semibold transition-all duration-200"
                        >
                          <FiGithub className="w-3.5 h-3.5 shrink-0" />
                          <span>Source Code</span>
                        </a>
                      )}
                      {isInternal && (
                        <span className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/80 border border-cyan-500/25 text-cyan-300/90 font-mono text-xs">
                          <FiShield className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                          <span>Internal Production Module</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

// Lines 220-285: Engineering Subsystems (3 subsystem groups, `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
// Lines 287-325: Technology Stack Categorized Matrix
          <div className="w-full space-y-10">
            {techCategories.map((group) => (
              <div key={group.category} className="w-full">
                <div className="flex items-center justify-between mb-4 px-1">
                  <h3 className="text-white font-mono text-sm sm:text-base font-bold tracking-wider uppercase">
                    // {group.category}
                  </h3>
                  <span className="text-[11px] font-mono text-cyan-300/90 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/25">
                    {group.tier}
                  </span>
                </div>

                <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="backdrop-blur-xl bg-slate-950/50 border border-cyan-500/20 rounded-2xl p-4 flex flex-col items-center justify-between gap-3 group hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-all duration-300"
                    >
                      <div className="flex justify-center items-center pt-2">
                        <tech.icon
                          className="w-10 h-10 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                          style={{ color: tech.color }}
                        />
                      </div>
                      <span className="text-gray-200 font-mono text-xs font-semibold text-center">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
```

### `src/index.css` (255 lines; full structure & key blocks)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: auto;
}

section[id],
.section-scroll-anchor {
  scroll-margin-top: 5.5rem;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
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

/* .hud-panel, .hud-tag, .hud-beacon, @keyframes beacon-pulse */

@keyframes hero-fade-up {
  from { opacity: 0; transform: translateY(48px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero-fade-up {
  animation: hero-fade-up 0.55s ease forwards;
  opacity: 0;
}

.hero-delay-1 { animation-delay: 0.1s; }
.hero-delay-2 { animation-delay: 0.2s; }

@keyframes header-fade-down {
  from { opacity: 0; transform: translateY(-24px); }
  to { opacity: 1; transform: translateY(0); }
}

.header-animate-in {
  animation: header-fade-down 0.7s ease forwards;
  opacity: 0;
}

.header-delay-nav { animation-delay: 0.1s; }
.header-delay-social { animation-delay: 0.18s; }
.header-delay-cta { animation-delay: 0.25s; }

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
