import { useState, useEffect, useRef, useCallback } from "react";

const DURATION = 8000;

const features = [
  {
    id: "gst-invoices",
     title: "GST Sales Invoices",
    accent: "#1338be",
    avatarBg: "#1338be",
    initials: "GST",
    userName: "Indian Businesses",
    userRole: "GST Compliant",
    bgFrom: "#dbeafe",
    bgTo: "#e8f0fe",
    metaTag: "GSTIN Verified · B2B & B2C",
    description:
      "Generate fully GST-compliant invoices with itemised tax breakdowns, auto-calculations, and formats accepted by the Indian tax authority. Eliminate manual errors and reduce filing effort with smart automation built for Indian businesses of all sizes.",
    points: [
      "Line-item tax breakup (CGST, SGST, IGST)",
      "TCS / TDS support",
      "Auto GST calculations",
      "Compliance-ready formats",
      "GSTIN validation on save",
      "Bulk invoice generation",
    ],
    ext: [
      "Supports all GST invoice types including tax invoices, revised invoices, and credit/debit notes.",
      "Includes complete audit trail for every transaction.",
      "Fully compliant with GST regulations.",
    ],
    fields: [
      { label: "Invoice Type", val: "Tax Invoice" },
      { label: "Place of Supply", val: "Maharashtra" },
      { label: "GSTIN", val: "27AAAPZ0123A" },
      { label: "Tax Rate", val: "18% GST" },
    ],
    badge: "GSTIN Verified",
    badgeType: "blue",
    tableRows: [
      ["CGST 9%", "₹810"],
      ["SGST 9%", "₹810"],
      ["Total GST", "₹1,620"],
    ],
  },
  {
    id: "bill-of-supply",
    title: "Bill of Supply",
    accent: "#1338be",
    avatarBg: "#1338be",
    initials: "BS",
    userName: "Exempt Businesses",
    userRole: "No Tax Invoices",
    bgFrom: "#dbeafe",
    bgTo: "#e8f0fe",
    metaTag: "Nil-Rated · Exempt · Composition",
    description:
      "Create clean invoices for exempt, nil-rated, or composition scheme dealers where GST is not applicable. Automatically tags the correct reason for non-taxation and keeps your records audit-ready without any manual intervention.",
    points: [
      "No GST applied",
      "Clean documentation",
      "Compliance for exempt sales",
      "Easy conversion workflows",
      "Composition dealer support",
      "Reason for exemption auto-filled",
    ],
    ext: ["Ideal for composition scheme dealers, suppliers of exempt goods and services, and exporters under specific schemes."],
    fields: [
      { label: "Doc Type", val: "Bill of Supply" },
      { label: "Reason", val: "Exempt Supply" },
      { label: "Category", val: "Composition" },
      { label: "GST", val: "Not Applicable" },
    ],
    badge: "Tax Exempt",
    badgeType: "green",
    tableRows: [
      ["Base Amount", "₹9,000"],
      ["GST", "—"],
      ["Net Total", "₹9,000"],
    ],
  },
  {
    id: "export-invoices",
    title: "Export Invoices",
    accent: "#1338be",
    avatarBg: "#1338be",
    initials: "EXP",
    userName: "Global Sellers",
    userRole: "International",
    bgFrom: "#dbeafe",
    bgTo: "#e8f0fe",
    metaTag: "Multi-Currency · Zero-Rated GST",
    description:
      "Handle cross-border invoicing with support for multiple currencies, real-time exchange rates, and export-compliant documentation. Generate shipping bills and LUT-referenced zero-rated invoices from a single workflow.",
    points: [
      "Multi-currency support",
      "Real-time exchange rate handling",
      "Export documentation (LUT/Bond)",
      "Zero-rated GST",
      "Shipping bill reference",
      "Incoterms & port of loading",
    ],
    ext: ["Integrated with customs and DGFT documentation standards. Supports FIRC reconciliation and foreign remittance tracking."],
    fields: [
      { label: "Currency", val: "USD / EUR / GBP" },
      { label: "GST Treatment", val: "Zero Rated" },
      { label: "Export Type", val: "With Payment" },
      { label: "LUT No.", val: "AD270424..." },
    ],
    badge: "Zero Rated",
    badgeType: "blue",
    tableRows: [
      ["USD Amount", "$2,400"],
      ["Exchange Rate", "₹83.20"],
      ["INR Equivalent", "₹1,99,680"],
    ],
  },
  {
    id: "sez-invoices",
    title: "SEZ Invoices",
    accent: "#1338be",
    avatarBg: "#1338be",
    initials: "SEZ",
    userName: "SEZ Units",
    userRole: "Zero Rated",
    bgFrom: "#dbeafe",
    bgTo: "#e8f0fe",
    metaTag: "SEZ Developer · SEZ Unit",
    description:
      "Issue zero-rated invoices for supplies made to or from Special Economic Zones. Automatically applies the correct GST treatment, generates proper documentation, and maintains segregated records required for SEZ audits.",
    points: [
      "SEZ compliance",
      "Zero GST structure",
      "Proper documentation",
      "Audit-ready records",
      "Developer & unit distinction",
      "Letter of Undertaking linking",
    ],
    ext: ["Supports both SEZ Developer and SEZ Unit billing scenarios with automatic form generation and submission-ready exports."],
    fields: [
      { label: "Supply Type", val: "SEZ with Payment" },
      { label: "GST", val: "Zero Rated" },
      { label: "SEZ Type", val: "Developer" },
      { label: "IGST Paid", val: "Under Bond" },
    ],
    badge: "SEZ Verified",
    badgeType: "blue",
    tableRows: [
      ["Taxable Value", "₹50,000"],
      ["IGST", "₹0"],
      ["Invoice Total", "₹50,000"],
    ],
  },
  {
    id: "proforma-invoices",
    title: "Proforma Invoices",
    accent: "#1338be",
    avatarBg: "#1338be",
    initials: "PF",
    userName: "Sales Teams",
    userRole: "Pre-Sale Docs",
    bgFrom: "#dbeafe",
    bgTo: "#e8f0fe",
    metaTag: "Quote → Invoice · 1-Click Convert",
    description:
      "Send professional pre-sale estimates to customers before the actual supply. Once approved, convert proformas into tax invoices in a single click — preserving all line items, tax details, and customer information without re-entry.",
    points: [
      "Quote to invoice conversion",
      "Editable drafts",
      "Approval workflows",
      "Customer sharing via link",
      "Validity period & expiry tracking",
      "Version history & revision log",
    ],
    ext:["Supports multi-stage approval for enterprise teams. Customers can accept, reject, or request revision directly from the shared link."],
    fields: [
      { label: "Status", val: "Awaiting Approval" },
      { label: "Valid Until", val: "31 Mar 2025" },
      { label: "Version", val: "v2 (Revised)" },
      { label: "Convert", val: "1-Click to Invoice" },
    ],
    badge: "Pending Approval",
    badgeType: "blue",
    tableRows: [
      ["Subtotal", "₹24,000"],
      ["GST 18%", "₹4,320"],
      ["Proforma Total", "₹28,320"],
    ],
  },
  {
    id: "delivery-challans",
    title: "Delivery Challans",
    accent: "#1338be",
    avatarBg: "#1338be",
    initials: "DC",
    userName: "Logistics Teams",
    userRole: "Dispatch Tracking",
    bgFrom: "#dbeafe",
    bgTo: "#e8f0fe",
    metaTag: "Job Work · Intra-Branch · Returns",
    description:
      "Generate goods movement documents for dispatches that don't require immediate invoicing — such as job work, loan/approval movements, or intra-company transfers. Link challans back to invoices once billing is due for complete traceability.",
    points: [
      "Goods movement tracking",
      "No billing required upfront",
      "Linked invoicing later",
      "Transport compliance",
      "E-way bill integration",
      "Challan-to-invoice reconciliation",
    ],
    ext: ["Supports job work in/out, supply on approval, and branch transfer scenarios. Automatic e-way bill threshold check on save."],
    fields: [
      { label: "Challan Type", val: "Job Work Outward" },
      { label: "Vehicle No.", val: "MH12AB1234" },
      { label: "E-Way Bill", val: "Auto Generated" },
      { label: "Linked Invoice", val: "Pending" },
    ],
    badge: "In Transit",
    badgeType: "blue",
    tableRows: [
      ["Items Dispatched", "12 Units"],
      ["Challan Value", "₹18,500"],
      ["E-Way Bill", "EWB-2412..."],
    ],
  },
  {
    id: "e-invoicing",
    title: "e-Invoicing (IRP)",
    accent: "#1338be",
    avatarBg: "#1338be",
    initials: "EINV",
    userName: "GST Registered",
    userRole: "IRP Integrated",
    bgFrom: "#dbeafe",
    bgTo: "#e8f0fe",
    metaTag: "IRP Direct · IRN Auto-Fetch",
    description:
      "Generate government-mandated e-invoices through direct IRP integration. Automatically fetch IRN numbers, embed QR codes, and sync invoice status in real time — ensuring your invoices are valid, verifiable, and government-compliant.",
    points: [
      "IRN generation",
      "QR code embedding",
      "Real-time IRP sync",
      "Government compliant",
      "Cancellation within 24hrs",
      "GSTR-1 auto-populate",
    ],
    ext: ["Supports all mandatory e-invoicing fields as per GSTN schema v1.1. Bulk push to IRP with error resolution workflows built in."],
    fields: [
      { label: "IRN Status", val: "Generated" },
      { label: "IRP Portal", val: "Live Sync" },
      { label: "QR Code", val: "Embedded" },
      { label: "GSTR-1", val: "Auto-Filled" },
    ],
    badge: "IRN Active",
    badgeType: "green",
    tableRows: [
      ["IRN", "6abc12...ef89"],
      ["Ack No.", "232410...0012"],
      ["Ack Date", "27-03-2025"],
    ],
  },
];

 
function DummyImage({ feature }) {
  return (
    <div className="di-wrap">
      <img
        src={feature.image}
        alt={feature.title}
        className="di-img"
      />
    </div>
  );
}
/* ── Main Section ── */
export default function FeatureSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const timerRef = useRef(null);

  const runTimer = useCallback(() => {
    const start = performance.now();
    const tick = (now) => {
      const pct = Math.min(((now - start) / DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    timerRef.current = setTimeout(() => {
      setActiveIdx((p) => (p + 1) % features.length);
    }, DURATION);
  }, []);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(timerRef.current);
    setProgress(0);
    runTimer();
    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(timerRef.current);
    };
  }, [activeIdx, runTimer]);

  const active = features[activeIdx];

  return (
    <section className="fa-section">
      {/* ── ROW 1 : Nav List (left) + Header (right) ── */}
      <div className="fa-row1">
        {/* LEFT — feature nav list */}
        <nav className="fa-nav">
          {features.map((f, i) => {
            const isActive = i === activeIdx;
            return (
              <div
                key={f.id}
                className={`fa-nav-item${isActive ? " active" : ""}`}
                onClick={() => setActiveIdx(i)}
              >
                <div
                  className="fa-nav-dot"
                  style={isActive ? { background: "#1338be" } : {}}
                />
                <span className="fa-nav-label">{f.title}</span>
                <div className="fa-nav-track">
                  <div
                    className="fa-nav-fill"
                    style={{
                      width: isActive ? `${progress}%` : "0%",
                      background: "#1338be",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </nav>

        {/* RIGHT — heading block */}
        <div className="fa-head">
          <span className="fa-eyebrow">Platform</span>
          <h2 className="fa-heading">
            <span className="fa-heading-hi">Capture,</span> qualify,
            <br />
            and convert every lead with ease
          </h2>
          <p className="fa-heading-sub">
            One platform for every invoice type your business needs — from GST
            to exports, all compliant and automated.
          </p>
        </div>
      </div>

      {/* ── ROW 2 : Image ── */}
      <div className="fa-row2">
        {/* LEFT — image box */}
        <div className="fa-imgbox">
          <DummyImage feature={active} key={active.id} />
        </div>

        {/* RIGHT —  */}
        <div className="fa-content-offset">
          <div className="fa-content" key={active.id + "-content"}>
            <div className="fa-content-meta">{active.metaTag}</div>
            <div className="fa-content-title">{active.title}</div>
            <p className="fa-content-desc">{active.description}</p>
            <ul className="fa-content-list">
              {active.points.map((pt, i) => (
                <li key={i}>
                  <span className="fa-bullet" />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="fa-content-ext">
              {active.ext.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
