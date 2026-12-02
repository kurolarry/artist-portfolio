export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
            <h1>Bienvenue dans mon univers artistique</h1>
            <p>Moi c'est Larry, je réalise des portraits et je fais des illustrations au crayon avec des styles variés.</p>
            <p>Découvrez mes œuvres et laissez-vous inspirer...</p>
            <a href="#gallery" className="btn">Voir ma galerie</a>
        </div>
        <div className="hero-image">
            <img src="public/images/imghero.jpeg" alt="Larry Art" />
        </div>
      </div>
      <br>
      </br>
    </section>
  );
}