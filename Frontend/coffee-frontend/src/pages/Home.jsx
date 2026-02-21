import { useLayoutEffect, useRef } from "react";
import Reveal from "../components/Reveal";
import HeroCoffeeScene from "../components/home/HeroCoffeeScene";
import "./../styles/home.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const aboutRef = useRef(null);
  const coffeeRef = useRef(null);
  const ctaRef = useRef(null);
  const contactRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // -----------------------------
      // HERO: cinematic entrance
      // -----------------------------
      const qHero = gsap.utils.selector(heroRef);

      gsap.set(
        [
          qHero(".hero__badge"),
          qHero(".hero__title"),
          qHero(".hero__subtitle"),
          qHero(".hero__actions .btn"),
          qHero(".hero__visual"),
          qHero(".hero__corner"),
        ],
        { autoAlpha: 0 }
      );

      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .fromTo(
          qHero(".hero__overlay"),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1.1 }
        )
        .fromTo(
          qHero(".hero__corner"),
          { autoAlpha: 0, x: -20, y: -12, scale: 0.96 },
          { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 1.0 },
          "-=0.55"
        )
        .fromTo(
          qHero(".hero__badge"),
          { autoAlpha: 0, y: 18, filter: "blur(6px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.7 },
          "-=0.65"
        )
        .fromTo(
          qHero(".hero__title"),
          { autoAlpha: 0, y: 26, filter: "blur(8px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.9 },
          "-=0.45"
        )
        .fromTo(
          qHero(".hero__subtitle"),
          { autoAlpha: 0, y: 18, filter: "blur(6px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          qHero(".hero__actions .btn"),
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
          "-=0.55"
        )
        .fromTo(
          qHero(".hero__visual"),
          { autoAlpha: 0, x: 40, scale: 0.98 },
          { autoAlpha: 1, x: 0, scale: 1, duration: 1.0 },
          "-=0.9"
        );

      gsap.to(qHero(".hero__visual"), {
        y: -10,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(qHero(".hero__corner"), {
        y: 10,
        x: 6,
        rotate: 0.6,
        duration: 5.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // -----------------------------
      // STATS: reveal + count-up
      // -----------------------------
      const qStats = gsap.utils.selector(statsRef);

      gsap.from(qStats(".stat"), {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 75%",
        },
        y: 22,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Count-up only when stats enters view (reads from data-value, not from text)
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: "top 75%",
        once: true,
        onEnter: () => {
          const values = qStats(".stat__value");

          values.forEach((el, i) => {
            const number = Number(el.dataset.value || 0);
            const suffix = el.dataset.suffix || "";

            const obj = { v: 0 };

            // Start at 0 only when the trigger enters
            el.textContent = `0${suffix}`;

            gsap.to(obj, {
              v: number,
              duration: 1.6,
              delay: i * 0.08,
              ease: "power2.out",
              onUpdate: () => {
                const n = Math.round(obj.v);
                el.textContent = `${n.toLocaleString()}${suffix}`;
              },
            });
          });
        },
      });

      // -----------------------------
      // ABOUT: text reveal + cloud parallax
      // -----------------------------
      const qAbout = gsap.utils.selector(aboutRef);

      gsap.from(qAbout(".kicker, .h2, .p"), {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 75%",
        },
        y: 24,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
      });

      qAbout(".aboutCloudBg .cloud").forEach((cloud, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.to(cloud, {
          xPercent: dir * 10,
          yPercent: dir * -8,
          ease: "none",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // -----------------------------
      // COFFEE TITLE: reveal
      // -----------------------------
      const qCoffee = gsap.utils.selector(coffeeRef);

      gsap.from(qCoffee(".kicker, .h2, .p"), {
        scrollTrigger: {
          trigger: coffeeRef.current,
          start: "top 78%",
        },
        y: 22,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
      });

      // -----------------------------
      // CTA: pop-in
      // -----------------------------
      gsap.from(ctaRef.current, {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
        },
        y: 18,
        autoAlpha: 0,
        scale: 0.97,
        duration: 0.9,
        ease: "power3.out",
      });

      // -----------------------------
      // CONTACT: reveal
      // -----------------------------
      gsap.from(contactRef.current, {
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 82%",
        },
        y: 16,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
      });

      // Refresh after layout settles (canvas, images, fonts)
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="homePage">
      {/* background layers */}
      <div className="homeBg" aria-hidden="true" />
      <div className="homeVignette" aria-hidden="true" />
      <div className="homeNoise" aria-hidden="true" />
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero__overlay" />
        <div className="hero__corner" aria-hidden="true" />

        <div className="container hero__grid">
          <div className="hero__content">
            <Reveal>
              <div className="hero__badge">
                ☕ <span>PREMIUM ETHIOPIAN COFFEE EXPORT</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="hero__title">
                From the Highlands of <span>Ethiopia</span> to the World
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="hero__subtitle">
                Daye Bensa brings you the finest specialty coffee beans, meticulously sourced from
                renowned regions. Experience the authentic taste of Ethiopian coffee heritage.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="hero__actions">
                <a className="btn btn--gold" href="#contact">
                  Request Export Quote <span className="arrow">→</span>
                </a>
                <a className="btn btn--ghost" href="#about">
                  Discover Our Story
                </a>
              </div>
            </Reveal>
          </div>

          <div className="hero__visual">
            <Reveal delay={0.08}>
              <HeroCoffeeScene />
            </Reveal>
          </div>
        </div>
      </section>

      {/* KEY FIGURES */}
      <section className="stats" ref={statsRef}>
        <div className="container">
          <Reveal>
            <div className="stats__grid">
              <div className="stat">
                <div className="stat__value" data-value="30" data-suffix="+">
                  15+
                </div>
                <div className="stat__label">YEARS OF EXPERIENCE</div>
              </div>

              <div className="stat">
                <div className="stat__value" data-value="30" data-suffix="+">
                  30+
                </div>
                <div className="stat__label">COUNTRIES SERVED</div>
              </div>

              <div className="stat">
                <div className="stat__value" data-value="20000" data-suffix="+">
                  5,000+
                </div>
                <div className="stat__label">TONS EXPORTED YEARLY</div>
              </div>

              <div className="stat">
                <div className="stat__value" data-value="600" data-suffix="+">
                  500+
                </div>
                <div className="stat__label">PARTNER FARMERS</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section id="about" className="about about--clouds" ref={aboutRef}>
        <div className="aboutCloudBg" aria-hidden="true">
          <div className="cloud cloud-a" />
          <div className="cloud cloud-b" />
          <div className="cloud cloud-c" />
          <div className="cloud cloud-d" />
          <div className="cloud cloud-e" />
          <div className="cloud cloud-f" />
          <div className="cloud cloud-g" />
          <div className="cloud cloud-h" />
        </div>

        <div className="container">
          <Reveal>
            <div className="kicker">ABOUT DAYE BENSA</div>
            <h2 className="h2">Rooted in Ethiopian Coffee Heritage</h2>
            <p className="p">
              We are a family-owned coffee export company dedicated to sharing Ethiopia’s finest coffee with the world.
              Our name honors the legendary Bensa district of Sidama.
            </p>
          </Reveal>
        </div>
      </section>

      {/* COFFEE SECTION TITLE PREVIEW */}
      <section id="coffee" className="coffeeTitle" ref={coffeeRef}>
        <div className="container">
          <Reveal>
            <div className="kicker">OUR COFFEE SELECTION</div>
            <h2 className="h2">Exceptional Single Origins</h2>
            <p className="p">
              Each lot is carefully selected and processed to highlight the unique terroir of
              Ethiopia’s coffee regions.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <Reveal>
            <div className="ctaCard" ref={ctaRef}>
              <div className="ctaCard__content">
                <div>
                  <h3>Ready to Source Premium Ethiopian Coffee?</h3>
                  <p>
                    Whether you are a specialty roaster, importer, or distributor, let us discuss how
                    we can supply you with exceptional Ethiopian coffee.
                  </p>
                </div>

                <a className="btn btn--gold" href="#contact">
                  Get Export Quote <span className="arrow">→</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="container">
          <Reveal>
            <div className="contactCard" ref={contactRef}>
              <h2 className="h2" style={{ marginBottom: 8 }}>
                Ready to Partner with Us?
              </h2>
              <p className="p" style={{ marginBottom: 22 }}>
                We would love to hear from you. Send an export inquiry and we will respond quickly.
              </p>

              <div className="contactActions">
                <a className="btn btn--brown" href="#contact">
                  Request a Quote <span className="arrow">→</span>
                </a>
                <a className="btn btn--ghost2" href="mailto:info@dayebensa.com">
                  ✉ Email Us
                </a>
              </div>

              <div className="contactMeta">
                <div>📞 +251 911 000 000</div>
                <div>✉ info@dayebensa.com</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
