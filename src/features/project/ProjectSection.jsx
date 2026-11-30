import { FiGithub, FiExternalLink, FiShield } from "react-icons/fi";
import { FaJava, FaReact, FaNodeJs, FaDocker, FaGithub, FaAws } from "react-icons/fa6";
import { TbBrandFramerMotion } from "react-icons/tb";
import {
  SiJavascript,
  SiPostgresql,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiNextdotjs,
  SiThreedotjs,
  SiTailwindcss,
  SiTypescript,
  SiSupabase,
  SiVercel,
  SiRender,
} from "react-icons/si";
import Reveal from "../../components/Reveal";
import orbiaImg from "../../assets/optimized/orbia.webp";
import novaqueryImg from "../../assets/optimized/novaquery.webp";
import nexusImg from "../../assets/optimized/nexus.webp";
import whatsappImg from "../../assets/optimized/whatsapp.webp";

const projects = [
  {
    id: 1,
    title: "Nexus AI",
    description:
      "AI orchestration platform enabling autonomous agents, contextual memory, and extensible tool-calling pipelines.",
    highlight: "Architecture: pgvector RAG memory, multi-step tool routing & Dockerized services",
    image: nexusImg,
    liveLink: "https://nexus-ai-mihu.vercel.app/",
    githubLink: "https://github.com/Mihu008/nexus-frontend",
    tags: ["React", "Java", "PostgreSQL", "Docker"],
    objectFit: "object-cover object-left-top",
  },
  {
    id: 2,
    title: "Orbia ERP",
    description:
      "Enterprise integration platform consolidating fragmented workflows into a synchronized core for real-time operations.",
    highlight: "Architecture: JWT/RBAC auth, modular REST APIs & transactional PostgreSQL sync",
    image: orbiaImg,
    liveLink: "https://orbia-f-v2.vercel.app",
    githubLink: "https://github.com/Mihu008/orbia-f-v2",
    tags: ["React", "Express", "PostgreSQL", "JWT"],
  },
  {
    id: 3,
    title: "WhatsApp CRM App",
    description:
      "Real-time CRM messaging platform featuring WebSocket-based instant chat, role-based access control, and automated workflow triggers.",
    highlight: "Architecture: Bidirectional WebSocket events, RBAC permissions & automated triggers",
    image: whatsappImg,
    liveLink: "#",
    githubLink: "#",
    tags: ["React", "Node.js", "WebSockets", "MongoDB"],
  },
  {
    id: 4,
    title: "NovaQuery - AI SQL Studio",
    description:
      "Modern PostgreSQL workspace combining a SQL IDE with intelligent schema exploration, query optimization, and AI-assisted development.",
    highlight: "Architecture: Interactive schema visualization, EXPLAIN analysis & AI SQL generation",
    image: novaqueryImg,
    liveLink: "https://nova-query.vercel.app/",
    githubLink: "https://github.com/Mihu008/nova-query",
    tags: ["Next.js", "Node.js", "PostgreSQL", "TypeScript", "Tailwind"],
  },
];

const techCategories = [
  {
    category: "Backend & Databases",
    tier: "Core Stack",
    items: [
      { name: "Java", icon: FaJava, color: "#f89820" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "Supabase", icon: SiSupabase, color: "#3ecf8e" },
    ],
  },
  {
    category: "Frontend & UI",
    tier: "Production",
    items: [
      { name: "React", icon: FaReact, color: "#61dafb" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
      { name: "Three.js", icon: SiThreedotjs, color: "#38bdf8" },
      { name: "Framer Motion", icon: TbBrandFramerMotion, color: "#f43f5e" },
    ],
  },
  {
    category: "DevOps, Cloud & Tools",
    tier: "Cloud & Tools",
    items: [
      { name: "Docker", icon: FaDocker, color: "#2496ed" },
      { name: "AWS", icon: FaAws, color: "#ff9900" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
      { name: "Render", icon: SiRender, color: "#46e3b7" },
      { name: "GitHub", icon: FaGithub, color: "#ffffff" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
    ],
  },
];

const ProjectSection = () => {
  return (
    <section
      id="project"
      className="min-h-screen py-24 lg:px-24 md:px-10 px-4 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Header: Mission Catalog */}
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono mb-4 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>SELECTED WORK // PRODUCTION &amp; ARCHITECTURE</span>
          </div>
          <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.08] tracking-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-white via-cyan-100 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(34,211,238,0.25)]">
              Engineering Projects
            </span>
          </h2>
        </Reveal>

        {/* Project Cards Grid */}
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

        {/* Competencies Section: Engineering Subsystems */}
        <Reveal className="w-full mt-24 backdrop-blur-xl bg-slate-950/50 border border-cyan-500/25 rounded-3xl p-8 sm:p-12 shadow-[0_0_60px_rgba(5,8,22,0.7),inset_0_0_20px_rgba(34,211,238,0.03)] flex flex-col gap-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono w-fit">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>ENGINEERING SUBSYSTEMS &amp; ARCHITECTURAL CAPABILITIES</span>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-cyan-300">
              SUBSYSTEM 01 // Core Propulsion &amp; Back-End Architecture
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-300 font-mono text-sm leading-relaxed">
              {[
                "RESTful & GraphQL API Architecture",
                "Microservices Orchestration & Event Systems",
                "Database Optimization & Distributed Caching",
                "Scalable System Design & Low-Latency Engines",
                "Security Compliance (OAuth2, JWT, Spring Security)",
                "Deployment & CI/CD Pipeline Setup",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-cyan-500/15 hover:border-cyan-400/35 transition-colors"
                >
                  <span className="text-cyan-400 font-bold">›</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-cyan-300">
              SUBSYSTEM 02 // Guidance Systems &amp; Front-End Engineering
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-300 font-mono text-sm leading-relaxed">
              {[
                "Modern JavaScript (ES6+) & React Patterns",
                "Reusable Component Systems",
                "Responsive UI Animations & Interactions",
                "Core Web Vitals & Frontend Performance",
                "State Management (Zustand/Redux)",
                "Cross-Browser Compatibility",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-cyan-500/15 hover:border-cyan-400/35 transition-colors"
                >
                  <span className="text-cyan-400 font-bold">›</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-cyan-300">
              SUBSYSTEM 03 // Structural Reliability &amp; Cloud Operations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-300 font-mono text-sm leading-relaxed">
              {[
                "Figma → Code Design Systems",
                "SOLID Principles & Clean Architecture",
                "Server-Side Rendering & Edge Computing",
                "Docker Containerization & Cloud Deployment",
                "Automated Testing & CI/CD Workflows",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-cyan-500/15 hover:border-cyan-400/35 transition-colors"
                >
                  <span className="text-cyan-400 font-bold">›</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Technology Stack Categorized Matrix */}
        <Reveal className="w-full mt-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono mb-10 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>TECHNOLOGY STACK // PRODUCTION TOOLING</span>
          </div>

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
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectSection;
