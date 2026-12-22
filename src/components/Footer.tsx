import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useLanguage } from "../context/LanguageContext";
import { footerTranslations } from "../translations/content";
import "../assets/styles/Footer.scss";

function Footer() {
  const { lang } = useLanguage();
  const t = footerTranslations[lang];

  return (
    <footer>
      <div>
        <a
          href="https://github.com/mrZabala"
          target="_blank"
          rel="noreferrer"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          href="mailto:peliezer51@gmail.com"
          title="Email (peliezer51@gmail.com)"
        >
          <EmailIcon />
        </a>
        <a
          href="tel:+18498818637"
          title="Teléfono (+1 849-881-8637)"
        >
          <PhoneIcon />
        </a>
        <a
          href="https://wa.me/18498818637"
          target="_blank"
          rel="noreferrer"
          title="WhatsApp (+1 849-881-8637)"
        >
          <WhatsAppIcon />
        </a>
        <a
          href="https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </div>
      <p className="footer-contact-line">
        <a href="mailto:peliezer51@gmail.com">peliezer51@gmail.com</a> ·{" "}
        <a href="tel:+18498818637">+1 (849) 881-8637</a>
      </p>
      <p>{t.text}</p>
    </footer>
  );
}

export default Footer;