import S1 from"../assets/service1.png";
import S2 from"../assets/sevice2.png";



function ServiceCard({ title, bg, image }) {
  return (
    <div className={`service-card ${bg}`}>
      <div className="service-content">
        <h3>{title}</h3>

        <div className="learn-more">
          <span className="arrow">↗</span>
          <span>Learn more</span>
        </div>
      </div>

      <div className="service-image">
        {/* Image placeholder – will differ per card */}
        <img src={image} alt={title} />
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="services">
      <ServiceCard
        title="Search engine optimization"
        bg="light"
        image={S1}  // SEO image goes here later
      />

      <ServiceCard
        title="Pay-per-click advertising"
        bg="green"
        image={S2}   // PPC image goes here later
      />
    </section>
  );
}


