import services from "../data/services";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section>
      <Reveal>
        <h2>Services</h2>
      </Reveal>

      <div className="grid">
        {services.map((item, i) => (
          <Reveal key={i}>
            <div className="card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

