import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useChooser } from "../context/VerticalContext";

/* Public assets must be resolved against the Vite base — the site is served
   from a repo subpath on GitHub Pages, so a bare "/…" 404s in production. */
const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

const VERTICALS = [
  {
    key: "advisory",
    image: "corporate_background.png",
    path: "/",
    label: "Corporate Advisory",
    lede: "Company secretarial, corporate legal, compliance and governance, banking and finance advisory, and cross-border regulatory support.",
    tags: [
      "Start-ups Incorporation",
      "Company Secretarial",
      "Compliance & Governance",
      "Banking & Finance",
    ],
  },
  {
    key: "it",
    image: "tech_background.png",
    path: "/it",
    label: "Information Technology",
    lede: "Custom software, web and mobile applications, databases and cloud, dashboards and data, process automation and IT consulting.",
    tags: [
      "Software Development",
      "Web & Applications",
      "Data & Cloud",
      "DPDP Compliance",
    ],
  },
];

const VerticalChooser = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { chooserRequest } = useChooser();
  const [open, setOpen] = useState(pathname === "/");
  const [leaving, setLeaving] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [hovered, setHovered] = useState(null);
  /* True once the overlay has been summoned by the brand mark: there is a page
     behind it, so dismissing can simply close rather than pick a practice. */
  const [reopened, setReopened] = useState(false);

  /* Reopen whenever the brand mark is clicked. The initial render is skipped so
     the mount does not count as a request — landing at "/" already opens it. */
  const seenRequest = useRef(chooserRequest);
  useEffect(() => {
    if (chooserRequest === seenRequest.current) return;
    seenRequest.current = chooserRequest;
    // Clear any prior exit state so the overlay animates in fresh.
    setChosen(null);
    setLeaving(false);
    setHovered(null);
    setReopened(true);
    setOpen(true);
  }, [chooserRequest]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const choose = useCallback(
    (vertical) => {
      if (leaving) return;
      setChosen(vertical.key);
      setLeaving(true);
      setTimeout(() => {
        if (vertical.path !== pathname) navigate(vertical.path);
        setOpen(false);
      }, 760);
    },
    [leaving, pathname, navigate],
  );

  /* Escape dismisses without changing vertical — it must not silently move an
     IT visitor to Advisory. On a first landing at "/" there is nothing behind
     the overlay yet, so it resolves to the default practice instead. */
  const dismiss = useCallback(() => {
    if (leaving) return;
    // Opened by the brand mark: close over whatever page is already behind it.
    if (reopened) {
      setLeaving(true);
      setTimeout(() => setOpen(false), 400);
      return;
    }
    // First landing: nothing is behind the overlay, so commit to a practice.
    choose(VERTICALS[0]);
  }, [leaving, reopened, choose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className={`vc-overlay${leaving ? " vc-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Choose a practice"
    >
      {/* Wordmark is a wide horizontal lockup, so it heads the page rather
          than sitting on the seam where it fought the panel titles. */}
      <header className="vc-head">
        <img
          className="vc-logo"
          src={asset("vyomnexara_inverse.png")}
          alt="Vyomnexara"
        />
        <span className="vc-head-right">
          <span className="vc-cue">
            <span className="vc-cue-text">Choose a practice</span>
          </span>

          {/* Only offered on a reopen — on first landing there is no page to
              go back to, so a close control would lead nowhere. */}
          {/* {reopened && (
            <button
              type="button"
              className="vc-close"
              onClick={dismiss}
              aria-label="Close"
              disabled={leaving}
            >
              <span aria-hidden="true">×</span>
            </button>
          )} */}
        </span>
      </header>

      {/* Diptych — each practice holds half the field until one is approached */}
      <div className="vc-split" onMouseLeave={() => setHovered(null)}>
        {VERTICALS.map((v, i) => (
          <button
            key={v.key}
            type="button"
            className="vc-panel"
            data-key={v.key}
            style={{ "--vc-delay": `${i * 150 + 300}ms` }}
            onClick={() => choose(v)}
            onMouseEnter={() => setHovered(v.key)}
            onFocus={() => setHovered(v.key)}
            onBlur={() => setHovered(null)}
            data-state={
              chosen ? (chosen === v.key ? "chosen" : "yielded") : undefined
            }
            data-active={hovered === v.key ? "true" : undefined}
            data-quiet={hovered && hovered !== v.key ? "true" : undefined}
            disabled={leaving}
          >
            <span className="vc-plate" aria-hidden="true">
              <picture>
                <source srcSet={asset(v.image.replace(/\.png$/, ".webp"))} type="image/webp" />
                <img src={asset(v.image)} alt="" className="vc-plate-img" />
              </picture>
            </span>
            <span className="vc-veil" aria-hidden="true" />

            <span className="vc-body">
              <span className="vc-title">{v.label}</span>

              <span className="vc-detail">
                <span className="vc-lede">{v.lede}</span>

                <span className="vc-tags">
                  {v.tags.map((t, ti) => (
                    <span
                      key={t}
                      className="vc-tag"
                      style={{ "--vc-tag-delay": `${ti * 55}ms` }}
                    >
                      {t}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* A clean hairline now that the mark has moved to the header */}
      <div className="vc-seam" aria-hidden="true" />

      <div className="vc-foot">
        <span className="vc-place">Bengaluru, India</span>
        <span className="vc-place">
          &copy; 2026 Vyomnexara Consulting LLP &middot; LLPIN ADB-4169. All rights reserved.
        </span>
      </div>
    </div>
  );
};

export default VerticalChooser;
