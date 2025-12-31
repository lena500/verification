import { Link } from "react-router-dom";
import { useEffect } from "react";
import "./home.css";

function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll(".card, .service, footer");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));
  }, []);

  const cartes = [
    { src: "/transcash.png", alt: "Transcash", url: "https://cartedirecte.fr/cartes-de-paiement/transcash" },
    { src: "/pcs.png", alt: "PCS", url: "https://cartedirecte.fr/cartes-de-paiement/carte-pcs" },
    { src: "/neosurf.png", alt: "Neosurf", url: "https://cartedirecte.fr/cartes-de-paiement/neosurf" },
    { src: "/Toneo.png", alt: "Toneo", url: "https://cartedirecte.fr/cartes-de-paiement/toneo-first" },
    { src: "/steam.jpg", alt: "Steam", url: "https://cartedirecte.fr/gaming/steam" },
    { src: "/google.jpg", alt: "Google Play", url: "https://cartedirecte.fr/gaming/google-play" },
    { src: "/apple.jpg", alt: "Apple", url: "https://cartedirecte.fr/cartes-cadeaux/apple-gift-card" },
    { src: "/paysafe.png", alt: "Paysafe", url: "https://cartedirecte.fr/cartes-de-paiement/paysafecard" },
    { src: "/amazon.avif", alt: "Amazon", url: "https://cartedirecte.fr/cartes-cadeaux/amazon" },
  ];

  return (
    <>
      <header className="site-header">
        <h1>RECHARGE SOLDE</h1>
        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/authentifier">Authentifier</Link>
          <Link to="/remboursement">Remboursement</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <div className="hero">
        <div className="hero-content">
          <h2>Bienvenue sur notre plateforme</h2>
          <p>Achetez, vérifiez et remboursez vos cartes cadeaux en toute sécurité, rapidement et simplement.</p>
          <div className="hero-buttons">
            <Link to="/authentifier">Vérifier un solde</Link>
            <Link to="/remboursement" className="secondary">Remboursement</Link>
          </div>
        </div>
      </div>

      <section>
        <h3>Cartes Cadeaux Disponibles</h3>
        <div className="cards-grid">
          {cartes.map((carte, idx) => (
            <div className="card" key={idx}>
              <a href={carte.url} target="_blank" rel="noopener noreferrer">
                <img src={carte.src} alt={carte.alt} />
                <span className="card-btn">Payer</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Nos Services</h3>
        <div className="services">
          <div className="service">
            <img src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png" alt="Authentification" />
            <h4>Authentification</h4>
            <p>Vérification rapide et sécurisée de vos cartes cadeaux.</p>
          </div>
          <div className="service">
            <img src="https://cdn-icons-png.flaticon.com/512/126/126083.png" alt="Remboursement" />
            <h4>Remboursement</h4>
            <p>Demandez le remboursement de vos cartes non utilisées.</p>
          </div>
          <div className="service">
            <img src="https://cdn-icons-png.flaticon.com/512/724/724715.png" alt="Support" />
            <h4>Support Client</h4>
            <p>Notre équipe est disponible pour vous accompagner.</p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <h5>Recharge Solde</h5>
            <p>Solution fiable pour cartes cadeaux.</p>
          </div>
          <div>
            <h5>Contact</h5>
            <p>support@rechargesolde.com</p>
          </div>
          <div>
            <h5>Newsletter</h5>
            <input type="email" placeholder="Votre email" />
            <button onClick={async e => {
              const email = e.target.previousSibling.value;
              if (!email) return;
              try {
                await fetch(`${import.meta.env.VITE_API_URL}/api/newsletter`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email }),
                });
                alert("Inscription newsletter réussie ✅");
                e.target.previousSibling.value = "";
              } catch {
                alert("Erreur lors de l'inscription ❌");
              }
            }}>S'abonner</button>
          </div>
        </div>
        <div className="copyright">
          © 2025 Recharge Solde — Tous droits réservés
        </div>
      </footer>
    </>
  );
}

export default Home;

