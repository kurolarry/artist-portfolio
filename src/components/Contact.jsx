export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <h1>Contactez moi </h1>
          <p>
            Pour commander une œuvre, poser une question ou simplement discuter, n'hésitez pas à
            m'écrire.
          </p>
          <div className="contact-social-links" aria-label="Réseaux sociaux">
            <a
              href="https://www.instagram.com/kuro_larry"
              className="contact-card"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (nouvel onglet)"
            >
              <i className="bx bxl-instagram" aria-hidden="true"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/larry-tsampi-tedou-7a1b7b33b"
              className="contact-card"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (nouvel onglet)"
            >
              <i className="bx bxl-linkedin" aria-hidden="true"></i>
            </a>
            <a
              href="https://www.pinterest.com/kuro_larry"
              className="contact-card"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest (nouvel onglet)"
            >
              <i className="bx bxl-pinterest" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <form className="contact-form">
          <label>
            Nom
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Prénom
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            E-mail
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </section>
  );
}
