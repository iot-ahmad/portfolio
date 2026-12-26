import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      // Blur-to-Sharp kinetic headline reveal
      gsap.fromTo(
        ".manifesto__statement .mask-line > span",
        { yPercent: 105, opacity: 0, filter: "blur(14px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.05,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".manifesto__statement", start: "top 86%", once: true },
        }
      );

      gsap.fromTo(
        ".manifesto__panel",
        { opacity: 0, scale: 0.9, filter: "blur(12px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.0,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".manifesto__panel", start: "top 86%", once: true },
        }
      );

      gsap.fromTo(
        ".manifesto__body",
        { opacity: 0, y: 24, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".manifesto__body", start: "top 88%", once: true },
        }
      );

      // Cinematic scrubbed parallax depth between portrait and statement
      gsap.fromTo(
        ".manifesto__panel",
        { y: 34 },
        {
          y: -34,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifesto",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section manifesto container-x" ref={root}>
      <div className="manifesto__grid">
        <div className="manifesto__left">
          <h2 className="manifesto__statement">
            <span className="mask-line">
              <span>I BUILD</span>
            </span>
            <span className="mask-line">
              <span>IDEAS INTO</span>
            </span>
            <span className="mask-line">
              <span className="lime">REALITY.</span>
            </span>
          </h2>
        </div>

        <div className="manifesto__right">
          <figure className="manifesto__panel">
            <img src="/img/ahmad-avatar.jpeg" alt="Ahmad Al-Batayneh" loading="lazy" />
          </figure>
          <p className="manifesto__body">
            {PROFILE.manifesto}
          </p>
        </div>
      </div>
    </section>
  );
}
