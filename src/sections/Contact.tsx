import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact .section__head",
        { opacity: 0, y: 20, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.85,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".contact .section__head", start: "top 88%", once: true },
        }
      );
      gsap.fromTo(
        ".contact__title .mask-line > span",
        { yPercent: 105, opacity: 0, filter: "blur(16px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.05,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".contact__title", start: "top 84%", once: true },
        }
      );
      gsap.fromTo(
        ".contact__sub, .contact__cta, .footer__marquee, .footer__bottom",
        { opacity: 0, y: 26, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: 0.09,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".contact", start: "top 76%", once: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const marqueeItems = Array.from({ length: 6 });

  return (
    <div ref={root}>
      <section className="section contact container-x" id="contact">
        <div className="section__head">
          <h2 className="section__title">Contact</h2>
        </div>

        <h2 className="contact__title">
          <span className="mask-line">
            <span>Let&rsquo;s build</span>
          </span>
          <span className="mask-line">
            <span>
              <span className="lime">something.</span>
            </span>
          </span>
        </h2>

        <p className="contact__sub">
          Open to collaborations, ideas and interesting challenges.
        </p>

        <div className="contact__cta">
          <a className="text-cta" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 13 13 3M5.5 3H13v7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <div className="contact__socials" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
            <a
              className="mono contact__social-pill"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="mono contact__social-pill"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="mono contact__social-pill"
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer__marquee" aria-hidden="true">
          <div className="footer__marquee-track">
            {[...marqueeItems, ...marqueeItems].map((_, i) => (
              <span key={i}>
                Ahmad Al-Batayneh — <em>Think · Build · Explore</em>
              </span>
            ))}
          </div>
        </div>
        <div className="footer__bottom container-x mono">
          <span>© {PROFILE.year} {PROFILE.name}</span>
          <span>{PROFILE.roles}</span>
          <a className="link-underline" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
