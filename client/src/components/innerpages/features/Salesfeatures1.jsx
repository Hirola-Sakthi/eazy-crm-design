 import React, { useState } from 'react';
import {
  Plus,
  Warehouse,
  Activity,
  SlidersHorizontal,
  History,
  BadgeDollarSign,
  PackageX,
} from 'lucide-react';
  
const sectionData = {
  badge: 'FEATURE LIST',
  title: 'Full Warehouse & Stock Control',
  blocks: [
    {
      id: 'block-1',
          image: "https://picsum.photos/seed/product1/400/300",
    //    image: "/assets/images/common/products/img-01.jpg",
      features: [
        {
          id: 'b1-item-1',
          icon: <Warehouse size={15} />,
          title: 'Multi-Warehouse Management',
          content:
            "Track stock across multiple godowns with per-location balances. Know exactly what's available at every site in real time — no spreadsheets, no guesswork.",
        },
        {
          id: 'b1-item-2',
          icon: <Activity size={15} />,
          title: 'Real-Time Stock Tracking',
          content:
            'Opening stock, sales count, purchases, and stock value — all updated live as transactions happen, giving you a single source of truth across your entire operation.',
        },
        {
          id: 'b1-item-3',
          icon: <SlidersHorizontal size={15} />,
          title: 'Stock Adjustments',
          content:
            'Add or reduce stock with reason, notes, and batch selection. Every adjustment is logged with context so your team always knows why inventory changed.',
        },
        {
          id: 'b1-item-4',
          icon: <History size={15} />,
          title: 'Stock History',
          content:
            'Complete audit trail of every movement with before and after quantities. Trace any discrepancy back to its source in seconds — full accountability, zero blind spots.',
        },
        {
          id: 'b1-item-5',
          icon: <BadgeDollarSign size={15} />,
          title: 'Stock Valuation',
          content:
            'Weighted average cost calculation across all products gives you accurate inventory valuation at any point in time — essential for financial reporting and margin analysis.',
        },
        {
          id: 'b1-item-6',
          icon: <PackageX size={15} />,
          title: 'Dead Stock Detection',
          content:
            'Identify non-moving products with cost-of-capital impact so you can act before slow inventory eats into your margins. Turn dead stock into decisions.',
        },
      ],
    },
    {
      id: 'block-2',
      image: '/assets/warehouse-feature-2.png',
      features: [
        {
          id: 'b2-item-1',
          icon: <Warehouse size={15} />,
          title: 'Multi-Warehouse Management',
          content:
            "Track stock across multiple godowns with per-location balances. Know exactly what's available at every site in real time — no spreadsheets, no guesswork.",
        },
        {
          id: 'b2-item-2',
          icon: <Activity size={15} />,
          title: 'Real-Time Stock Tracking',
          content:
            'Opening stock, sales count, purchases, and stock value — all updated live as transactions happen, giving you a single source of truth across your entire operation.',
        },
        {
          id: 'b2-item-3',
          icon: <SlidersHorizontal size={15} />,
          title: 'Stock Adjustments',
          content:
            'Add or reduce stock with reason, notes, and batch selection. Every adjustment is logged with context so your team always knows why inventory changed.',
        },
        {
          id: 'b2-item-4',
          icon: <History size={15} />,
          title: 'Stock History',
          content:
            'Complete audit trail of every movement with before and after quantities. Trace any discrepancy back to its source in seconds — full accountability, zero blind spots.',
        },
        {
          id: 'b2-item-5',
          icon: <BadgeDollarSign size={15} />,
          title: 'Stock Valuation',
          content:
            'Weighted average cost calculation across all products gives you accurate inventory valuation at any point in time — essential for financial reporting and margin analysis.',
        },
        {
          id: 'b2-item-6',
          icon: <PackageX size={15} />,
          title: 'Dead Stock Detection',
          content:
            'Identify non-moving products with cost-of-capital impact so you can act before slow inventory eats into your margins. Turn dead stock into decisions.',
        },
      ],
    },
    {
      id: 'block-3',
      image: '/assets/warehouse-feature-3.png',
      features: [
        {
          id: 'b3-item-1',
          icon: <Warehouse size={15} />,
          title: 'Multi-Warehouse Management',
          content:
            "Track stock across multiple godowns with per-location balances. Know exactly what's available at every site in real time — no spreadsheets, no guesswork.",
        },
        {
          id: 'b3-item-2',
          icon: <Activity size={15} />,
          title: 'Real-Time Stock Tracking',
          content:
            'Opening stock, sales count, purchases, and stock value — all updated live as transactions happen, giving you a single source of truth across your entire operation.',
        },
        {
          id: 'b3-item-3',
          icon: <SlidersHorizontal size={15} />,
          title: 'Stock Adjustments',
          content:
            'Add or reduce stock with reason, notes, and batch selection. Every adjustment is logged with context so your team always knows why inventory changed.',
        },
        {
          id: 'b3-item-4',
          icon: <History size={15} />,
          title: 'Stock History',
          content:
            'Complete audit trail of every movement with before and after quantities. Trace any discrepancy back to its source in seconds — full accountability, zero blind spots.',
        },
        {
          id: 'b3-item-5',
          icon: <BadgeDollarSign size={15} />,
          title: 'Stock Valuation',
          content:
            'Weighted average cost calculation across all products gives you accurate inventory valuation at any point in time — essential for financial reporting and margin analysis.',
        },
        {
          id: 'b3-item-6',
          icon: <PackageX size={15} />,
          title: 'Dead Stock Detection',
          content:
            'Identify non-moving products with cost-of-capital impact so you can act before slow inventory eats into your margins. Turn dead stock into decisions.',
        },
      ],
    },
    {
      id: 'block-4',
      image: '/assets/warehouse-feature-4.png',
      features: [
        {
          id: 'b4-item-1',
          icon: <Warehouse size={15} />,
          title: 'Multi-Warehouse Management',
          content:
            "Track stock across multiple godowns with per-location balances. Know exactly what's available at every site in real time — no spreadsheets, no guesswork.",
        },
        {
          id: 'b4-item-2',
          icon: <Activity size={15} />,
          title: 'Real-Time Stock Tracking',
          content:
            'Opening stock, sales count, purchases, and stock value — all updated live as transactions happen, giving you a single source of truth across your entire operation.',
        },
        {
          id: 'b4-item-3',
          icon: <SlidersHorizontal size={15} />,
          title: 'Stock Adjustments',
          content:
            'Add or reduce stock with reason, notes, and batch selection. Every adjustment is logged with context so your team always knows why inventory changed.',
        },
        {
          id: 'b4-item-4',
          icon: <History size={15} />,
          title: 'Stock History',
          content:
            'Complete audit trail of every movement with before and after quantities. Trace any discrepancy back to its source in seconds — full accountability, zero blind spots.',
        },
        {
          id: 'b4-item-5',
          icon: <BadgeDollarSign size={15} />,
          title: 'Stock Valuation',
          content:
            'Weighted average cost calculation across all products gives you accurate inventory valuation at any point in time — essential for financial reporting and margin analysis.',
        },
        {
          id: 'b4-item-6',
          icon: <PackageX size={15} />,
          title: 'Dead Stock Detection',
          content:
            'Identify non-moving products with cost-of-capital impact so you can act before slow inventory eats into your margins. Turn dead stock into decisions.',
        },
      ],
    },
    {
      id: 'block-5',
      image: '/assets/warehouse-feature-5.png',
      features: [
        {
          id: 'b5-item-1',
          icon: <Warehouse size={15} />,
          title: 'Multi-Warehouse Management',
          content:
            "Track stock across multiple godowns with per-location balances. Know exactly what's available at every site in real time — no spreadsheets, no guesswork.",
        },
        {
          id: 'b5-item-2',
          icon: <Activity size={15} />,
          title: 'Real-Time Stock Tracking',
          content:
            'Opening stock, sales count, purchases, and stock value — all updated live as transactions happen, giving you a single source of truth across your entire operation.',
        },
        {
          id: 'b5-item-3',
          icon: <SlidersHorizontal size={15} />,
          title: 'Stock Adjustments',
          content:
            'Add or reduce stock with reason, notes, and batch selection. Every adjustment is logged with context so your team always knows why inventory changed.',
        },
        {
          id: 'b5-item-4',
          icon: <History size={15} />,
          title: 'Stock History',
          content:
            'Complete audit trail of every movement with before and after quantities. Trace any discrepancy back to its source in seconds — full accountability, zero blind spots.',
        },
        {
          id: 'b5-item-5',
          icon: <BadgeDollarSign size={15} />,
          title: 'Stock Valuation',
          content:
            'Weighted average cost calculation across all products gives you accurate inventory valuation at any point in time — essential for financial reporting and margin analysis.',
        },
        {
          id: 'b5-item-6',
          icon: <PackageX size={15} />,
          title: 'Dead Stock Detection',
          content:
            'Identify non-moving products with cost-of-capital impact so you can act before slow inventory eats into your margins. Turn dead stock into decisions.',
        },
      ],
    },
    {
      id: 'block-6',
      image: '/assets/warehouse-feature-6.png',
      features: [
        {
          id: 'b6-item-1',
          icon: <Warehouse size={15} />,
          title: 'Multi-Warehouse Management',
          content:
            "Track stock across multiple godowns with per-location balances. Know exactly what's available at every site in real time — no spreadsheets, no guesswork.",
        },
        {
          id: 'b6-item-2',
          icon: <Activity size={15} />,
          title: 'Real-Time Stock Tracking',
          content:
            'Opening stock, sales count, purchases, and stock value — all updated live as transactions happen, giving you a single source of truth across your entire operation.',
        },
        {
          id: 'b6-item-3',
          icon: <SlidersHorizontal size={15} />,
          title: 'Stock Adjustments',
          content:
            'Add or reduce stock with reason, notes, and batch selection. Every adjustment is logged with context so your team always knows why inventory changed.',
        },
        {
          id: 'b6-item-4',
          icon: <History size={15} />,
          title: 'Stock History',
          content:
            'Complete audit trail of every movement with before and after quantities. Trace any discrepancy back to its source in seconds — full accountability, zero blind spots.',
        },
        {
          id: 'b6-item-5',
          icon: <BadgeDollarSign size={15} />,
          title: 'Stock Valuation',
          content:
            'Weighted average cost calculation across all products gives you accurate inventory valuation at any point in time — essential for financial reporting and margin analysis.',
        },
        {
          id: 'b6-item-6',
          icon: <PackageX size={15} />,
          title: 'Dead Stock Detection',
          content:
            'Identify non-moving products with cost-of-capital impact so you can act before slow inventory eats into your margins. Turn dead stock into decisions.',
        },
      ],
    },
  ],
};

/* Per-block accordion — each block manages its own open state */
const FeatureBlock = ({ block, index }) => {
  const isReversed = index % 2 !== 0; // even → image left, odd → image right
  const [openId, setOpenId] = useState(block.features[0].id);

  const toggle = (id) => {
    if (id !== openId) setOpenId(id);
  };

  const imageCol = (
    <div className="sf1-image-wrap">
      <img src={block.image}  className="sf1-image" />
    </div>
  );

  const accordionCol = (
    <div className="sf1-accordion">
      {block.features.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`sf1-accordion-item${isOpen ? ' sf1-accordion-item--open' : ''}`}
          >
            <button
              className="sf1-accordion-item__header"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
            >
              <span className="sf1-accordion-item__left">
                {item.icon && (
                  <span className="sf1-accordion-item__feature-icon">
                    {item.icon}
                  </span>
                )}
                <span className="sf1-accordion-item__title">{item.title}</span>
              </span>
              <span className="sf1-accordion-item__icon">
                <Plus size={14} strokeWidth={2.5} />
              </span>
            </button>

            <div className="sf1-accordion-item__body">
              <p>{item.content}</p>
            </div>

            <div className="sf1-accordion-item__bar" />
          </div>
        );
      })}
    </div>
  );

  return (
    <div className={`sf1-block ${isReversed ? 'sf1-block--reversed' : ''}`}>
      {isReversed ? (
        <>
          {accordionCol}
          {imageCol}
        </>
      ) : (
        <>
          {imageCol}
          {accordionCol}
        </>
      )}
    </div>
  );
};

const SalesFeatures1 = () => (
  <section className="sf1-section">
    <p className="sf1-section__badge">{sectionData.badge}</p>
    <h2 className="sf1-section__title">{sectionData.title}</h2>

    <div className="sf1-blocks">
      {sectionData.blocks.map((block, index) => (
        <FeatureBlock key={block.id} block={block} index={index} />
      ))}
    </div>
  </section>
);

export default SalesFeatures1;