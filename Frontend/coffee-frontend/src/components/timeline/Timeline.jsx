import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./timeline.css";

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".tl-item");
      const line = root.querySelector(".tl-line-fill");

      // Fade in the section title
      gsap.fromTo(
        ".tl-header",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
          },
        }
      );

      // Animate the vertical line growth
      gsap.set(line, { transformOrigin: "top", scaleY: 0 });
      gsap.to(line, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 70%",
          end: "bottom 70%",
          scrub: true,
        },
      });

      // Animate each timeline card + dot
      items.forEach((item) => {
        const card = item.querySelector(".tl-card");
        const dot = item.querySelector(".tl-dot");

        gsap.set(dot, { scale: 0.6, opacity: 0 });
        gsap.set(card, { opacity: 0, y: 30 });

        gsap.to(dot, {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: item,
            start: "top 78%",
          },
        });

        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 78%",
          },
        });

        // subtle float on scroll (gives premium feel)
        gsap.to(card, {
          y: -10,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const data = [
    {
      year: "2013",
      title: "Roots and Vision",
      text: "Daye Bensa started with a focus on origin, quality, and long term partnerships with farming communities.",
    },
    {
      year: "2016",
      title: "Processing Excellence",
      text: "Expansion of washing stations and improved processing systems to protect flavor clarity and consistency.",
    },
    {
      year: "2019",
      title: "Export Growth",
      text: "Stronger logistics and quality control enabled more direct relationships with international buyers.",
    },
    {
      year: "2022",
      title: "Community Investment",
      text: "More support for farmer training, sustainability, and local development across growing areas.",
    },
    {
      year: "2025",
      title: "Next Chapter",
      text: "Scaling impact with better traceability, modern branding, and an even higher bar for quality.",
    },
  ];

  return (
    <section ref={rootRef} className="tl-wrap">
      <div className="tl-header">
        <h2 className="tl-title">Our Journey</h2>
        <p className="tl-subtitle">
          A timeline of growth, quality, and impact from farm to export.
        </p>
      </div>

      <div className="tl-body">
        <div className="tl-line">
          <div className="tl-line-fill" />
        </div>

        <div className="tl-items">
          {data.map((x, idx) => (
            <div
              key={x.year}
              className={`tl-item ${idx % 2 === 0 ? "left" : "right"}`}
            >
              <div className="tl-dot" />
              <div className="tl-card">
                <div className="tl-year">{x.year}</div>
                <div className="tl-card-title">{x.title}</div>
                <div className="tl-card-text">{x.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
