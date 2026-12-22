import React, { useEffect, useState } from "react";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import { useLanguage } from "../context/LanguageContext";

const START_YEAR = 2025;
const START_MONTH = 7; // August (0-indexed)
const START_DAY = 4;

interface ElapsedBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  weeks: number;
  remainingDays: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedTodayEs: string;
  formattedTodayEn: string;
}

function computeElapsed(now: Date): ElapsedBreakdown {
  let years = now.getFullYear() - START_YEAR;
  let months = now.getMonth() - START_MONTH;
  let days = now.getDate() - START_DAY;

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const startUtc = Date.UTC(START_YEAR, START_MONTH, START_DAY);
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const totalDays = Math.max(0, Math.floor((todayUtc - startUtc) / (1000 * 60 * 60 * 24)));
  const weeks = Math.floor(totalDays / 7);
  const remainingDays = totalDays % 7;

  const formattedTodayEs = new Intl.DateTimeFormat("es-DO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  const formattedTodayEn = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(now);

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    totalDays,
    weeks,
    remainingDays,
    hours: now.getHours(),
    minutes: now.getMinutes(),
    seconds: now.getSeconds(),
    formattedTodayEs,
    formattedTodayEn,
  };
}

function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}

export default function ExperienceCounter() {
  const { lang } = useLanguage();
  const [elapsed, setElapsed] = useState<ElapsedBreakdown>(() => computeElapsed(new Date()));

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(computeElapsed(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pluralEs = (n: number, singular: string, plural: string) =>
    `${n} ${n === 1 ? singular : plural}`;
  const pluralEn = (n: number, singular: string, plural: string) =>
    `${n} ${n === 1 ? singular : plural}`;

  const summaryText =
    lang === "es"
      ? `Desde el 4 de agosto de 2025 hasta hoy (${elapsed.formattedTodayEs}) han pasado ${pluralEs(
          elapsed.years,
          "año",
          "años"
        )}, ${pluralEs(elapsed.months, "mes", "meses")} y ${pluralEs(
          elapsed.days,
          "día",
          "días"
        )} (un total de ${pluralEs(elapsed.totalDays, "día", "días")} o ${pluralEs(
          elapsed.weeks,
          "semana",
          "semanas"
        )} y ${pluralEs(elapsed.remainingDays, "día", "días")}).`
      : `From August 4, 2025 to today (${elapsed.formattedTodayEn}), ${pluralEn(
          elapsed.years,
          "year",
          "years"
        )}, ${pluralEn(elapsed.months, "month", "months")} and ${pluralEn(
          elapsed.days,
          "day",
          "days"
        )} have passed (a total of ${pluralEn(
          elapsed.totalDays,
          "day",
          "days"
        )}, or ${pluralEn(elapsed.weeks, "week", "weeks")} and ${pluralEn(
          elapsed.remainingDays,
          "day",
          "days"
        )}).`;

  return (
    <div className="experience-counter-box">
      <div className="counter-header">
        <div className="counter-title-group">
          <AccessTimeFilledIcon className="counter-icon" />
          <span className="counter-title">
            {lang === "es"
              ? "Tiempo de Experiencia en el Área (En Vivo)"
              : "Live Software Engineering Experience Counter"}
          </span>
        </div>
        <span className="counter-live-clock">
          <span className="live-dot" />
          {pad2(elapsed.hours)}:{pad2(elapsed.minutes)}:{pad2(elapsed.seconds)}
        </span>
      </div>

      <div className="counter-metrics-grid">
        <div className="counter-metric">
          <span className="metric-value">{elapsed.years}</span>
          <span className="metric-label">
            {lang === "es" ? (elapsed.years === 1 ? "Año" : "Años") : elapsed.years === 1 ? "Year" : "Years"}
          </span>
        </div>
        <div className="counter-metric">
          <span className="metric-value">{elapsed.months}</span>
          <span className="metric-label">
            {lang === "es" ? (elapsed.months === 1 ? "Mes" : "Meses") : elapsed.months === 1 ? "Month" : "Months"}
          </span>
        </div>
        <div className="counter-metric">
          <span className="metric-value">{elapsed.days}</span>
          <span className="metric-label">
            {lang === "es" ? (elapsed.days === 1 ? "Día" : "Días") : elapsed.days === 1 ? "Day" : "Days"}
          </span>
        </div>
        <div className="counter-metric accent">
          <span className="metric-value">{elapsed.totalDays}</span>
          <span className="metric-label">
            {lang === "es" ? "Días Totales" : "Total Days"}
          </span>
        </div>
        <div className="counter-metric accent">
          <span className="metric-value">
            {elapsed.weeks}s {elapsed.remainingDays}d
          </span>
          <span className="metric-label">
            {lang === "es" ? "Semanas y Días" : "Weeks & Days"}
          </span>
        </div>
      </div>

      <p className="counter-summary-text">{summaryText}</p>
    </div>
  );
}
