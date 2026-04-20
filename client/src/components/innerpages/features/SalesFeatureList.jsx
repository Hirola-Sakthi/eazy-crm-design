  
import CardImg1 from "/assets/images/common/encrypted-card-image-1.svg";
import CardImg2 from "/assets/images/common/encrypted-card-image-2.png";
import CardImg3 from "/assets/images/common/encrypted-card-image-1.svg";
import CardImg4 from "/assets/images/common/encrypted-card-image-2.png";
import CardImg5 from "/assets/images/common/encrypted-card-image-1.svg";
import CardImg6 from "/assets/images/common/encrypted-card-image-2.png";

 const cards = [
  {
    title: "GST Sales Invoices",
    desc: "Compliant invoices with line items, tax breakup, and TCS/TDS handling.",
    img: CardImg1,
  },
  {
    title: "Bill of Supply",
    desc: "Create invoices for exempt or nil-rated goods without tax components.",
    img: CardImg2,
  },
  {
    title: "Export Invoices",
    desc: "Generate international invoices with multi-currency conversion support.",
    img: CardImg3,
  },
  {
    title: "SEZ Invoices",
    desc: "Zero-rated invoicing designed for Special Economic Zone transactions.",
    img: CardImg4,
  },
  {
    title: "Proforma Invoices",
    desc: "Send pre-sale estimates and convert them into final invoices in one click.",
    img: CardImg5,
  },
  {
    title: "Delivery Challans",
    desc: "Create dispatch documents without invoices for shipment tracking.",
    img: CardImg6,
  },
  {
    title: "e-Invoicing",
    desc: "IRP-integrated e-invoice generation with seamless IRN management.",
    img: CardImg6,
  },
];

export default function SalesFeatureList() {
  const defaultSectionContent = {
    titleHighlight: "All in one place",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="sales-feature-section">
      <div className="sales-feature-container">
        <h2 className="sales-feature-title">
          Every Invoice Type India Requires <br />
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
        </h2>

        <div className="sales-feature-grid">
          {cards.map((card, index) => (
            <div className="sales-feature-card" key={index}>
              <div className="sales-feature-card-image">
                <img src={card.img} alt={card.title} />
              </div>
              <div className="sales-feature-card-content">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}