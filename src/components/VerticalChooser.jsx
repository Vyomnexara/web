import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const VyomnexaraLogo = () => (
  <img
    src="/vyomnexara_inverse.png"
    alt="Vyomnexara Logo"
    className="w-auto h-22 object-contain"
  />
);

const VERTICALS = [
  {
    key: "advisory",
    image: "/corporate_background.png",
    path: "/",
    label: "Corporate Advisory",
    desc: "Company secretarial, corporate legal, compliance and governance, banking and finance advisory, and cross-border regulatory support.",
    tags: [
      "Start-ups Incorporation",
      "Company Secretarial",
      "Compliance & Governance",
      "Banking & Finance",
    ],
  },
  {
    key: "it",
    image: "/tech_background.png",
    path: "/it",
    label: "Information Technology",
    desc: "Custom software, web and mobile applications, databases and cloud, dashboards and data, process automation and IT consulting.",
    tags: ["Software Development", "Web & Applications", "Data & Cloud"],
  },
];

const VerticalChooser = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(pathname === "/");
  const [leaving, setLeaving] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") choose(VERTICALS[0]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const choose = (vertical) => {
    if (leaving) return;
    setChosen(vertical.key);
    setLeaving(true);
    setTimeout(() => {
      if (vertical.path !== pathname) navigate(vertical.path);
      setOpen(false);
    }, 720);
  };

  return (
    <div
      className={`vc-overlay${leaving ? " vc-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Choose a business vertical"
    >
      <div className="vc-glow" />

      <div className="vc-inner">
        <div className="vc-brand">
          <VyomnexaraLogo />
        </div>

        <div className="h-12" />

        <div className="vc-grid">
          {VERTICALS.map((v, i) => (
            <button
              key={v.key}
              type="button"
              className="vc-card overflow-hidden relative  flex flex-col text-left p-0!"
              style={{ "--vc-delay": `${i * 130 + 220}ms` }}
              onClick={() => choose(v)}
              onMouseEnter={() => setHovered(v.key)}
              onMouseLeave={() => setHovered(null)}
              data-state={
                chosen ? (chosen === v.key ? "chosen" : "dismissed") : undefined
              }
              data-dimmed={hovered && hovered !== v.key ? "true" : undefined}
              disabled={leaving}
            >
              <span className="vc-sheen" aria-hidden="true" />

              {/* Edge-to-Edge Top Banner Image */}
              {v.image && (
                <div className="w-full max-h-50  shrink-0 overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.label}
                    className="w-full h-full object-cover block"
                  />
                </div>
              )}

              {/* Inner Content Padding */}
              <div className="flex flex-col grow w-full p-6!">
                <span className="font-cormorant vc-card-title text-[#C5A059]">
                  {v.label}
                </span>
                {v.sub && <span className="vc-card-sub">{v.sub}</span>}
                <span className="vc-card-desc">{v.desc}</span>

                <span className="vc-tags">
                  {v.tags.map((t, ti) => (
                    <span
                      key={t}
                      className="vc-tag"
                      style={{ "--vc-tag-delay": `${ti * 60}ms` }}
                    >
                      {t}
                    </span>
                  ))}
                </span>

                <span className="vc-enter w-full flex items-center justify-end text-right mt-auto pt-4">
                  Enter
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="vc-foot">Bengaluru, India</div>
      </div>
    </div>
  );
};

export default VerticalChooser;
