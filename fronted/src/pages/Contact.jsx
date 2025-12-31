import { useEffect, useRef, useState } from "react";
import "./Contact.css";

export default function Contact() {
  const footerRef = useRef(null);
  const [form, setForm] = useState({ nom: "", prenom: "", email: "", message: "", bot: "" });
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  // Animation footer
  useEffect(() => {
    const handleScroll = () => {
      if (!footerRef.current) return;
      const footerTop = footerRef.current.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (footerTop < windowHeight - 50) {
        footerRef.current.classList.add("show");
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Gestion des inputs
  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Envoi du formulaire
  const handleSubmit = async e => {
    e.preventDefault();
    if (form.bot) return; // honeypot anti-bot
    setLoading(true);
    setResponseMsg("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setResponseMsg("✅ Message envoyé avec succès");
        setForm({ nom: "", prenom: "", email: "", message: "", bot: "" });
      } else {
        setResponseMsg(data.error || "❌ Erreur lors de l’envoi");
      }
    } catch {
      setResponseMsg("❌ Erreur lors de l’envoi");
    }
    setLoading(false);
  };

  // Newsletter
  const handleNewsletter = async e => {
    const email = e.target.previousSibling.value;
    if (!email) return;
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/api/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      alert("Inscription newsletter réussie ✅");
      e.target.previousSibling.value = "";
    } catch {
      alert("Erreur newsletter ❌");
    }
  };

  return (
    <>
      {/* HEADER */}
      <header className="site-header">
        <h1>RECHARGE SOLDE</h1>
        <nav>
          <a href="/">Accueil</a>
          <a href="/authentifier">Authentifier</a>
          <a href="/remboursement">Remboursement</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      {/* MAIN */}
      <main className="contact-page">
        <h2 className="contact-title">CONTACTEZ-NOUS</h2>

        <div className="contact-container">
          {/* Formulaire */}
          <div className="contact-form">
            <form onSubmit={handleSubmit} autoComplete="off">
              <input type="text" name="bot" value={form.bot} onChange={handleChange} style={{ display: "none" }} />
              <label>Nom *</label>
              <input name="nom" value={form.nom} onChange={handleChange} placeholder="Nom" required />
              
              <label>Prénom *</label>
              <input name="prenom" value={form.prenom} onChange={handleChange} placeholder="Prénom" required />
              
              <label>Email *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Adresse email" required />
              
              <label>Message *</label>
              <textarea name="message" value={form.message} onChange={handleChange} placeholder="Entrez votre message" rows="4" required></textarea>
              
              <button type="submit" disabled={loading}>{loading ? "Envoi..." : "Envoyer"}</button>
              {responseMsg && <p className="form-message">{responseMsg}</p>}
            </form>
          </div>
        </div>

        {/* MAP */}
        <div className="contact-map">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Paris&output=embed"
            loading="lazy"
          ></iframe>
        </div>
      </main>

      {/* FOOTER */}
      <footer ref={footerRef} className="site-footer">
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
            <button onClick={handleNewsletter}>S'abonner</button>
          </div>
        </div>

        <div className="copyright">
          © 2025 Recharge Solde — Tous droits réservés
        </div>
      </footer>
    </>
  );
}



