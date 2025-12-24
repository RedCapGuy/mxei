export default function Hero() {
  return (
    <section className="hero">
      <video autoPlay muted loop playsInline className="hero-video">
        <source src="/media/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="hero-content">
        <h1>MXEI</h1>
        <p>Engineering Innovation Into Reality</p>
      </div>
    </section>
  );
}

