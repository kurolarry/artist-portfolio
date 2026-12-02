import imgartist from '../assets/images/imgartist.jpeg';
export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-image">
          <img src={imgartist} alt="Larry" />
        </div>
        <div className="about-text">
          <h1>À propos de moi</h1>
          <p>
            # Entre observation, imagination et création. 
          </p>
          <p>
            Je suis un etudiant en informatique passionné par le dessin traditionnel et les arts visuels.
            À travers mes créations, je cherche à donner vie aux idées, aux émotions et 
            aux détails qui attirent mon regard.
          </p>
          <p>
            J'aime particulièrement travailler au crayon, jouer avec les ombres et les textures pour donner 
            du caractère à mes dessins. Mes inspirations vont des mangas japonais, a travers des
            noms comme Takehiko Inoue ou encore Naoki Urasawa, jusqu'au cinema americain,
            en passant par l'estétique Africaine et Européene.
          </p>
          <p>
            Au-delà du dessin, je nourris également un intérêt pour la musique, le cinéma,
            la photographie, la littérature, la bande dessiné, l'informatique et la physique. 
          </p>
        </div>
      </div>
    </section>
  );
}
