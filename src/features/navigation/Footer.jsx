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
