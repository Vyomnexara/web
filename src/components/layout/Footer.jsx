const Footer = () => {
  return (
    <footer
      style={{
        background: "#050e1f",
        padding: "32px 5%",
        borderTop: "1px solid rgba(197,160,89,0.15)",
      }}
    >
      <div
        className="flex items-center justify-center flex-wrap"
        style={{ maxWidth: "1200px", margin: "0 auto", gap: "16px" }}
      >
        <div
          className="text-center"
          style={{ fontSize: "11px", color: "#ffffff" }}
        >
          {/* The LLP is the legal entity on both verticals, so the copyright
              names it regardless of which vertical is being viewed. */}
          &copy; 2026 Vyomnexara Consulting LLP. All rights reserved.
        </div>
      </div>

      <div
        className="text-center footer-disclaimer"
        style={{
          margin: "20px auto 0",
          fontSize: "11px",
          lineHeight: 1.7,
          color: "#ffffff",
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
