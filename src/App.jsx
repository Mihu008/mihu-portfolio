import { lazy, Suspense, useState } from "react"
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
  const [loaderDone, setLoaderDone] = useState(false);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <SectionMountProvider>
      <InitialLoader3D onComplete={() => setLoaderDone(true)} />
      <HashScrollHandler />
      {/* Global Continuous Three.js 3D Background */}
      {(loaderDone || prefersReducedMotion) && <GlobalBackground3D />}
      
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
