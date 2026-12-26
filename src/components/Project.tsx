import React, { useState } from "react";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import ScienceIcon from "@mui/icons-material/Science";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import HubIcon from "@mui/icons-material/Hub";
import LaunchIcon from "@mui/icons-material/Launch";
import ScheduleIcon from "@mui/icons-material/Schedule";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import ApiIcon from "@mui/icons-material/Api";
import GitHubIcon from "@mui/icons-material/GitHub";

import { useLanguage } from "../context/LanguageContext";
import {
  projectTranslations,
  projectsDataI18n,
  ProjectItemI18n,
} from "../translations/content";
import "../assets/styles/Project.scss";

function Project() {
  const { lang } = useLanguage();
  const t = projectTranslations[lang];

  const [projectType, setProjectType] = useState<"work" | "personal" | "upcoming">("work");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItemI18n | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);

  const filteredProjects = projectsDataI18n
    .filter((p) => p.projectType === projectType)
    .filter((p) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "precisa") return p.id.includes("precisa");
      if (activeFilter === "nurbansoft") return p.id.includes("nurbansoft");
      if (activeFilter === "detp") return p.id.includes("detp");
      if (activeFilter === "cuadreenv") return p.id.includes("cuadreenv");
      if (activeFilter === "cuadreenv-usm") return p.id === "cuadreenv-usm";
      if (activeFilter === "quincena") return p.id.includes("quincena");
      if (activeFilter === "micualto") return p.id.includes("micualto");
      if (activeFilter === "projectflow") return p.id.includes("projectflow");
      if (activeFilter === "creditflow") return p.id.includes("creditflow");
      if (activeFilter === "fastapi-learn") return p.id.includes("fastapi-learn");
      if (activeFilter === "lab-datos") return p.id.includes("lab-datos-devops");
      if (activeFilter === "ecoruta") return p.id === "ecoruta-rd";
      if (activeFilter === "filmradar") return p.id.includes("filmradar");
      if (activeFilter === "games-world") return p.id.includes("games-world");
      if (activeFilter === "mlb-stats") return p.id.includes("mlb-stats");
      if (activeFilter === "tenantflow") return p.id.includes("tenantflow");
      if (activeFilter === "franchelyzcm") return p.id.includes("franchelyzcm");
      return p.category === activeFilter;
    });

  const handleOpenDetail = (project: ProjectItemI18n) => {
    setSelectedProject(project);
    setActiveGalleryIdx(0);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  return (
    <div className="projects-container" id="projects">
      <div className="projects-header-wrapper">
        <span className="section-subtitle">{t.subtitle}</span>
        <h1>{t.heading}</h1>
        <p className="section-description">{t.description}</p>

        {/* Master Project Type Selector */}
        <div className="project-type-selector">
          <button
            className={`type-btn ${projectType === "work" ? "active" : ""}`}
            onClick={() => {
              setProjectType("work");
              setActiveFilter("all");
            }}
          >
            <BusinessCenterIcon />
            <div>
              <span className="btn-main-title">{t.workTabMain}</span>
              <span className="btn-subtitle">{t.workTabSub}</span>
            </div>
          </button>

          <button
            className={`type-btn ${projectType === "personal" ? "active" : ""}`}
            onClick={() => {
              setProjectType("personal");
              setActiveFilter("all");
            }}
          >
            <ScienceIcon />
            <div>
              <span className="btn-main-title">{t.personalTabMain}</span>
              <span className="btn-subtitle">{t.personalTabSub}</span>
            </div>
          </button>

          <button
            className={`type-btn type-btn-upcoming ${projectType === "upcoming" ? "active" : ""}`}
            onClick={() => {
              setProjectType("upcoming");
              setActiveFilter("all");
            }}
          >
            <RocketLaunchIcon />
            <div>
              <span className="btn-main-title">{t.upcomingTabMain}</span>
              <span className="btn-subtitle">{t.upcomingTabSub}</span>
            </div>
          </button>
        </div>

        {projectType === "upcoming" && (
          <div className="upcoming-roadmap-banner">
            <ScheduleIcon className="roadmap-icon" />
            <p>{t.upcomingSectionBanner}</p>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="project-filter-tabs">
          <button
            className={`filter-tab ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            <HubIcon fontSize="small" /> {t.filterAll} (
            {projectType === "work"
              ? t.workTabMain
              : projectType === "personal"
              ? t.personalTabMain
              : t.upcomingTabMain}
            )
          </button>
          {projectType === "work" ? (
            <>
              <button
                className={`filter-tab ${activeFilter === "precisa" ? "active" : ""}`}
                onClick={() => setActiveFilter("precisa")}
              >
                <BusinessCenterIcon fontSize="small" /> {t.filterPrecisa}
              </button>
              <button
                className={`filter-tab ${activeFilter === "nurbansoft" ? "active" : ""}`}
                onClick={() => setActiveFilter("nurbansoft")}
              >
                <StorageIcon fontSize="small" /> {t.filterNurbansoft}
              </button>
              <button
                className={`filter-tab ${activeFilter === "detp" ? "active" : ""}`}
                onClick={() => setActiveFilter("detp")}
              >
                <CodeIcon fontSize="small" /> {t.filterDetp}
              </button>
            </>
          ) : projectType === "personal" ? (
            <>
              <button
                className={`filter-tab ${activeFilter === "quincena" ? "active" : ""}`}
                onClick={() => setActiveFilter("quincena")}
              >
                <CodeIcon fontSize="small" /> {t.filterQuincena}
              </button>
              <button
                className={`filter-tab ${activeFilter === "micualto" ? "active" : ""}`}
                onClick={() => setActiveFilter("micualto")}
              >
                <CodeIcon fontSize="small" /> {t.filterMiCualto}
              </button>
              <button
                className={`filter-tab ${activeFilter === "projectflow" ? "active" : ""}`}
                onClick={() => setActiveFilter("projectflow")}
              >
                <HubIcon fontSize="small" /> {t.filterProjectFlow}
              </button>
              <button
                className={`filter-tab ${activeFilter === "creditflow" ? "active" : ""}`}
                onClick={() => setActiveFilter("creditflow")}
              >
                <HubIcon fontSize="small" /> {t.filterCreditFlow}
              </button>
              <button
                className={`filter-tab ${activeFilter === "fastapi-learn" ? "active" : ""}`}
                onClick={() => setActiveFilter("fastapi-learn")}
              >
                <ApiIcon fontSize="small" /> {t.filterFastApiLearn}
              </button>
              <button
                className={`filter-tab ${activeFilter === "lab-datos" ? "active" : ""}`}
                onClick={() => setActiveFilter("lab-datos")}
              >
                <StorageIcon fontSize="small" /> {t.filterLabDatos}
              </button>
              <button
                className={`filter-tab ${activeFilter === "cuadreenv" ? "active" : ""}`}
                onClick={() => setActiveFilter("cuadreenv")}
              >
                <StorageIcon fontSize="small" /> {t.filterCuadreEnv}
              </button>
              <button
                className={`filter-tab ${activeFilter === "cuadreenv-usm" ? "active" : ""}`}
                onClick={() => setActiveFilter("cuadreenv-usm")}
              >
                <StorageIcon fontSize="small" /> {t.filterCuadreEnvUSM}
              </button>
              <button
                className={`filter-tab ${activeFilter === "ecoruta" ? "active" : ""}`}
                onClick={() => setActiveFilter("ecoruta")}
              >
                <HubIcon fontSize="small" /> {t.filterEcoRuta}
              </button>
              <button
                className={`filter-tab ${activeFilter === "franchelyzcm" ? "active" : ""}`}
                onClick={() => setActiveFilter("franchelyzcm")}
              >
                <CodeIcon fontSize="small" /> {t.filterFranchelyZcm}
              </button>
              <button
                className={`filter-tab ${activeFilter === "mlb-stats" ? "active" : ""}`}
                onClick={() => setActiveFilter("mlb-stats")}
              >
                <CodeIcon fontSize="small" /> {t.filterMlbStats}
              </button>
            </>
          ) : (
            <>
              <button
                className={`filter-tab ${activeFilter === "tenantflow" ? "active" : ""}`}
                onClick={() => setActiveFilter("tenantflow")}
              >
                <BusinessCenterIcon fontSize="small" /> {t.filterTenantFlow}
              </button>
              <button
                className={`filter-tab ${activeFilter === "games-world" ? "active" : ""}`}
                onClick={() => setActiveFilter("games-world")}
              >
                <HubIcon fontSize="small" /> {t.filterGamesWorld}
              </button>
              <button
                className={`filter-tab ${activeFilter === "filmradar" ? "active" : ""}`}
                onClick={() => setActiveFilter("filmradar")}
              >
                <CodeIcon fontSize="small" /> {t.filterFilmRadar}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div className="project-card" key={project.id}>
            <div
              className="project-image-wrapper"
              onClick={() => handleOpenDetail(project)}
            >
              <img
                src={project.image}
                alt={project.title[lang]}
                className="project-thumb zoom"
              />
              <div className="image-overlay">
                <span className="view-detail-btn">{t.viewDetailBtn}</span>
              </div>
              <div className="badge-category">{project.categoryLabel[lang]}</div>
              {project.status === "queued" && (
                <div className="badge-queued">
                  <ScheduleIcon fontSize="inherit" />
                  <span>{t.queuedBadge}</span>
                </div>
              )}
              {project.status === "confidential" && (
                <div className="badge-confidential">
                  <LockOutlinedIcon fontSize="inherit" />
                  <span>{t.confidentialBadge}</span>
                </div>
              )}
              {project.status === "api-ready" && (
                <div className="badge-api-ready">
                  <ApiIcon fontSize="inherit" />
                  <span>{t.apiReadyBadge}</span>
                </div>
              )}
            </div>

            <div className="project-card-content">
              <div className="project-tags">
                {project.tags.slice(0, 4).map((tag, idx) => (
                  <Chip key={idx} label={tag} size="small" className="tag-chip" />
                ))}
                {project.tags.length > 4 && (
                  <Chip
                    label={`+${project.tags.length - 4}`}
                    size="small"
                    className="tag-chip-more"
                  />
                )}
              </div>

              <h2 onClick={() => handleOpenDetail(project)} className="project-title">
                {project.title[lang]}
              </h2>
              <p className="project-desc">{project.shortDesc[lang]}</p>

              <div className="project-card-footer">
                <div className="card-action-group">
                  <button
                    className="detail-action-btn"
                    onClick={() => handleOpenDetail(project)}
                  >
                    {t.viewDetailBtn}
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <LaunchIcon fontSize="small" />
                      <span>{t.visitSite}</span>
                    </a>
                  )}
                  {project.repoUrls && project.repoUrls.length > 0 && (
                    <a
                      href={project.repoUrls[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-repo-btn"
                      title={project.repoUrls.map((r) => r.label).join(" · ")}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GitHubIcon fontSize="small" />
                      <span>
                        {project.repoUrls.length > 1
                          ? `GitHub (${project.repoUrls.length})`
                          : "GitHub"}
                      </span>
                    </a>
                  )}
                </div>
                <span className="role-tag">{project.role[lang]}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Technical Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onClose={handleCloseDetail}
        maxWidth="md"
        fullWidth
        className="project-dialog-modal"
      >
        {selectedProject && (
          <>
            <DialogTitle className="dialog-title-bar">
              <div>
                <span className="dialog-subtitle">{selectedProject.categoryLabel[lang]}</span>
                <h3>{selectedProject.title[lang]}</h3>
              </div>
              <div className="dialog-header-actions">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dialog-live-link"
                  >
                    <LaunchIcon fontSize="small" />
                    <span>{t.visitSite}</span>
                  </a>
                )}
                <IconButton
                  aria-label="close"
                  onClick={handleCloseDetail}
                  className="dialog-close-btn"
                >
                  <CloseIcon />
                </IconButton>
              </div>
            </DialogTitle>

            <DialogContent dividers className="dialog-body-content">
              <div className="dialog-hero-image">
                <img
                  src={
                    selectedProject.gallery && selectedProject.gallery.length > 0
                      ? selectedProject.gallery[activeGalleryIdx] || selectedProject.image
                      : selectedProject.image
                  }
                  alt={selectedProject.title[lang]}
                />
              </div>

              {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                <div className="dialog-gallery-thumbs">
                  {selectedProject.gallery.map((imgSrc, idx) => (
                    <button
                      type="button"
                      key={idx}
                      className={`gallery-thumb-btn ${activeGalleryIdx === idx ? "active" : ""}`}
                      onClick={() => setActiveGalleryIdx(idx)}
                      aria-label={`Screenshot ${idx + 1}`}
                    >
                      <img src={imgSrc} alt={`${selectedProject.title[lang]} - ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}

              {selectedProject.repoUrls && selectedProject.repoUrls.length > 0 && (
                <div className="dialog-repo-links">
                  {selectedProject.repoUrls.map((repo, idx) => (
                    <a
                      key={idx}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dialog-repo-btn"
                    >
                      <GitHubIcon fontSize="small" />
                      <span>{repo.label}</span>
                      <LaunchIcon fontSize="inherit" />
                    </a>
                  ))}
                </div>
              )}

              {selectedProject.status === "queued" && (
                <div className="dialog-queued-notice">
                  <ScheduleIcon className="queued-notice-icon" />
                  <div>
                    <strong>{t.queuedNoticeTitle}</strong>
                    <p>{t.queuedNoticeDesc}</p>
                  </div>
                </div>
              )}

              {selectedProject.status === "confidential" && (
                <div className="dialog-confidential-notice">
                  <LockOutlinedIcon className="confidential-notice-icon" />
                  <div>
                    <strong>{t.confidentialNoticeTitle}</strong>
                    <p>{t.confidentialNoticeDesc}</p>
                  </div>
                </div>
              )}

              {selectedProject.status === "api-ready" && (
                <div className="dialog-api-ready-notice">
                  <ApiIcon className="api-ready-notice-icon" />
                  <div>
                    <strong>{t.apiReadyNoticeTitle}</strong>
                    <p>{t.apiReadyNoticeDesc}</p>
                  </div>
                </div>
              )}

              <div className="dialog-section">
                <h4>{t.modalOverview}</h4>
                <p>{selectedProject.overview[lang]}</p>
              </div>

              {selectedProject.demoAccess && (
                <div className="dialog-demo-box">
                  <div className="demo-box-header">
                    <strong>
                      {lang === "es"
                        ? "Entorno Demo Interactivo (Pruebas en Vivo)"
                        : "Interactive Live Demo Access"}
                    </strong>
                    <span className="demo-rnc">
                      {lang === "es" ? "Empresa / RNC:" : "Company / RNC:"}{" "}
                      <code>{selectedProject.demoAccess.companyRnc}</code>
                    </span>
                  </div>
                  <div className="demo-accounts-grid">
                    {selectedProject.demoAccess.accounts.map((acc, idx) => (
                      <div key={idx} className="demo-account-card">
                        <span className="demo-role">{acc.role[lang]}</span>
                        <div className="demo-cred">
                          <span>{lang === "es" ? "Correo:" : "Email:"}</span>{" "}
                          <code>{acc.email}</code>
                        </div>
                        <div className="demo-cred">
                          <span>{lang === "es" ? "Clave:" : "Pass:"}</span>{" "}
                          <code>{acc.password}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="demo-quick-tip">{selectedProject.demoAccess.quickTip[lang]}</p>
                </div>
              )}

              {/* Technical Specifications Grid */}
              <div className="dialog-specs-grid">
                {selectedProject.technicalSpecs.map((spec, i) => (
                  <div key={i} className="spec-item">
                    <span className="spec-label">{spec.label[lang]}</span>
                    <span className="spec-value">{spec.value[lang]}</span>
                  </div>
                ))}
                {selectedProject.liveUrl && (
                  <div className="spec-item spec-item-live">
                    <span className="spec-label">{t.liveLinkField}</span>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="spec-link"
                    >
                      <span>{selectedProject.liveUrl}</span>
                      <LaunchIcon fontSize="small" />
                    </a>
                  </div>
                )}
              </div>

              {/* Architecture Highlights */}
              <div className="dialog-section">
                <h4>{t.modalArch}</h4>
                <ul className="dialog-bullet-list">
                  {selectedProject.architectureHighlights[lang].map((item, idx) => (
                    <li key={idx}>
                      <CheckCircleOutlineIcon className="bullet-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Features */}
              <div className="dialog-section">
                <h4>{t.modalFeatures}</h4>
                <ul className="dialog-bullet-list">
                  {selectedProject.keyFeatures[lang].map((item, idx) => (
                    <li key={idx}>
                      <CheckCircleOutlineIcon className="bullet-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Chips */}
              <div className="dialog-section">
                <h4>{t.modalTech}</h4>
                <div className="dialog-chips-flex">
                  {selectedProject.tags.map((tag, idx) => (
                    <Chip key={idx} label={tag} className="tech-badge" />
                  ))}
                </div>
              </div>
            </DialogContent>

            <DialogActions className="dialog-footer-actions">
              {selectedProject.liveUrl && (
                <Button
                  component="a"
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-action-button"
                  startIcon={<LaunchIcon />}
                >
                  {t.visitSiteBtn}
                </Button>
              )}
              <Button onClick={handleCloseDetail} className="close-action-button">
                {t.modalClose}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </div>
  );
}

export default Project;