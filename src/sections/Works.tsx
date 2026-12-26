import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectArt from "@/components/ProjectArt";
import { MORE_PROJECTS, PROJECTS } from "@/lib/data";
import type { Project } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function ProjectItemCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const isEven = index % 2 === 0;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <article className={`project-wrap project-wrap--${project.id}`} data-index={index}>
      {/* Editorial Header */}
      <header className="project-head">
        <div>
          <p className="project-idx mono">{num}</p>
          <h3 className="project-title">{project.name}</h3>
          <p className="project-tag">{project.tagline}</p>
        </div>
      </header>

      {/* Grid: Visual Frame + Information Flow */}
      <div className={`project-grid ${isEven ? "" : "project-grid--reverse"}`}>
        {/* Visual Showcase — Liquid Glass Frame with Pointer Spotlight */}
        <figure className="project-viz" onPointerMove={handlePointerMove}>
          <ProjectArt kind={project.art} />
          <a
            className="project-go"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.name} project`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 16L16 4M6 4h10v10" />
            </svg>
          </a>
        </figure>

        {/* Details & Capability Flow */}
        <div className="project-info">
          <p className="project-desc">{project.description}</p>

          <ol className="project-flow">
            {project.items.map((item, i) => (
              <li key={i} className={item.wip ? "wip" : ""}>
                {item.title} {item.note && <small>{item.note}</small>}
              </li>
            ))}
          </ol>

          <p className="project-legend">Filled dot: available. Hollow dot: in progress.</p>

          <a
            className="project-cta"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            View project
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 13L13 3M5 3h8v8" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Works() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      // Staggered Blur-to-Sharp & Scrollytelling reveals for each project block
      root.current!.querySelectorAll(".project-wrap").forEach((el) => {
        const idx = el.querySelector(".project-idx");
        const title = el.querySelector(".project-title");
        const tag = el.querySelector(".project-tag");
        const viz = el.querySelector(".project-viz");
        const info = el.querySelector(".project-info");
        const flowItems = el.querySelectorAll(".project-flow li");

        if (idx || tag) {
          gsap.fromTo(
            [idx, tag].filter(Boolean),
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            }
          );
        }

        if (title) {
          gsap.fromTo(
            title,
            { filter: "blur(14px)", y: 28, opacity: 0 },
            {
              filter: "blur(0px)",
              y: 0,
              opacity: 1,
              duration: 1.0,
              ease: "expo.out",
              clearProps: "filter",
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            }
          );
        }

        if (viz) {
          gsap.fromTo(
            viz,
            { opacity: 0, scale: 0.94, filter: "blur(10px)" },
            {
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              duration: 1.05,
              ease: "expo.out",
              clearProps: "filter",
              scrollTrigger: { trigger: viz, start: "top 88%", once: true },
            }
          );

          // Scrubbed cinematic depth glide (owns `y` exclusively — zero conflict)
          gsap.fromTo(
            viz,
            { y: 24 },
            {
              y: -24,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );
        }

        if (info) {
          gsap.fromTo(
            info,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              delay: 0.08,
              ease: "expo.out",
              scrollTrigger: { trigger: info, start: "top 84%", once: true },
            }
          );
        }

        if (flowItems.length) {
          gsap.fromTo(
            flowItems,
            { opacity: 0, x: -16 },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              stagger: 0.06,
              ease: "power3.out",
              scrollTrigger: { trigger: info ?? el, start: "top 80%", once: true },
            }
          );
        }
      });

      // Section head Blur-to-Sharp animation
      gsap.fromTo(
        ".works .section__head",
        { opacity: 0, y: 30, filter: "blur(14px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.0,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".works .section__head", start: "top 88%", once: true },
        }
      );

      // More shipped builds grid reveal
      gsap.fromTo(
        ".more-card",
        { opacity: 0, y: 26, scale: 0.96, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.08,
          ease: "expo.out",
          clearProps: "filter",
          scrollTrigger: { trigger: ".more-works__grid", start: "top 86%", once: true },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section works container-x" id="works" ref={root}>
      <div className="section__head">
        <h2 className="section__title">
          Selected
          <br />
          Works
        </h2>
      </div>

      <div className="works__list">
        {PROJECTS.map((p, i) => (
          <ProjectItemCard key={p.id} project={p} index={i} />
        ))}
      </div>

      {/* More Shipped Builds from GitHub & LinkedIn */}
      <div className="more-works">
        <p className="cred-subhead mono">More Shipped Builds &amp; Hardware</p>
        <div className="more-works__grid">
          {MORE_PROJECTS.map((mp) => (
            <article
              key={mp.id}
              className="more-card"
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
                e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
              }}
            >
              <div className="more-card__top">
                <span className="mono more-card__tag">{mp.tag}</span>
                <span className="mono more-card__year">{mp.year}</span>
              </div>
              <h4 className="more-card__title">{mp.name}</h4>
              {mp.highlight && <p className="more-card__highlight mono">{mp.highlight}</p>}
              <p className="more-card__desc">{mp.description}</p>
              <div className="more-card__footer">
                <div className="cert-card__tags">
                  {mp.stack.map((st) => (
                    <span key={st} className="glass-chip mono">
                      {st}
                    </span>
                  ))}
                </div>
                {mp.url && (
                  <a
                    className="more-card__link mono link-underline"
                    href={mp.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
