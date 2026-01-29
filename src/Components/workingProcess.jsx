import { useState } from "react";


function ProcessItem({ step, title, description, isOpen, onClick }) {
  return (
    <div className={`process-item ${isOpen ? "active" : ""}`}>
      {isOpen && <div className="process-line"></div>}

      {isOpen && (
        <p className="process-description">{description}</p>
      )}

      <div className="process-bottom">
        <div className="process-title">
          <span className="step">{step}</span>
          <h3>{title}</h3>
        </div>

        <button className="toggle-btn" onClick={onClick}>
          {isOpen ? "−" : "+"}
        </button>
      </div>
    </div>
  );
}

export default function WorkingProcess() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="working-process">
      <div className="process-header">
        <h2>
          <span>Our Working Process</span>
        </h2>
        <p>Step-by-Step Guide to Achieving Your Business Goals</p>
      </div>

      <ProcessItem
        step="01"
        title="Consultation"
        description="During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
        isOpen={openIndex === 0}
        onClick={() => setOpenIndex(openIndex === 0 ? null : 0)}
      />

      <ProcessItem
        step="02"
        title="Research and Strategy Development"
        isOpen={openIndex === 1}
        onClick={() => setOpenIndex(openIndex === 1 ? null : 1)}
      />
    </section>
  );
}
