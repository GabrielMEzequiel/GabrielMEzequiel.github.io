
import "./App.css";

export default function App() {
  return (
    <main className="page">
      <section className="hero">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          ALGO NOVO ESTÁ CHEGANDO
        </div>

        <h1>
          Construindo algo
          <br />
          que vale a pena
          <br />
          <span>conhecer.</span>
        </h1>

        <p className="description">
          Meu novo portfólio está em desenvolvimento.
          Em breve, você poderá conhecer meus projetos,
          experiências e um pouco mais sobre meu trabalho.
        </p>
      </section>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} · Desenvolvido com dedicação.
        </span>

        <div className="socials">
          <a
            href="https://github.com/SEU_USUARIO"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/SEU_USUARIO"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
