import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE, STATS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about .section__head",
        { opacity: 0, y: 24, filter: "blur(12px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".about .section__head", start: "top 88%", once: true },
        }
      );

      gsap.fromTo(
        ".about__statement .mask-line > span",
        { yPercent: 105, opacity: 0, filter: "blur(14px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.0,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".about__statement", start: "top 84%", once: true },
        }
      );

      gsap.fromTo(
        ".about__photo img",
        { clipPath: "inset(0 0 100% 0)", scale: 1.16, filter: "blur(10px)" },
        {
          clipPath: "inset(0 0 0% 0)",
          scale: 1.04,
          filter: "blur(0px)",
          duration: 1.15,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".about__photo", start: "top 84%", once: true },
        }
      );

      // Scrubbed inner portrait parallax for cinematic depth
      gsap.fromTo(
        ".about__photo img",
        { yPercent: -6 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ".about__photo",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        }
      );

      gsap.fromTo(
        ".about__bio, .about__stat",
        { opacity: 0, y: 28, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".about__grid", start: "top 84%", once: true },
        }
      );
      document.querySelectorAll<HTMLElement>(".about__stat-value").forEach((el) => {
        const final = el.textContent ?? "0";
        const num = parseInt(final.replace(/\D/g, ""), 10);
        if (Number.isNaN(num)) return;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: num,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            const suffix = el.querySelector("em")?.textContent ?? "";
            el.innerHTML = `${String(Math.round(obj.v)).padStart(2, "0")}<em>${suffix}</em>`;
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section about container-x" id="about" ref={root}>
      <div className="section__head">
        <h2 className="section__title">About</h2>
      </div>

      <h3 className="about__statement">
        <span className="mask-line">
          <span>Screens that</span>
        </span>
        <span className="mask-line">
          <span>talk to the</span>
        </span>
        <span className="mask-line">
          <span>
            <span className="lime">real world.</span>
          </span>
        </span>
      </h3>

      <div className="about__grid">
        <figure className="about__photo">
          <img src="/img/ahmad-portrait.jpeg" alt="Ahmad Al-Batayneh standing in a park" loading="lazy" />
        </figure>

        <div>
          {PROFILE.bio.map((p, i) => (
            <p className="about__bio" key={i} style={{ marginBottom: "1.25rem" }}>
              {i === 0 ? (
                <>
                  Most developers build for screens. I&rsquo;m{" "}
                  <strong>Ahmad Al-Batayneh</strong> — I build for screens that talk to the real
                  world. Studying <strong>IoT Engineering</strong> at{" "}
                  <strong>Al-Balqa Applied University</strong> (Class of 2027), I design where a
                  browser meets a circuit board — combining ESP32 embedded systems, cloud telemetry,
                  and modern full-stack interfaces.
                </>
              ) : (
                p
              )}
            </p>
          ))}

          <div className="about__stats">
            {STATS.map((s) => (
              <div className="about__stat" key={s.label}>
                <div className="about__stat-value">
                  {s.value}
                  <em>{s.suffix}</em>
                </div>
                <div className="mono about__stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
