import React, { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import TextField from "@mui/material/TextField";
import SendIcon from "@mui/icons-material/Send";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useLanguage } from "../context/LanguageContext";
import { contactTranslations } from "../translations/content";
import "../assets/styles/Contact.scss";

const CONTACT_EMAIL = "peliezer51@gmail.com";
const CONTACT_PHONE_DISPLAY = "(849) 881-8637";
const CONTACT_PHONE_E164 = "+18498818637";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "fd0df845-f2e3-4a0b-af19-bcee55fe48b6";

function isValidContactValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneDigits = trimmed.replace(/\D/g, "");
  return emailRegex.test(trimmed) || phoneDigits.length >= 7;
}

function Contact() {
  const { lang } = useLanguage();
  const t = contactTranslations[lang];

  const [name, setName] = useState<string>("");
  const [contactInfo, setContactInfo] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [honeypot, setHoneypot] = useState<string>("");

  const [nameError, setNameError] = useState<boolean>(false);
  const [contactError, setContactError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [copied, setCopied] = useState<boolean>(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      lang === "es"
        ? `Contacto desde epena.dev - ${name.trim() || "Nuevo mensaje"}`
        : `Contact from epena.dev - ${name.trim() || "New message"}`
    );
    const body = encodeURIComponent(
      `${lang === "es" ? "Nombre" : "Name"}: ${name.trim()}\n${
        lang === "es" ? "Correo / Teléfono" : "Email / Phone"
      }: ${contactInfo.trim()}\n\n${message.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isNameInvalid = name.trim().length < 2;
    const isContactInvalid = !isValidContactValue(contactInfo);
    const isMessageInvalid = message.trim().length < 3;

    setNameError(isNameInvalid);
    setContactError(isContactInvalid);
    setMessageError(isMessageInvalid);

    if (isNameInvalid || isContactInvalid || isMessageInvalid) {
      return;
    }

    // Spam honeypot check
    if (honeypot.trim() !== "") {
      setStatus("success");
      return;
    }

    setStatus("sending");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const payload: Record<string, string> = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Nuevo contacto desde Portafolio - ${name.trim()}`,
        from_name: "Portafolio Eliezer Peña",
        name: name.trim(),
        contact: contactInfo.trim(),
        message: message.trim(),
      };

      if (contactInfo.includes("@")) {
        payload.email = contactInfo.trim();
      }

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const rawText = await response.text();
      let data: { success?: boolean; message?: string } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        data = { success: response.ok };
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      setStatus("success");
      setName("");
      setContactInfo("");
      setMessage("");
    } catch (err) {
      console.error("Contact form submission error:", err);
      setStatus("error");
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>{t.heading}</h1>
          <p className="contact-subtitle">{t.subtitle}</p>

          <div className="direct-contact-bar">
            <span className="direct-label">{t.directContactLabel}</span>
            <div className="direct-actions">
              <a href={`mailto:${CONTACT_EMAIL}`} className="direct-pill">
                <EmailIcon fontSize="small" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a href={`tel:${CONTACT_PHONE_E164}`} className="direct-pill">
                <PhoneIcon fontSize="small" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href="https://wa.me/18498818637"
                target="_blank"
                rel="noreferrer"
                className="direct-pill"
              >
                <WhatsAppIcon fontSize="small" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`direct-pill copy-pill ${copied ? "copied" : ""}`}
              >
                {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                <span>{copied ? t.copiedEmailBtn : t.copyEmailBtn}</span>
              </button>
              <a
                href="https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/"
                target="_blank"
                rel="noreferrer"
                className="direct-pill"
              >
                <LinkedInIcon fontSize="small" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/mrZabala"
                target="_blank"
                rel="noreferrer"
                className="direct-pill"
              >
                <GitHubIcon fontSize="small" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {status === "success" && (
            <Alert
              severity="success"
              onClose={() => setStatus("idle")}
              className="contact-alert"
            >
              {t.successMsg}
            </Alert>
          )}

          {status === "error" && (
            <Alert
              severity="warning"
              onClose={() => setStatus("idle")}
              className="contact-alert"
              action={
                <Button
                  color="inherit"
                  size="small"
                  href={buildMailtoHref()}
                  style={{ textTransform: "none", fontWeight: 700 }}
                >
                  {t.openMailClientBtn}
                </Button>
              }
            >
              {t.errorMsg}
            </Alert>
          )}

          <Box
            component="form"
            noValidate
            autoComplete="on"
            onSubmit={handleSubmit}
            className="contact-form"
          >
            {/* Anti-spam honeypot field */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="form-flex">
              <TextField
                required
                id="contact-name"
                name="name"
                label={t.nameLabel}
                placeholder={t.namePlaceholder}
                value={name}
                disabled={status === "sending"}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError(false);
                }}
                error={nameError}
                helperText={nameError ? t.nameError : ""}
              />
              <TextField
                required
                id="contact-email"
                name="contact"
                label={t.emailLabel}
                placeholder={t.emailPlaceholder}
                value={contactInfo}
                disabled={status === "sending"}
                onChange={(e) => {
                  setContactInfo(e.target.value);
                  if (contactError) setContactError(false);
                }}
                error={contactError}
                helperText={contactError ? t.emailError : ""}
              />
            </div>

            <TextField
              required
              id="contact-message"
              name="message"
              label={t.msgLabel}
              placeholder={t.msgPlaceholder}
              multiline
              rows={8}
              className="body-form"
              value={message}
              disabled={status === "sending"}
              onChange={(e) => {
                setMessage(e.target.value);
                if (messageError) setMessageError(false);
              }}
              error={messageError}
              helperText={messageError ? t.msgError : ""}
            />

            <div className="form-submit-row">
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={status === "sending"}
                endIcon={
                  status === "sending" ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : (
                    <SendIcon />
                  )
                }
                className="contact-submit-btn"
              >
                {status === "sending" ? t.sendingBtn : t.sendBtn}
              </Button>
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
