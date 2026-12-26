import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Hero from "@/sections/Hero";
import Manifesto from "@/sections/Manifesto";
import Works from "@/sections/Works";
import Capabilities from "@/sections/Capabilities";
import About from "@/sections/About";
import Credentials from "@/sections/Credentials";
import Contact from "@/sections/Contact";
import { NAV, PROFILE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = ["works", "capabilities", "about", "credentials", "contact"];
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(`#${id}`);
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
      );
      io.observe(el);
      observers.push(io);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((io) => io.disconnect());
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__inner">
        <a className="site-header__logo" href="#top" aria-label="Back to top">
          <span>
            A<em>B</em>
          </span>
        </a>

        <nav className="site-header__right" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              className={`mono link-underline ${activeSection === item.href ? "is-current" : ""}`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mono link-underline"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            className="mono link-underline"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

function ScrollProgressRail() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fillRef.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cinema-progress" aria-hidden="true">
      <div ref={fillRef} className="cinema-progress__fill" />
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  // keep animations on wall-clock time even on very slow devices
  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
  }, []);

  return (
    <>
      <div className="cinema-grain" aria-hidden="true" />
      <ScrollProgressRail />
      <Loader onDone={() => setLoaded(true)} />
      <Cursor />
      <Header />
      <main>
        <Hero start={loaded} />
        <Manifesto />
        <Works />
        <Capabilities />
        <About />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
