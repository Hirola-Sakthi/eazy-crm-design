 import { useState, useEffect, useRef } from "react";

// ── Meta tags ──
if (typeof document !== "undefined") {
  // Title
  document.title = "GST Billing Software India — Invoicing Inside Your CRM | The Eazy CRM";

  // Meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.name = "description";
    document.head.appendChild(metaDesc);
  }
  metaDesc.content =
    "Generate GST-compliant invoices, sales orders, credit notes, and recurring bills directly inside The Eazy CRM. India's most complete CRM billing solution.";
}

function SalesBillingHero() {
  const wordsRef = useRef(["invoices", "sales orders", "credit notes", "recurring bills"]);
  const [wordIdx, setWordIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const len = wordsRef.current.length;
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIdx((i) => (i + 1) % len);
        setVisible(true);
      }, 220);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="sb-section">
      <div className="sb-wrap">
         {/* <div className="is-eyebrow">
            <span className="is-eyebrow-dot" />
            Everything in one place
          </div> */}

        <h2 className="sb-title">
           GST-compliant 
          <br />
          
          inside&nbsp;<span className="sb-title-brand" style={{ background: 'linear-gradient(135deg, #2a2a72, #1338be)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>The Eazy CRM</span>
        </h2>

        <p className="sb-subtitle">
          Generate&nbsp;
          <span className="sb-rotate-word" style={{ opacity: visible ? 1 : 0 }}>
            {wordsRef.current[wordIdx]}
          </span>
          &nbsp;directly inside your CRM.
        </p>

        <p className="sb-guarantee-subtitle"> Most businesses use one tool for CRM and another for billing — which means data gets re-entered, invoices get delayed, and revenue data is always out of sync. The Eazy CRM eliminates that gap. Generate GST invoices, manage sales orders, handle returns, and track payments — all from the same platform where your deals close.</p>

        <div className="sb-buttons">
          <button className="sb-primary-btn">Start Today! &#8212; It&#39;s Free</button>
        </div>

       </div>
    </section>
  );
}

export default SalesBillingHero;