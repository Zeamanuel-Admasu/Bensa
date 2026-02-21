import { useLayoutEffect, useRef } from "react";
import Timeline from "../components/timeline/Timeline";
import "./../styles/about.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Split an element's text into <span class="word">word</span>
function splitWords(el) {
  if (!el) return;
  if (el.dataset.split === "true") return;
  el.dataset.split = "true";

  const text = el.textContent || "";
  const words = text.trim().split(/\s+/);

  el.textContent = "";
  const frag = document.createDocumentFragment();

  words.forEach((w, i) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = w;
    frag.appendChild(span);
    if (i !== words.length - 1) frag.appendChild(document.createTextNode(" "));
  });

  el.appendChild(frag);
}

export default function About() {
  const pageRef = useRef(null);
  const bgRef = useRef(null);

  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const ownersRef = useRef(null);
  const impactRef = useRef(null);
  const timelineRef = useRef(null);
  const thanksRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // ---------- Animated liquid gradient background ----------
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          duration: 10,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          "--g1x": "32%",
          "--g1y": "36%",
          "--g2x": "68%",
          "--g2y": "22%",
          "--g3x": "26%",
          "--g3y": "72%",
          "--g4x": "82%",
          "--g4y": "86%",
        });

        gsap.to(bgRef.current, {
          duration: 14,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          "--g1x": "18%",
          "--g2y": "45%",
          "--g3x": "40%",
          "--g4y": "70%",
          delay: 0.8,
        });
      }

      // ---------- HERO ----------
      const heroTitle = heroRef.current?.querySelector(".aboutHero__title");
      const heroSub = heroRef.current?.querySelector(".aboutHero__subtitle");

      splitWords(heroTitle);
      splitWords(heroSub);

      const qHero = gsap.utils.selector(heroRef);

      gsap.set([qHero(".aboutHero__kicker"), qHero(".aboutHero__line")], {
        autoAlpha: 0,
      });

      gsap.set(qHero(".aboutHero__title .word"), {
        autoAlpha: 0,
        y: 24,
        filter: "blur(8px)",
      });

      gsap.set(qHero(".aboutHero__subtitle .word"), {
        autoAlpha: 0,
        y: 18,
        filter: "blur(6px)",
      });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          qHero(".aboutHero__kicker"),
          { y: 12 },
          { y: 0, autoAlpha: 1, duration: 0.7 }
        )
        .fromTo(
          qHero(".aboutHero__line"),
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, autoAlpha: 1, duration: 0.9 },
          "-=0.25"
        )
        .to(
          qHero(".aboutHero__title .word"),
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.85,
            stagger: 0.03,
          },
          "-=0.55"
        )
        .to(qHero(".aboutHero__subtitle .word"), {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: 0.012,
        });

      gsap.to(qHero(".aboutHero__glow"), {
        y: -10,
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // ---------- Reusable section animation ----------
      const animateSection = (ref) => {
        if (!ref.current) return;
        const q = gsap.utils.selector(ref);

        const line = q(".sectionLine");
        if (line?.length) {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left" },
            {
              scaleX: 1,
              duration: 1.0,
              ease: "power2.out",
              scrollTrigger: { trigger: ref.current, start: "top 78%" },
            }
          );
        }

        gsap.from(q(".kicker, .h2, .p"), {
          y: 22,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ref.current, start: "top 78%" },
        });

        gsap.from(q(".card"), {
          y: 20,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 72%" },
        });

        q(".softGlow").forEach((el) => {
          gsap.to(el, {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      };

      animateSection(storyRef);
      animateSection(ownersRef);
      animateSection(impactRef);
      animateSection(timelineRef);
      animateSection(thanksRef);

      // ---------- Owner emphasis (text-only) ----------
      const qOwners = gsap.utils.selector(ownersRef);

      qOwners(".ownerName").forEach((el) => splitWords(el));
      qOwners(".ownerName").forEach((el) => {
        const words = el.querySelectorAll(".word");
        gsap.set(words, { autoAlpha: 0, y: 18, filter: "blur(8px)" });

        gsap.to(words, {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.03,
          scrollTrigger: { trigger: el.closest(".card"), start: "top 80%" },
        });
      });

      // ---------- Acknowledgements list ----------
      const qThanks = gsap.utils.selector(thanksRef);
      gsap.from(qThanks(".ackItem"), {
        x: -16,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: thanksRef.current, start: "top 72%" },
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="aboutPage">
      {/* background layers */}
      <div ref={bgRef} className="aboutBg" aria-hidden="true" />
      <div className="aboutVignette" aria-hidden="true" />
      <div className="aboutNoise" aria-hidden="true" />

      {/* HERO */}
      <section className="aboutHero" ref={heroRef}>
        <div className="aboutHero__glow" aria-hidden="true" />
        <div className="container">
          <div className="aboutHero__kicker">ABOUT DAYE BENSA</div>
          <div className="aboutHero__line" />

          <h1 className="aboutHero__title">
            Built by People Who Started from the Ground and Grew Into Global Coffee Export
          </h1>

          <p className="aboutHero__subtitle">
            Daye Bensa is shaped by farmers, washing station teams, and partners who care about
            quality. This page highlights the people who built the foundation and the support that
            helped the company grow.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="aboutSection" ref={storyRef}>
        <div className="softGlow" aria-hidden="true" />
        <div className="container">
          <div className="kicker">OUR STORY</div>
          <div className="sectionLine" />
          <h2 className="h2">From Supplying Washing Stations to Building One</h2>
          <p className="p">
            The story of Daye Bensa is deeply connected to the early work of Asefa Dukamo. He began
            by supplying washing stations in his teens, and later built his own foundation in
            production and processing. This mindset of learning from the ground level created the
            base for long term growth and quality.
          </p>

          <div className="grid3">
            <div className="card">
              <div className="card__title">Start With Systems</div>
              <div className="card__text">
                The company story begins with an understanding of washing stations and how they
                impact quality, consistency, and export readiness.
              </div>
            </div>

            <div className="card">
              <div className="card__title">Build the Foundation</div>
              <div className="card__text">
                Growth came from building reliable operations, expanding processing capacity, and
                improving control over quality from harvest to shipment.
              </div>
            </div>

            <div className="card">
              <div className="card__title">Stay Close to Origin</div>
              <div className="card__text">
                Daye Bensa remains focused on origin and production, including the 31-hectare Gatta
                Farm, which reflects the company’s commitment to quality at the source.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OWNERS (TEXT ONLY) */}
      <section className="aboutSection" ref={ownersRef}>
        <div className="softGlow" aria-hidden="true" />
        <div className="container">
          <div className="kicker">OWNERS AND LEADERSHIP</div>
          <div className="sectionLine" />
          <h2 className="h2">The People Who Built Daye Bensa</h2>
          <p className="p">
            Daye Bensa was built by people who understood the work before the title. Leadership
            came from experience, discipline, and expansion that was earned step by step.
          </p>

          <div className="grid3 ownersGrid">
            <div className="card ownerCard">
              <div className="ownerTop">
                <div className="ownerAvatar">
                  <img src="/assefa.jpg" alt="Asefa Dukamo" />
                </div>
                <div>
                  <div className="ownerName">Asefa Dukamo</div>
                  <div className="ownerRole">Founder and Managing Director</div>
                </div>
              </div>

              <div className="card__text">
                Asefa Dukamo started by supplying washing stations in his teens before building his
                own. He is the founder and managing director of Daye Bensa Coffee and owns the
                31-hectare Gatta Farm.
              </div>
            </div>

            <div className="card ownerCard">
              <div className="ownerTop">
                <div className="ownerAvatar">
                  <img src="/mule.jpg" alt="Mulugeta Dukamo" />
                </div>
                <div>
                  <div className="ownerName">Mulugeta Dukamo</div>
                  <div className="ownerRole">Co-founder</div>
                </div>
              </div>

              <div className="card__text">
                Mulugeta Dukamo is a co-founder and played a major role in expansion. He has been
                heavily involved in growing the family’s numerous washing stations and mills,
                strengthening capacity and consistency over time.
              </div>
            </div>

            <div className="card ownerCard">
              <div className="ownerTop">
                <div className="ownerAvatar">
                  <img src="/kenean.jpg" alt="Kenean Dukamo" />
                </div>
                <div>
                  <div className="ownerName">Kenean Dukamo</div>
                  <div className="ownerRole">Leadership and Operations</div>
                </div>
              </div>

              <div className="card__text">
                Kenean supports the leadership journey by helping keep operations aligned with
                quality goals. The focus is on day to day coordination, execution, and building
                systems that scale.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="aboutSection" ref={impactRef}>
        <div className="softGlow" aria-hidden="true" />
        <div className="container">
          <div className="kicker">WHAT THIS GROWTH REPRESENTS</div>
          <div className="sectionLine" />
          <h2 className="h2">Quality, Capacity, and Long Term Trust</h2>
          <p className="p">
            Building a coffee export company is not only about selling coffee. It is about building
            systems that protect quality, expanding capacity responsibly, and earning trust through
            consistency.
          </p>

          <div className="grid3">
            <div className="card">
              <div className="card__title">Processing Matters</div>
              <div className="card__text">
                Growth in washing stations and mills improves control over quality and supports
                consistency from harvest through export.
              </div>
            </div>
            <div className="card">
              <div className="card__title">Origin-Based Production</div>
              <div className="card__text">
                The 31-hectare Gatta Farm reflects an approach that values production and quality at
                the source.
              </div>
            </div>
            <div className="card">
              <div className="card__title">People Make the System Work</div>
              <div className="card__text">
                Farmers, station workers, and teams behind sorting, drying, and quality control are
                essential for every successful shipment.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="aboutSection" ref={timelineRef}>
        <div className="container">
          <div className="kicker">JOURNEY</div>
          <div className="sectionLine" />
          <Timeline />
        </div>
      </section>

      {/* ACKNOWLEDGEMENTS */}
      <section className="aboutSection" ref={thanksRef}>
        <div className="softGlow" aria-hidden="true" />
        <div className="container">
          <div className="kicker">ACKNOWLEDGEMENTS</div>
          <div className="sectionLine" />
          <h2 className="h2">People, Countries, and Organizations We Appreciate</h2>
          <p className="p">
            Daye Bensa did not grow alone. We acknowledge the people who worked in the background,
            the partners who supported the process, and the buyers who helped the company reach this
            level through long term trust.
          </p>

          <div className="grid3">
            <div className="card">
              <div className="card__title">People and Communities</div>
              <div className="card__text">
                Farmers, washing station teams, mill workers, and everyone who protects quality
                through the most demanding stages of the season.
              </div>
            </div>
            <div className="card">
              <div className="card__title">Countries and Buyers</div>
              <div className="card__text">
                International buyers and long term partners who value Ethiopian coffee and support
                growth through consistent relationships.
              </div>
            </div>
            <div className="card">
              <div className="card__title">Organizations and Support</div>
              <div className="card__text">
                Export and quality institutions, logistics partners, and organizations that support
                sustainability, training, and strong supply chains.
              </div>
            </div>
          </div>

          <div className="ackList">
            <div className="ackItem">
              <span className="ackDot" />
              <span>Local farming communities and washing station teams</span>
            </div>
            <div className="ackItem">
              <span className="ackDot" />
              <span>International buyers and long term partners across many countries</span>
            </div>
            <div className="ackItem">
              <span className="ackDot" />
              <span>Organizations supporting quality, logistics, and sustainable growth</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
