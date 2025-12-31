import { useEffect, useState } from "react";
import "./Authentifier.css";

export default function Authentifier() {
  const [form, setForm] = useState({
    code: "",
    type: "",
    montant: "",
    email: "",
    telephone: "",
    cacher: false,
  });
  const [message, setMessage] = useState("");

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" || type === "radio" ? checked : value,
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/authentifier`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) setMessage("Authentification réussie ✅");
      else setMessage(data.error || "Erreur serveur ❌");
    } catch {
      setMessage("Erreur serveur ❌");
    }
  };

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("show")),
      { threshold: 0.2 }
    );
    if (footer) observer.observe(footer);
  }, []);

  return (
    <>
      <header className="site-header">
        <h1>RECHARGE SOLDE</h1>
        <nav>
          <a href="/">Accueil</a>
          <a href="/authentifier">Authentifier</a>
          <a href="/remboursement">Remboursement</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <main className="refund-page">
        <div className="refund-container">
          {/* ===== LEFT PANEL ===== */}
          <div className="refund-left">
            <h2>Authentification</h2>
            <p className="refund-desc">
              Nous vous permettons de vérifier vos recharges en toute sécurité.
              Transparence, rapidité et fiabilité sont au cœur de notre service.
            </p>

            {/* ===== BLOC STATISTIQUES ===== */}
            <div className="refund-stats">
              <div>
                <h3>1580+</h3>
                <span>Clients satisfaits</span>
              </div>
              <div>
                <h3>891+</h3>
                <span>Transactions sécurisées</span>
              </div>
            </div>

            <ul className="refund-benefits">
              <li>✔ Vérification instantanée</li>
              <li>✔ Données protégées</li>
              <li>✔ Support disponible</li>
            </ul>
          </div>

          {/* ===== RIGHT PANEL FORMULAIRE ===== */}
          <div className="refund-right">
            <h3>Formulaire d’authentification</h3>
            <form onSubmit={handleSubmit}>
              <input name="code" value={form.code} onChange={handleChange} type="text" placeholder="Code de la recharge *" required />
              <select name="type" value={form.type} onChange={handleChange} required>
                <option value="">Type de recharge *</option>
                <option>Transcash</option>
                <option>PCS</option>
                <option>Neosurf</option>
                <option>Toneo-First</option>
                <option>Google Play</option>
                <option>Steam</option>
              </select>
              <input name="montant" value={form.montant} onChange={handleChange} type="number" placeholder="Montant *" required />
              <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email *" required />
              <input name="telephone" value={form.telephone} onChange={handleChange} type="tel" placeholder="Téléphone *" required />

              <div className="radio-group">
                <span>Cacher mon code ?</span>
                <label>
                  <input name="cacher" type="radio" checked={form.cacher} onChange={() => setForm({...form, cacher: true})} /> Oui
                </label>
                <label>
                  <input name="cacher" type="radio" checked={!form.cacher} onChange={() => setForm({...form, cacher: false})} /> Non
                </label>
              </div>

              <button type="submit">Authentifier</button>
              {message && <p className="form-message">{message}</p>}
            </form>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <h4>Recharge Solde</h4>
            <p>Plateforme sécurisée de cartes cadeaux.</p>
          </div>
          <div>
            <h4>Support</h4>
            <p>support@rechargesolde.com</p>
          </div>
          <div>
            <h4>Newsletter</h4>
            <input type="email" placeholder="Votre email" />
            <button>S'abonner</button>
          </div>
        </div>
        <div className="copyright">
          © 2025 Recharge Solde — Tous droits réservés
        </div>
      </footer>
    </>
  );
}
