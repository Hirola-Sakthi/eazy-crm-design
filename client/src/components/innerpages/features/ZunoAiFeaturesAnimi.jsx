import React, { useEffect, useRef, useState } from "react";
import {
  CalendarCheck, BookOpen, BookMarked, Calendar,
  FileText, Settings, ArrowUpRight, X,
} from "lucide-react";
 
/* ─── Feature Data   */
const FEATURES = [
  {
    key: "chart-of-accounts",
    tag: "Core",
    Icon: CalendarCheck,
    pills: ["Assets", "Liabilities"],
    title: "Chart of Accounts",
    intro:
      "Create and manage a structured chart of accounts with categories such as assets, liabilities, equity, revenue, and expenses. Customize accounts based on your business needs while maintaining accounting standards.",
    bullets: [
      { bold: "Custom account structure",    text: "Create accounts across assets, liabilities, equity, revenue, and expenses" },
      { bold: "Flexible configuration",      text: "Tailor account hierarchy to match your business model" },
      { bold: "Standardised classification", text: "Ensure every transaction is recorded under the right category" },
      { bold: "Scalable framework",          text: "Easily expand accounts as your business grows" },
      { bold: "Accurate reporting base",     text: "Build a strong foundation for financial statements and analysis" },
    ],
  },
  {
    key: "journal-entries",
    tag: "Accounting",
    Icon: BookOpen,
    pills: ["Double-Entry", "Audit Trail"],
    title: "Journal Entries",
    intro:
      "Record all financial transactions using double-entry accounting with detailed line items, attachments, and audit trails. Ensure every debit and credit is properly balanced and documented.",
    bullets: [
      { bold: "Double-entry accounting", text: "Record balanced debit and credit transactions for every entry" },
      { bold: "Detailed line items",     text: "Capture granular transaction data for complete clarity" },
      { bold: "Attachment support",      text: "Link documents and proofs to each journal entry" },
      { bold: "Audit-ready tracking",    text: "Maintain a full audit trail of all financial activities" },
      { bold: "Error-free bookkeeping",  text: "Improve accuracy and transparency across records" },
    ],
  },
  {
    key: "general-ledger",
    tag: "Ledger",
    Icon: BookMarked,
    pills: ["Real-time", "Drill-down"],
    title: "General Ledger",
    intro:
      "Access a complete record of all transactions at the account level with drill-down capability. Track financial activity across every account with detailed entries and timestamps.",
    bullets: [
      { bold: "Account-level tracking",     text: "View all transactions organised by individual accounts" },
      { bold: "Drill-down capability",      text: "Access detailed entries behind every transaction" },
      { bold: "Real-time updates",          text: "Reflect financial activity instantly across the ledger" },
      { bold: "Discrepancy identification", text: "Quickly detect inconsistencies or anomalies" },
      { bold: "Comprehensive history",      text: "Maintain a complete record of all financial movements" },
    ],
  },
  {
    key: "financial-year",
    tag: "Periods",
    Icon: Calendar,
    pills: ["Period Locking", "Compliant"],
    title: "Financial Year Management",
    intro:
      "Easily manage financial years by creating, opening, closing, and locking accounting periods. Prevent unauthorised changes to closed periods while maintaining compliance with financial regulations.",
    bullets: [
      { bold: "Flexible period setup", text: "Create and manage financial years as per regulations" },
      { bold: "Open and close cycles", text: "Control when transactions can be recorded or modified" },
      { bold: "Period locking",        text: "Prevent changes to closed financial periods" },
      { bold: "Compliance alignment",  text: "Ensure adherence to statutory reporting requirements" },
      { bold: "Structured reporting",  text: "Maintain clean and organised financial timelines" },
    ],
  },
  {
    key: "invoice-journal",
    tag: "Integration",
    Icon: FileText,
    pills: ["Auto-Sync", "No Manual Work"],
    title: "Invoice-Journal Integration",
    intro:
      "Automatically generate journal entries for every invoice, credit note, or financial transaction. This eliminates manual posting and ensures real-time synchronization between billing and accounting.",
    bullets: [
      { bold: "Auto journal creation",       text: "Generate entries instantly for invoices and transactions" },
      { bold: "Real-time sync",              text: "Keep billing and accounting data fully aligned" },
      { bold: "Eliminate manual posting",    text: "Reduce repetitive accounting tasks" },
      { bold: "Error reduction",             text: "Ensure consistency across financial records" },
      { bold: "Faster financial processing", text: "Improve efficiency across finance workflows" },
    ],
  },
  {
    key: "account-mapping",
    tag: "Automation",
    Icon: Settings,
    pills: ["Auto-Mapping", "Scalable"],
    title: "Default Account Mapping",
    intro:
      "Configure default mappings between transaction types and chart of accounts for automatic posting. This ensures consistency across all financial entries and reduces manual intervention.",
    bullets: [
      { bold: "Predefined mappings",        text: "Link transaction types to specific ledger accounts" },
      { bold: "Automated posting",          text: "Reduce manual selection during entry creation" },
      { bold: "Consistency across records", text: "Ensure uniform accounting treatment" },
      { bold: "Scalable workflows",         text: "Handle high transaction volumes with ease" },
      { bold: "Improved accuracy",          text: "Minimise errors in account classification" },
    ],
  },
];

/* ─── Animation constants ───────────────────────────────────────────── */
const TOTAL  = FEATURES.length;
const RADIUS = 280;  // px — horizontal orbit radius
const SPEED  = 0.3;  // degrees per rAF frame
const CARD_W = 370;  // must match .zf-card width in CSS

/* ─── Component ─────────────────────────────────────────────────────── */
export default function ZunoAiFeaturesAnimi() {
  const angleRef  = useRef(0);
  const rafRef    = useRef(null);
  const pauseRef  = useRef(false);
  const stageRef  = useRef(null);
  const itemsRef  = useRef([]);

  const [modal,     setModal]     = useState(null);
  const [activeIdx, setActiveIdx] = useState(null);

  /* ── rAF animation loop ── */
  useEffect(() => {
    const loop = () => {
      if (!pauseRef.current) {
        angleRef.current = (angleRef.current + SPEED) % 360;
      }

      const stage = stageRef.current;
      if (stage) {
        const cx = stage.offsetWidth  / 2;
        const cy = stage.offsetHeight / 2;

        itemsRef.current.forEach((el, i) => {
          if (!el) return;

          const deg   = (360 / TOTAL) * i - angleRef.current;
          const rad   = (deg * Math.PI) / 180;
          const xOff  = Math.sin(rad) * RADIUS;

          // zNorm: 0 = furthest back, 1 = closest front
          const zNorm = (Math.cos(rad) + 1) / 2;

          const scale   = 0.55 + 0.45 * zNorm;
          const opacity = zNorm < 0.25
            ? 0
            : Math.min(1, (zNorm - 0.25) / 0.3);

          // Centre the card horizontally around cx + xOff
          const left = cx + xOff - (CARD_W * scale) / 2;
          const top  = cy - (el.offsetHeight * scale) / 2;

          el.style.left          = `${Math.round(left)}px`;
          el.style.top           = `${Math.round(top)}px`;
          el.style.transform     = `scale(${scale.toFixed(4)})`;
          el.style.transformOrigin = "top left";
          el.style.opacity       = opacity.toFixed(4);
          el.style.zIndex        = String(Math.round(zNorm * 100));
          el.style.pointerEvents = opacity > 0.3 ? "auto" : "none";
        });
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const openModal  = (f) => { pauseRef.current = true;  setModal(f); };
  const closeModal = ()  => { pauseRef.current = false; setModal(null); };

  return (
    <section className="zf-section">

      {/* ── Header ── */}
      <div className="zf-header">
        <div className="zf-badge">
          <span className="zf-dot" />
          Enterprise Suite
        </div>
        <h2 className="zf-h2">
          Features built to&nbsp;<em className="zf-em">transform</em>
          <br />your business
        </h2>
        <p className="zf-sub">
          Full double-entry accounting — no separate software needed.
        </p>
        <div className="zf-hint">Hover to pause · Click any card for details</div>
      </div>

      {/* ── Carousel stage ── */}
      <div className="zf-stage" ref={stageRef}>
        {FEATURES.map((f, i) => {
          const { Icon } = f;
          const active   = activeIdx === i;
          return (
            <div
              key={f.key}
              ref={(el) => (itemsRef.current[i] = el)}
              className={`zf-card${active ? " zf-card--active" : ""}`}
              onMouseEnter={() => { pauseRef.current = true;  setActiveIdx(i); }}
              onMouseLeave={() => { pauseRef.current = false; setActiveIdx(null); }}
              onClick={() => openModal(f)}
            >
              <div className="zf-bar" />
              <div className="zf-body">

                <div className="zf-top">
                  <div className="zf-icon">
                    <Icon size={22} color="#fff" strokeWidth={1.8} />
                  </div>
                  <span className="zf-tag">{f.tag}</span>
                </div>

                <div className="zf-pills">
                  {f.pills.map((p) => (
                    <span key={p} className="zf-pill">{p}</span>
                  ))}
                </div>

                <h4 className="zf-card-title">{f.title}</h4>
                <p  className="zf-card-intro">{f.intro}</p>

                <ul className="zf-blist">
                  {f.bullets.map((b) => (
                    <li key={b.bold}>
                      <span className="zf-bold">{b.bold}</span>
                      {" — "}
                      {b.text}
                    </li>
                  ))}
                </ul>

                <div className="zf-foot">
                  <div className="zf-fl">
                    <div className="zf-ficon">
                      <Icon
                        size={13}
                        color={active ? "#fff" : "#1338be"}
                        strokeWidth={1.8}
                      />
                    </div>
                    <span className="zf-learn">Learn more</span>
                  </div>
                  <span className="zf-arrow">
                    <ArrowUpRight size={13} />
                  </span>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* ── Modal ── */}
      {modal && (
        <div className="zf-overlay" onClick={closeModal}>
          <div className="zf-modal" onClick={(e) => e.stopPropagation()}>
            <div className="zf-mbar" />
            <button className="zf-close" onClick={closeModal}>
              <X size={13} />
            </button>

            <div className="zf-micon">
              <modal.Icon size={22} color="#fff" strokeWidth={1.8} />
            </div>
            <div className="zf-mtag">{modal.tag}</div>
            <h3 className="zf-mtitle">{modal.title}</h3>
            <p  className="zf-mintro">{modal.intro}</p>

            <ul className="zf-mblist">
              {modal.bullets.map((b) => (
                <li key={b.bold}>
                  <span className="zf-bold">{b.bold}</span>
                  {" — "}
                  {b.text}
                </li>
              ))}
            </ul>

            <button className="zf-cta">
              <modal.Icon size={14} color="#fff" strokeWidth={1.8} />
              Learn more
            </button>
          </div>
        </div>
      )}

    </section>
  );
}