 import { useState, useEffect, useRef } from "react";

function ContractManagementHeader2() {
  const wordsRef = useRef(["Contacts", "Conversations"]);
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
    <section className="cmh2-section">
      <div className="cmh2-wrap">
        <h2 className="cmh2-title">
          One Place for All Your
          <br />
          <span
            className="cmh2-title-brand"
            style={{
              background: "linear-gradient(135deg, #2a2a72, #1338be)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Contacts  & Conversations
          </span>
        </h2>

        <p className="cmh2-subtitle">
          Most businesses struggle with scattered contact data across emails, spreadsheets, and multiple tools. This leads to lost context, poor communication, and missed opportunities.
        </p>

        <p className="cmh2-guarantee-subtitle">
          The Eazy CRM centralizes all contact information, interactions, and relationships into one unified system — so your team always has the full picture before every conversation.
        </p>

        <div className="cmh2-buttons">
          <button className="cmh2-primary-btn">Start Today! &#8212; It&#39;s Free</button>
        </div>
      </div>
    </section>
  );
}

export default ContractManagementHeader2;