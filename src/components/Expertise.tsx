import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngular,
  faReact,
  faMicrosoft,
  faDocker,
} from "@fortawesome/free-brands-svg-icons";
import {
  faLayerGroup,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import Chip from "@mui/material/Chip";
import { useLanguage } from "../context/LanguageContext";
import { expertiseTranslations } from "../translations/content";
import "../assets/styles/Expertise.scss";

const labelsFrontend = [
  "React 19",
  "Next.js 16",
  "Angular 21",
  "TypeScript",
  "JavaScript",
  "RxJS",
  "Vite",
  "Tailwind CSS",
  "HTML5 / SCSS",
  "WCAG 2.2",
];

const labelsBackend = [
  "C# / .NET 10",
  "Onion Architecture",
  "ASP.NET Core",
  "EF Core 10",
  "Node.js / Express 5",
  "Python / FastAPI",
  "PHP / Laravel",
  "RESTful APIs",
  "Swagger / OpenAPI",
  "SignalR",
];

const labelsDevOpsSecurity = [
  "PostgreSQL / RLS",
  "SQL Server / MySQL",
  "JWT / MFA / RBAC",
  "Multi-Tenancy",
  "Docker",
  "AWS S3",
  "GitHub / GitLab CI",
  "Vitest / Playwright",
];

function Expertise() {
  const { lang } = useLanguage();
  const t = expertiseTranslations[lang];

  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>{t.heading}</h1>
        <div className="skills-grid">
          {/* Card 1: Frontend & POS Engineering */}
          <div className="skill">
            <div className="skill-icon-wrapper">
              <FontAwesomeIcon icon={faAngular as any} size="3x" className="primary-icon" />
              <FontAwesomeIcon icon={faReact as any} size="2x" className="secondary-icon" />
            </div>
            <h3>{t.card1Title}</h3>
            <p>{t.card1Desc}</p>
            <div className="flex-chips">
              <span className="chip-title">{t.techStack}</span>
              {labelsFrontend.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          {/* Card 2: Backend & Clean Architecture */}
          <div className="skill">
            <div className="skill-icon-wrapper">
              <FontAwesomeIcon icon={faLayerGroup as any} size="3x" className="primary-icon" />
              <FontAwesomeIcon icon={faMicrosoft as any} size="2x" className="secondary-icon" />
            </div>
            <h3>{t.card2Title}</h3>
            <p>{t.card2Desc}</p>
            <div className="flex-chips">
              <span className="chip-title">{t.techStack}</span>
              {labelsBackend.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          {/* Card 3: Security & Enterprise Systems */}
          <div className="skill">
            <div className="skill-icon-wrapper">
              <FontAwesomeIcon icon={faShieldHalved as any} size="3x" className="primary-icon" />
              <FontAwesomeIcon icon={faDocker as any} size="2x" className="secondary-icon" />
            </div>
            <h3>{t.card3Title}</h3>
            <p>{t.card3Desc}</p>
            <div className="flex-chips">
              <span className="chip-title">{t.techStack}</span>
              {labelsDevOpsSecurity.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;