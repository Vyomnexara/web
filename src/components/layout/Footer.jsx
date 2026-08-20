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
        <div
          className="text-center"
          style={{ fontSize: "11px", color: "var(--white)" }}
        >
          {/* The LLP is the legal entity on both verticals, so the copyright
              names it regardless of which vertical is being viewed. */}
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
