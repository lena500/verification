import { useEffect, useState } from "react";
import "./Remboursement.css";

export default function Remboursement() {
  const [form, setForm] = useState({
    code: "", type: "", montant: "", email: "", telephone: "", iban: "", cacher: true, bot:""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = e => {
    const {name,value,type,checked} = e.target;
    setForm(prev=>({...prev,[name]:type==="checkbox"?checked:value}));
  };

  const submit = async e=>{
    e.preventDefault();
    if(form.bot) return;
    setLoading(true); setMessage("");
    try{
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/remboursement`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(form)
      });
      const data = await res.json();
      if(data.success) {
        setMessage("✅ Demande de remboursement envoyée avec succès");
        setForm({code:"",type:"",montant:"",email:"",telephone:"",iban:"",cacher:true,bot:""});
      } else setMessage(data.error || "❌ Erreur lors de l’envoi");
    } catch{
      setMessage("❌ Erreur lors de l’envoi");
    }
    setLoading(false);
  };

  useEffect(()=>{
    const footer=document.querySelector(".site-footer");
    const observer=new IntersectionObserver(
      entries=>entries.forEach(entry=>entry.isIntersecting && entry.target.classList.add("show")),
      {threshold:0.2}
    );
    if(footer) observer.observe(footer);
  },[]);

  return(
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
            <h2>Demandez un remboursement</h2>
            <p className="refund-desc">Obtenez le remboursement de votre recharge en toute sécurité.</p>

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
              <li>✔ Traitement rapide</li>
              <li>✔ Données protégées</li>
              <li>✔ Support disponible</li>
            </ul>
          </div>

          {/* ===== RIGHT PANEL FORMULAIRE ===== */}
          <div className="refund-right">
            <h3>Formulaire de remboursement</h3>
            <form onSubmit={submit} autoComplete="off">
              <input type="text" name="bot" value={form.bot} onChange={handleChange} style={{display:"none"}}/>
              <input name="code" value={form.code} onChange={handleChange} placeholder="Code de la recharge *" required/>
              <select name="type" value={form.type} onChange={handleChange} required>
                <option value="">Type de recharge *</option>
                <option>Transcash</option>
                <option>PCS</option>
                <option>Neosurf</option>
                <option>Toneo-First</option>
                <option>Google Play</option>
                <option>Steam</option>
              </select>
              <input name="montant" value={form.montant} onChange={handleChange} type="number" placeholder="Montant *" required/>
              <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email *" required/>
              <input name="telephone" value={form.telephone} onChange={handleChange} placeholder="Téléphone *" required/>
              <input name="iban" value={form.iban} onChange={handleChange} placeholder="IBAN *" required/>
              <div className="radio-group">
                <span>Cacher mon code ?</span>
                <label><input type="radio" checked={form.cacher} onChange={()=>setForm({...form,cacher:true})}/> Oui</label>
                <label><input type="radio" checked={!form.cacher} onChange={()=>setForm({...form,cacher:false})}/> Non</label>
              </div>
              <button type="submit" disabled={loading}>{loading?"Traitement...":"Envoyer"}</button>
              {message && <p className="form-message">{message}</p>}
            </form>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div><h4>Recharge Solde</h4><p>Plateforme sécurisée de cartes cadeaux.</p></div>
          <div><h4>Support</h4><p>support@rechargesolde.com</p></div>
          <div><h4>Newsletter</h4>
            <input type="email" placeholder="Votre email"/>
            <button onClick={async e=>{
              const email=e.target.previousSibling.value;
              if(!email) return;
              try{
                await fetch(`${import.meta.env.VITE_API_URL}/api/newsletter`,{
                  method:"POST",
                  headers:{"Content-Type":"application/json"},
                  body:JSON.stringify({email})
                });
                alert("Inscription newsletter réussie ✅");
                e.target.previousSibling.value="";
              }catch{alert("Erreur newsletter ❌");}
            }}>S'abonner</button>
          </div>
        </div>
      </footer>
    </>
  );
}
