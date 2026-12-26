import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CERTIFICATIONS, EXPERIENCES } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Credentials() {
  const root = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".credentials .section__head",
        { opacity: 0, y: 24, filter: "blur(12px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".credentials .section__head", start: "top 88%", once: true },
        }
      );

      gsap.fromTo(
        ".credentials__statement .mask-line > span",
        { yPercent: 105, opacity: 0, filter: "blur(14px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.0,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".credentials__statement", start: "top 85%", once: true },
        }
      );

      gsap.fromTo(
        ".cert-card",
        { opacity: 0, y: 28, scale: 0.96, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: 0.08,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".cert-grid", start: "top 86%", once: true },
        }
      );

      gsap.fromTo(
        ".exp-item",
        { opacity: 0, x: -20, filter: "blur(8px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".exp-timeline", start: "top 86%", once: true },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section credentials container-x" id="credentials" ref={root}>
      <div className="section__head">
        <h2 className="section__title">Credentials</h2>
      </div>

      <h3 className="credentials__statement">
        <span className="mask-line">
          <span>Certified &amp;</span>
        </span>
        <span className="mask-line">
          <span>
            <span className="lime">Field-Tested.</span>
          </span>
        </span>
      </h3>

      {/* Licenses & Certifications */}
      <div className="cred-block">
        <p className="cred-subhead mono">Licenses &amp; Certifications</p>
        <div className="cert-grid">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className={`cert-card ${cert.featured ? "cert-card--featured" : ""}`}
              onPointerMove={handlePointerMove}
            >
              <div className="cert-card__top">
                <span className="cert-card__date mono">{cert.date}</span>
                {cert.featured && <span className="cert-card__badge mono">Core Credential</span>}
              </div>

              <h4 className="cert-card__title">{cert.title}</h4>
              <p className="cert-card__issuer">{cert.issuer}</p>

              {cert.credentialId && (
                <p className="cert-card__id mono">ID · {cert.credentialId}</p>
              )}

              <div className="cert-card__tags">
                {cert.skills.map((sk) => (
                  <span key={sk} className="glass-chip mono">
                    {sk}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Experience & Education Timeline */}
      <div className="cred-block cred-block--exp">
        <p className="cred-subhead mono">Experience &amp; Education</p>
        <ol className="exp-timeline">
          {EXPERIENCES.map((exp) => (
            <li key={`${exp.org}-${exp.role}`} className="exp-item">
              <div className="exp-item__card" onPointerMove={handlePointerMove}>
                <div className="exp-item__head">
                  <div>
                    <h4 className="exp-item__role">{exp.role}</h4>
                    <p className="exp-item__org">
                      <span>{exp.org}</span>
                      <span className="exp-item__sep">·</span>
                      <span className="exp-item__type">{exp.type}</span>
                    </p>
                  </div>
                  <span className="exp-item__period mono">{exp.period}</span>
                </div>
                <p className="exp-item__summary">{exp.summary}</p>
                <div className="cert-card__tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="glass-chip mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
