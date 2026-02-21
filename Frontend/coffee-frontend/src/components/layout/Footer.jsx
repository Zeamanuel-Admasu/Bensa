export default function Footer() {
  return (
    <footer className="siteFooter">
      {/* soft gradient / glow background */}
      <div className="siteFooter__bg" aria-hidden="true" />
      <div className="siteFooter__grain" aria-hidden="true" />

      <div className="container siteFooter__inner">
        <div className="siteFooter__left">
          <div className="siteFooter__brandRow">
            <div className="siteFooter__logo">DB</div>
            <div>
              <div className="siteFooter__brand">Daye Bensa Coffee</div>
              <div className="siteFooter__tagline">
                Premium Ethiopian Coffee Export • Sidama, Ethiopia
              </div>
            </div>
          </div>
        </div>

        <div className="siteFooter__right">
          <div className="siteFooter__links">
            <a href="/about">About</a>
            <a href="/coffees">Coffees</a>
            <a href="/export-process">Export Process</a>
            <a href="/impact">Impact</a>
            <a href="#contact">Request Quote</a>
          </div>

          <div className="siteFooter__bottomRow">
            <div className="siteFooter__copy">
              © {new Date().getFullYear()} Daye Bensa Coffee. All rights reserved.
            </div>
            <div className="siteFooter__meta">
              <span className="dot" />
              <span>info@dayebensa.com</span>
              <span className="dot" />
              <span>+251 911 000 000</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
