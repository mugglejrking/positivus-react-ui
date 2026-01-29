import { useState } from "react";

const testimonials = [
  "Positivus helped us grow traffic by 200% in 6 months.",
  "Amazing team with clear communication and results.",
  "Highly recommend them for digital marketing services."
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  return (
    <section className="testimonials">
      <h3>Testimonials</h3>
      <p>Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services</p>
      <br />
      <div className="testimonial-box">
        <p>{testimonials[index]}</p>
        <span>— Marketing Director</span>
      </div>

      <div className="dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={index === i ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
