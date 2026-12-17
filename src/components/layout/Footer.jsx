import { SOCIALS } from "../../constants";

const Footer = () => {
  return (
    <footer
      style={{
        background: "var(--navy)",
        padding: "32px 5%",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div
        className="flex items-center justify-center flex-wrap"
        style={{ maxWidth: "1200px", margin: "0 auto", gap: "16px" }}
      >
        {/* Firm social accounts. rel="me" ties the profiles back to the domain
            so search engines can treat them as the same organisation. */}
        <ul className="footer-socials">
          {SOCIALS.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="me noreferrer"
                className="footer-social"
                aria-label={`Vyomnexara on ${social.name} (opens in a new tab)`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-duns">
        <iframe
          id="Iframe1"
          title="D-U-N-S Registered seal from Dun &amp; Bradstreet"
          src="https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1"
          width="114"
          height="97"
          loading="lazy"
        />
      </div>

      <div
        className="flex items-center justify-center flex-wrap"
        style={{ maxWidth: "1200px", margin: "16px auto 0", gap: "16px" }}
      >
        <div
          className="text-center"
          style={{ fontSize: "11px", color: "var(--white)" }}
        >
          {/* The LLP is the legal entity behind the brand, so the copyright
              names it. */}
          &copy; 2026 Vyomnexara Consulting LLP &middot; LLPIN ADB-4169. All rights reserved.
        </div>
      </div>

      <div
        className="text-center footer-disclaimer"
        style={{
          margin: "8px auto 0",
          fontSize: "11px",
          lineHeight: 1.7,
          color: "var(--white)",
        }}
      >
        Disclaimer: This website is issued for general information about the
        firm and the services it offers. It is not a solicitation of work and
        does not constitute professional advice.
      </div>
    </footer>
  );
};

export default Footer;
