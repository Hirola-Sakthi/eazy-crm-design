 import React from 'react';
import { CreditCard, BookOpen, Gift, Percent, FileText, BarChart2 } from 'lucide-react';
 
const features = [
  {
    icon: <CreditCard size={26} strokeWidth={1.4} />,
    tag: 'Payments',
    title: 'Invoice Payments',
    desc: "Record partial or full payments with payment method tracking across every transaction. Know exactly what's been paid and what's pending.",
  },
  {
    icon: <BookOpen size={26} strokeWidth={1.4} />,
    tag: 'Ledger',
    title: 'Ledger Management',
    desc: 'Per-client credit/debit tracking across all transactions — always balanced, always clear. A full audit trail at your fingertips.',
  },
  {
    icon: <Gift size={26} strokeWidth={1.4} />,
    tag: 'Credits',
    title: 'Store Credit',
    desc: 'Manage customer store credits applicable to future invoices seamlessly. Reward loyalty and simplify balance adjustments.',
  },
  {
    icon: <Percent size={26} strokeWidth={1.4} />,
    tag: 'Taxation',
    title: 'TCS Management',
    desc: 'Tax Collected at Source computation and tracking, built right into your billing flow. Stay compliant without extra effort.',
  },
  {
    icon: <FileText size={26} strokeWidth={1.4} />,
    tag: 'Branding',
    title: 'Invoice Templates',
    desc: 'Customisable templates with branding and logo — your invoices, your identity. Create a lasting impression with every send.',
  },
  {
    icon: <BarChart2 size={26} strokeWidth={1.4} />,
    tag: 'Analytics',
    title: 'Invoice Aging Dashboard',
    desc: 'Overdue tracking at a glance: Current, 1–30, 31–60, 61–90, and 90+ days. Act before receivables slip through the cracks.',
  },
];

export default function SalesBillServices() {
  return (
    <section className="sbs-section">
        <p className="sbs-label">Services</p>

        <h2 className="sbs-headline">
          Get Paid Faster.{' '}
          <em>Track Every Rupee.</em>
        </h2>

        <p className="sbs-sub">
          Everything you need to manage invoices, payments, and client ledgers —
          crafted for businesses that demand precision.
        </p>
        <span className="sbs-divider" />

        <div className="sbs-grid">
          {features.map((f, i) => (
            <div key={i} className="sbs-card">
              <div className="sbs-card-glow" />
              <div className="sbs-card-glow2" />
              <span className="sbs-card-number">{String(i + 1).padStart(2, '0')}</span>

              <div className="sbs-icon-wrap">{f.icon}</div>
              <span className="sbs-card-tag">{f.tag}</span>
              <h3 className="sbs-card-title">{f.title}</h3>
              <p className="sbs-card-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
  );
}