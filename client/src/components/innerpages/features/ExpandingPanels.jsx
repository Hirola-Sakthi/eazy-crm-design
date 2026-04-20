 import { useState, useEffect, useRef } from "react";

const panelsData = [
  {
    id: 1,
    label: "Bank Reconciliation",
    title: "Reconciliation Engine",
    description: "6-step automated process to reconcile your books precisely.",
    bullets: [
      "Import bank statements automatically",
      "Auto-match transactions with rules",
      "Manual match for edge cases",
      "Flag & review discrepancies",
      "Generate reconciliation report",
      "Lock period on approval",
    ],
    ext: [
      "Ensure 100% accuracy with complete audit trail",
      "Automatically detect mismatches and anomalies",
      "Speed up month-end financial closing",
    ],
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    label: "Multiple Bank Accounts",
    title: "Account Manager",
    description: "Central hub for all your bank accounts across institutions.",
    bullets: [
      "Add unlimited bank accounts",
      "Import statements (CSV, OFX, QIF)",
      "Export statements any format",
      "Real-time balance dashboard",
      "Account-level permissions",
      "Consolidated view",
    ],
    ext: [
      "Manage all accounts from a single unified dashboard",
      "Maintain real-time visibility across institutions",
      "Control access with granular permissions",
    ],
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    label: "Exchange Rates",
    title: "Multi-Currency",
    description:
      "Live and manual exchange rate management with auto-conversion.",
    bullets: [
      "Live rate feeds (150+ currencies)",
      "Manual rate overrides",
      "Automatic FX conversion on entry",
      "Realised & unrealised gains",
      "Currency gain/loss reports",
      "Base currency reporting",
    ],
    ext: [
      "Handle global transactions with accurate FX conversions",
      "Track currency gains and losses in real time",
      "Maintain consistent base currency reporting",
    ],
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    label: "Closing Balances",
    title: "Period-End Close",
    description: "Accurate period-end balances with full audit trail.",
    bullets: [
      "Auto-calculate closing balances",
      "Lock periods after close",
      "Opening balance carry-forward",
      "Adjusting journal entries",
      "Variance analysis view",
      "Audit-ready close checklist",
    ],
    ext: [
      "Ensure accurate and compliant financial closing",
      "Prevent post-close modifications with period locking",
      "Simplify audits with complete traceability",
    ],
    image:
      "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    label: "Reconciliation History",
    title: "History & Reports",
    description:
      "Full historical records with detailed reconciliation reports.",
    bullets: [
      "Complete reconciliation archive",
      "Filter by account, date, user",
      "Download PDF/Excel reports",
      "Compare period-over-period",
      "Unreconciled item tracking",
      "Compliance-ready exports",
    ],
    ext: [
      "Access complete historical audit trails anytime",
      "Generate compliance-ready financial reports instantly",
      "Identify unresolved transactions with precision",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
];

export default function ExpandingPanels() {
  const [activeId, setActiveId] = useState(1);
  const timerRef = useRef(null);

  /* ── Google Fonts ── */
  useEffect(() => {
    const fontId = "ep-google-fonts";
    if (!document.getElementById(fontId)) {
      const link = document.createElement("link");
      link.id = fontId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  /* ── Auto-cycle ── */
  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setActiveId((prev) => (prev >= panelsData.length ? 1 : prev + 1));
    }, 3000);
  };

  useEffect(() => {
    startTimer();
    return stopTimer;
  }, []);

  /* ── Handlers ── */
  const handleActivate = (id) => {
    stopTimer();
    setActiveId(id);
  };
  const handleMouseLeave = () => {
    startTimer();
  };

  return (
    <>
      <div className="grain" />

      <div className="wrapper wrapper--active" onMouseLeave={handleMouseLeave}>
        {panelsData.map((panel) => {
          const isOpen = panel.id === activeId;
          const isClosed = !isOpen;

          return (
            <div
              key={panel.id}
              className={[
                "card",
                isOpen ? "card--open" : "",
                isClosed ? "card--closed" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onMouseEnter={() => handleActivate(panel.id)}
              onClick={() => handleActivate(panel.id)}
            >
              {/* Background photo */}
              <div
                className="card__photo"
                style={{ backgroundImage: `url('${panel.image}')` }}
              />

              {/* Overlays */}
              <div className="card__shade" />
              <div className="card__glow" />
              <div className="card__bar" />

              {/* Inactive vertical label */}
              <span className="card__inactive-label">{panel.title}</span>

              {/* Text body */}
              <div className="card__body">
                {/* LEFT: description + bullets + ext + link */}
                <div className="card__left">
                  <p className="card__copy">{panel.description}</p>
                  <ul className="card__bullets">
                    {panel.bullets.map((b, i) => (
                      <li key={i} className="card__bullet">
                        <span className="card__bullet-dot" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                   {panel.ext && (
                    <div className="card__ext-alt">
                      {panel.ext.map((line, i) => (
                        <p key={i} className="card__ext-line">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}

                  <a href="#" className="card__link">
                    Explore <span className="card__arrow" />
                  </a>
                </div>

                {/* RIGHT: tag + heading + divider */}
                <div className="card__right">
                  <p className="card__tag">{panel.label}</p>
                  <h2 className="card__heading">{panel.title}</h2>
                  <div className="card__divider" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}