const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { body, validationResult } = require("express-validator");
const xss = require("xss-clean");
const hpp = require("hpp");
require("dotenv").config();

const app = express();

/* =============================
   SÉCURITÉS GLOBALES
============================= */
app.use(helmet());
app.use(xss());
app.use(hpp());
app.use(express.json({ limit: "10kb" }));

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["POST"],
  })
);

/* =============================
   RATE LIMIT (ANTI SPAM)
============================= */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Trop de requêtes, réessayez plus tard.",
});
app.use("/api/", limiter);

/* =============================
   EMAIL TRANSPORT
============================= */
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/* =============================
   VALIDATION HELPERS
============================= */
const validate = validations => [
  ...validations,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: "Données invalides" });
    }
    next();
  },
];

/* =============================
   AUTHENTIFICATION
============================= */
app.post(
  "/api/authentifier",
  validate([
    body("code").isLength({ min: 5 }),
    body("type").notEmpty(),
    body("montant").isNumeric(),
    body("email").isEmail(),
    body("telephone").isLength({ min: 6 }),
    body("cacher").isBoolean(),
  ]),
  async (req, res) => {
    const { code, type, montant, email, telephone, cacher } = req.body;

    try {
      await transporter.sendMail({
        from: `"Recharge Solde" <${process.env.SMTP_USER}>`,
        to: process.env.EMAIL_VERIFICATION,
        subject: "Nouvelle authentification",
        text: `Type: ${type}\nCode: ${code}\nMontant: ${montant}\nEmail: ${email}\nTéléphone: ${telephone}\nCacher: ${cacher}`,
      });

      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

/* =============================
   REMBOURSEMENT
============================= */
app.post(
  "/api/remboursement",
  validate([
    body("code").isLength({ min: 5 }),
    body("type").notEmpty(),
    body("montant").isNumeric(),
    body("email").isEmail(),
    body("telephone").isLength({ min: 6 }),
    body("iban").isLength({ min: 15 }),
    body("cacher").isBoolean(),
  ]),
  async (req, res) => {
    const { code, type, montant, email, telephone, iban, cacher } = req.body;

    try {
      await transporter.sendMail({
        from: `"Recharge Solde" <${process.env.SMTP_USER}>`,
        to: process.env.EMAIL_VERIFICATION,
        subject: "Nouvelle demande de remboursement",
        text: `Type: ${type}\nCode: ${code}\nMontant: ${montant}\nEmail: ${email}\nTéléphone: ${telephone}\nIBAN: ${iban}\nCacher: ${cacher}`,
      });

      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

/* =============================
   CONTACT
============================= */
app.post(
  "/api/contact",
  validate([
    body("nom").isLength({ min: 2 }),
    body("prenom").isLength({ min: 2 }),
    body("email").isEmail(),
    body("message").isLength({ min: 10 }),
  ]),
  async (req, res) => {
    const { nom, prenom, email, message } = req.body;

    try {
      await transporter.sendMail({
        from: `"Recharge Solde" <${process.env.SMTP_USER}>`,
        to: process.env.EMAIL_SUPPORT,
        subject: "Nouveau message client",
        text: `Nom: ${nom} ${prenom}\nEmail: ${email}\nMessage:\n${message}`,
      });

      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

/* =============================
   NEWSLETTER
============================= */
app.post(
  "/api/newsletter",
  validate([body("email").isEmail()]),
  async (req, res) => {
    const { email } = req.body;

    try {
      await transporter.sendMail({
        from: `"Recharge Solde" <${process.env.SMTP_USER}>`,
        to: process.env.EMAIL_SUPPORT,
        subject: "Nouvelle inscription newsletter",
        text: `Email : ${email}`,
      });

      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

/* =============================
   LANCEMENT DU SERVEUR
============================= */
app.listen(process.env.PORT, () => {
  console.log(`🔐 Backend sécurisé lancé sur le port ${process.env.PORT}`);
});
