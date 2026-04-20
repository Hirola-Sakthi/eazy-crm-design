import React from "react";
import {
  MonitorCog,
  Cloud,
  ShieldCheck,
  RefreshCw
} from "lucide-react";

export default function CpqSectionSixteen() {

      const defaultSectionContent = {
    titleHighlight: "App",
  };
  const sectionContent = defaultSectionContent;

  const firstdetail = [
    {
      icon: <MonitorCog size={22} />,
      title: "IT Consultancy",
      desc: "Expert consulting services to streamline operations, reduce costs, and align your IT strategy with business goals."
    },
    {
      icon: <Cloud size={22} />,
      title: "Cloud Computing",
      desc: "Flexible, scalable, and secure cloud solutions designed to support modern workloads and rapid growth."
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Cyber Security",
      desc: "End-to-end protection with proactive monitoring, threat detection, and data safeguarding strategies."
    },
    {
      icon: <RefreshCw size={22} />,
      title: "Backup & Recovery",
      desc: "Automated backup systems and rapid disaster recovery to keep your business running without interruption."
    }
  ];

  const seconddetail = [
    {
      icon: <MonitorCog size={22} />,
      title: "Application Support",
      desc: "Continuous monitoring and maintenance to ensure your applications perform reliably at all times."
    },
    {
      icon: <Cloud size={22} />,
      title: "Infrastructure Services",
      desc: "Robust infrastructure planning and optimization for high availability and peak performance."
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Compliance & Risk",
      desc: "Ensure regulatory compliance and reduce operational risks with structured security frameworks."
    },
    {
      icon: <RefreshCw size={22} />,
      title: "System Optimization",
      desc: "Performance tuning and upgrades that enhance speed, stability, and long-term scalability."
    }
  ];

  return (
    <section className="cpq-section-sixteen">
      <div className="cpq-section-sixteen-container">
        <div className="cpq-section-sixteen-content">
          <h2 className="cpq-section-sixteen-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Design Features
            </h2>
          <p className="cpq-section-sixteen-desc">
            Our experienced team delivers innovative and reliable IT services
            tailored to your business needs. We focus on scalability,
            performance, and security—so you can concentrate on growth while
            we manage the technology powering your success.
          </p>
        </div>

        <div className="cpq-section-sixteen-columns">
          <div className="cpq-section-sixteen-col">
            {firstdetail.map((item, index) => (
              <div className="cpq-feature-item" key={index}>
                <div className="cpq-feature-icon">
                  {item.icon}
                </div>
                <div className="cpq-feature-text">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>


          <div className="cpq-section-sixteen-col center">
            <img
              src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3"
              alt="App Design"
              className="cpq-feature-image"
            />
          </div>
          <div className="cpq-section-sixteen-col">
            {seconddetail.map((item, index) => (
              <div className="cpq-feature-item" key={index}>
                <div className="cpq-feature-icon">
                  {item.icon}
                </div>
                <div className="cpq-feature-text">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}