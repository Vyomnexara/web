import { Link } from "react-router-dom";
import { STATS } from "../../constants";

/* The single word list for the Corporate Advisory home screen: it drives both
   the hero background cloud (via the x/y/size/timing below) and, in order, the
   mobile rail (Home.jsx maps over this array). Entries 1-17 live in the band
   above the content (y 6-26%), 18-33 in the band below it (y 76-96%), so the
   cloud never crosses the headline, copy or stat ledger. */
export const KEYWORDS = [
  { text: 'Startups', x: 8, y: 6, size: 22, dur: 5, delay: -0.0 },
  { text: 'MSME', x: 28, y: 6, size: 26, dur: 6, delay: -13.7 },
  { text: 'GCCs', x: 48, y: 6, size: 26, dur: 7, delay: -12.4 },
  { text: 'Incorporation', x: 68, y: 6, size: 18, dur: 5.5, delay: -11.1 },
  { text: 'Board Advisory', x: 88, y: 6, size: 18, dur: 6.5, delay: -9.8 },
  { text: 'Fundraising', x: 18, y: 13, size: 22, dur: 7.5, delay: -8.5 },
  { text: 'IPO', x: 38, y: 13, size: 26, dur: 5, delay: -7.2 },
  { text: 'SEBI LODR', x: 58, y: 13, size: 22, dur: 6, delay: -5.9 },
  { text: 'AEZ & SEZ', x: 78, y: 13, size: 22, dur: 7, delay: -4.6 },
  { text: 'Compliance', x: 8, y: 20, size: 22, dur: 5.5, delay: -3.3 },
  { text: 'Corporate Advisory', x: 28, y: 20, size: 18, dur: 6.5, delay: -2.0 },
  { text: 'Company Secretarial', x: 48, y: 20, size: 18, dur: 7.5, delay: -0.7 },
  { text: 'Compliance & Governance', x: 68, y: 20, size: 15, dur: 5, delay: -14.4 },
  { text: 'Corporate Legal Advisory', x: 88, y: 20, size: 15, dur: 6, delay: -13.1 },
  { text: 'Banking & Finance Advisory', x: 20, y: 26, size: 15, dur: 7, delay: -11.8 },
  { text: 'Secretarial Audit', x: 50, y: 26, size: 18, dur: 5.5, delay: -10.5 },
  { text: 'Treasury & Financial Support', x: 80, y: 26, size: 15, dur: 6.5, delay: -9.2 },
  { text: 'Company Secretarial', x: 10, y: 76, size: 18, dur: 7.5, delay: -7.9 },
  { text: 'FEMA', x: 30, y: 76, size: 26, dur: 5, delay: -6.6 },
  { text: 'RBI Compliance', x: 50, y: 76, size: 18, dur: 6, delay: -5.3 },
  { text: 'Corporate Governance', x: 70, y: 76, size: 18, dur: 7, delay: -4.0 },
  { text: 'Due Diligence', x: 90, y: 76, size: 18, dur: 5.5, delay: -2.7 },
  { text: 'GBS', x: 20, y: 83, size: 26, dur: 6.5, delay: -1.4 },
  { text: 'FDI', x: 40, y: 83, size: 26, dur: 7.5, delay: -0.1 },
  { text: 'Secretarial Audit', x: 60, y: 83, size: 18, dur: 5, delay: -13.8 },
  { text: 'Mergers & Acquisitions', x: 80, y: 83, size: 15, dur: 6, delay: -12.5 },
  { text: 'STPI', x: 10, y: 90, size: 26, dur: 7, delay: -11.2 },
  { text: 'GIFT City', x: 30, y: 90, size: 22, dur: 5.5, delay: -9.9 },
  { text: 'Cross-Border', x: 50, y: 90, size: 22, dur: 6.5, delay: -8.6 },
  { text: 'Transfer Pricing', x: 70, y: 90, size: 18, dur: 7.5, delay: -7.3 },
  { text: 'ESOP Structuring', x: 90, y: 90, size: 18, dur: 5, delay: -6.0 },
  { text: 'NCD & CCD Issuance', x: 35, y: 96, size: 18, dur: 6, delay: -4.7 },
  { text: 'ROC Filings', x: 65, y: 96, size: 22, dur: 7, delay: -3.4 },
]

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      {/* Keyword cloud — service terms zooming in and out behind the content */}
      <div className="hero-keywords font-display" aria-hidden="true">
        {KEYWORDS.map((k, i) => (
          <span
            key={`${k.text}-${i}`}
            style={{
              left: `${k.x}%`,
              top: `${k.y}%`,
              fontSize: `${k.size}px`,
              animationDuration: `${k.dur}s`,
              animationDelay: `${k.delay}s`,
            }}
          >
            {k.text}
          </span>
        ))}
      </div>

      {/* Radial glow top-right */}
      <div className="hero-glow" aria-hidden="true" />
      {/* Giant V watermark */}
      <div className="hero-v font-display select-none" aria-hidden="true">V</div>

      <div
        className="mx-auto w-full relative z-10"
        style={{ maxWidth: "1200px" }}
      >
        {/* ── Headline + copy + CTAs | stat ledger ── */}
        <div className="hero-grid">
          <div>
            {/* ── Headline ── */}
            <h1
              className="hero-in font-display hero-headline"
              style={{ "--hero-delay": "120ms" }}
            >
              Envision. Execute.{" "}
              <em style={{ fontStyle: "normal", color: "var(--gold)" }}>Excel.</em>
            </h1>

            <p
              className="hero-in"
              style={{
                "--hero-delay": "240ms",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--white)",
                marginBottom: "36px",
                maxWidth: "520px",
              }}
            >
              Vyomnexara Consulting LLP is a Bengaluru based professional
              services firm offering corporate advisory, company secretarial,
              corporate legal and compliance services to companies, limited
              liability partnerships, startups and growing enterprises.
            </p>

            <div
              className="hero-in flex gap-4 flex-wrap"
              style={{ "--hero-delay": "360ms" }}
            >
              <Link to="/services" className="btn-primary">
                Explore Services
              </Link>
              <Link to="/contact" className="btn-ghost">
                Start Conversation
              </Link>
            </div>
          </div>

          {/* Stat ledger — stacked rows divided by gold hairlines */}
          <div
            className="hero-in"
            style={{
              "--hero-delay": "480ms",
              borderTop: "1px solid var(--border)",
            }}
          >
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="hero-stat-row"
                style={{ "--hero-delay": `${520 + i * 90}ms` }}
              >
                <div className="hero-stat-number font-display">{stat.number}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
