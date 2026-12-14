"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useModal } from "./components/ModalContext";
import { useWhatsappNumber } from "./components/GlobalContact";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuCalendar,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuFactory,
  LuHouse,
  LuLandmark,
  LuGauge,
  LuMail,
  LuSend,
  LuUtilityPole,
  LuChartBar,
  LuChartColumn,
  LuGlobe,
  LuHardHat,
  LuLayoutGrid,
  LuMapPin,
  LuPhone,
  LuStar,
  LuSunMedium,
  LuTicket,
  LuUsers,
  LuWrench,
} from "react-icons/lu";


const GLOBAL_CSS = `
  .gi { font-style: normal; color: inherit; }

  /* ---------- type ---------- */
  .home-hero-title, .h-sec.h-sec, .sc-title, .pc-title, .wc-title, .feat-title, .hp-band-val, .ab-float-val, .ab-badge-val {
    font-family: var(--font-site);
  }
  .serif-it { font-family: var(--font-display); font-style: italic; font-weight: 700; font-size: 1.12em; letter-spacing: 0; }
  .h-sec.h-sec { font-size: clamp(1.25rem, 1.8vw, 1.5rem); font-weight: 700; letter-spacing: -0.02em; color: var(--ink); line-height: 1.25; margin: 0; }
  .h-sec.h-sm { font-size: clamp(1.25rem, 1.7vw, 1.375rem); margin-bottom: 18px; }
  .slabel { display: inline-flex; align-items: center; gap: 7px; font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink); margin-bottom: 8px; }
  .slabel::before { content: ""; width: 7px; height: 7px; border-radius: 2px; background: var(--brand); }
  .slabel-light { color: #fff; }
  .slabel-light::before { background: #8FA4F0; }
  .sec-lead { font-size: 0.875rem; line-height: 1.75; color: var(--ink-2); margin: 0; }
  .body-p { font-size: 0.875rem; line-height: 1.75; color: var(--ink-2); margin: 0 0 12px; }

  /* ---------- layout ---------- */
  .hp-sec { padding: 56px var(--gutter); }
  .sec-head { text-align: center; max-width: 820px; margin: 0 auto 32px; }
  .sec-head .sec-lead { margin-top: 12px; }
  .hp-btns { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin-top: 20px; }

  /* intro / about split */
  .cg { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; margin-top: 40px; }
  .ab-media { position: relative; border-radius: 20px; overflow: visible; }
  .ab-media > img { width: 100%; height: auto; display: block; border-radius: 20px; }
  .ab-float { position: absolute; right: -28px; bottom: 32px; background: #fff; border-radius: 16px; padding: 18px 22px; display: grid; gap: 14px; box-shadow: 0 18px 40px rgba(15,23,42,0.14); border: 1px solid var(--border-site); }
  .ab-float-row { display: flex; align-items: center; gap: 12px; }
  .ab-float-ic { width: 40px; height: 40px; border-radius: 10px; background: var(--brand-tint); color: var(--brand); display: flex; align-items: center; justify-content: center; }
  .ab-float-val { font-size: 1.125rem; font-weight: 700; line-height: 1; color: var(--ink); letter-spacing: -0.02em; }
  .ab-float-lbl { font-size: 0.75rem; color: var(--ink-2); margin-top: 3px; }

  /* stats band */
  .hp-band { display: grid; grid-template-columns: repeat(5, 1fr); }
  .hp-band-item { padding: 4px 24px; border-left: 1px solid rgba(255,255,255,0.14); }
  .hp-band-item:first-child { border-left: none; padding-left: 0; }
  .hp-band-val { font-size: 1.375rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; }
  .hp-band-lbl { font-size: 0.8125rem; color: var(--brand-pale); margin-top: 8px; }

  /* round arrow button */
  .circle-btn { flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--border-mid); background: #fff; color: var(--ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.25s, color 0.25s, border-color 0.25s, transform 0.25s; }

  /* product cards */
  .px { border: 1px solid var(--border-site); border-radius: 16px; overflow: hidden; background: #fff; }
  .px-tabs { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid var(--border-site); }
  .px-tab { display: flex; align-items: center; gap: 10px; padding: 16px 22px; background: #fff; border: none; border-right: 1px solid var(--border-site); font: inherit; font-size: 0.875rem; font-weight: 600; color: var(--ink); text-align: left; cursor: pointer; position: relative; transition: background 0.25s; }
  .px-tab:last-child { border-right: none; }
  .px-tab::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 3px; background: var(--brand); transform: scaleX(0); transform-origin: left; transition: transform 0.4s cubic-bezier(.22,1,.36,1); }
  .px-tab:hover, .px-tab.is-active { background: var(--brand-mist); }
  .px-tab.is-active::after { transform: scaleX(1); }
  .px-tab-no { font-size: 0.6875rem; font-weight: 600; color: var(--ink-2); letter-spacing: 0.06em; }
  .px-panels { display: grid; }
  .px-panel { grid-area: 1 / 1; display: grid; grid-template-columns: 1.1fr 1fr; opacity: 0; visibility: hidden; transform: translateY(8px); transition: opacity 0.35s ease, transform 0.35s ease, visibility 0s 0.35s; }
  .px-panel.is-active { opacity: 1; visibility: visible; transform: none; transition: opacity 0.45s ease 0.05s, transform 0.45s ease 0.05s, visibility 0s; }
  .px-info { padding: 36px 40px; display: flex; flex-direction: column; }
  .px-tag { font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-2); margin-bottom: 8px; }
  .px-title { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); margin: 0 0 12px; }
  .px-desc { font-size: 0.875rem; line-height: 1.7; color: var(--ink-2); margin: 0 0 18px; max-width: 520px; }
  .px-specs { list-style: none; margin: 0 0 26px; padding: 16px 0 0; border-top: 1px solid var(--border-site); display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; }
  .px-specs li { display: flex; align-items: flex-start; gap: 8px; font-size: 0.8125rem; line-height: 1.5; color: var(--ink); }
  .px-specs svg { flex-shrink: 0; margin-top: 2px; color: var(--brand); }
  .px-actions { margin-top: auto; display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
  .px-enquire { padding: 12px 20px; border-radius: 10px; border: 1.5px solid var(--border-mid); background: #fff; font: inherit; font-size: 0.875rem; font-weight: 600; color: var(--ink); cursor: pointer; transition: border-color 0.25s, background 0.25s; }
  .px-enquire:hover { border-color: var(--brand); background: var(--brand-mist); }
  .px-media { background: var(--brand-soft); display: flex; align-items: center; justify-content: center; padding: 36px; min-height: 340px; border-left: 1px solid var(--border-site); }
  .px-media img { max-width: 100%; max-height: 280px; object-fit: contain; display: block; }
  .px-panel.is-active .px-media img { animation: pxIn 0.6s cubic-bezier(.22,1,.36,1); }
  @keyframes pxIn { from { opacity: 0; transform: translateY(14px) scale(0.97); } to { opacity: 1; transform: none; } }
  .seg-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--border-site); border-left: 1px solid var(--border-site); }
  .seg { position: relative; display: block; padding: 28px 28px 26px; border-right: 1px solid var(--border-site); border-bottom: 1px solid var(--border-site); text-decoration: none; background: #fff; transition: background 0.3s; }
  .seg:hover { background: var(--brand-mist); }
  .seg-ic { width: 40px; height: 40px; border-radius: 10px; background: var(--brand-tint); color: var(--brand); display: flex; align-items: center; justify-content: center; margin-bottom: 18px; transition: background 0.3s, color 0.3s; }
  .seg:hover .seg-ic { background: var(--brand); color: #fff; }
  .seg-arrow { position: absolute; top: 26px; right: 24px; color: var(--ink-2); opacity: 0.45; transition: transform 0.3s, opacity 0.3s, color 0.3s; }
  .seg:hover .seg-arrow { opacity: 1; color: var(--brand); transform: translate(3px, -3px); }
  .seg-title { font-size: 0.9375rem; font-weight: 700; letter-spacing: -0.01em; color: var(--ink); margin: 0 0 6px; }
  .seg-desc { font-size: 0.8125rem; line-height: 1.6; color: var(--ink-2); margin: 0; max-width: 320px; }
  .hh { position: relative; overflow: hidden; background: #f6f8fd; min-height: 0; display: flex; flex-direction: column; padding: 100px var(--gutter) 0; }
  .hh-bgs { position: absolute; inset: 0; pointer-events: none; }
  .hh-bg { position: absolute; inset: 0; background-size: cover; background-repeat: no-repeat; opacity: 0; transition: opacity 1s ease; }
  .hh-bg.is-on { opacity: 1; }
  .hh-car { width: 380px; background: #fff; border: 1px solid var(--border-site); border-radius: 16px; overflow: hidden; align-self: center; }
  .hh-car-media { position: relative; height: 160px; background: var(--brand-soft); }
  .hh-car-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.04); transition: opacity 0.8s ease, transform 1.2s ease; }
  .hh-car-img.is-on { opacity: 1; transform: none; }
  .hh-car-body { padding: 18px 24px 16px; }
  .hh-car-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
  .hh-car-kicker { font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink); }
  .hh-car-count { font-size: 0.75rem; font-weight: 600; color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .hh-car-slides { display: grid; }
  .hh-car-slide { grid-area: 1 / 1; opacity: 0; visibility: hidden; transform: translateY(8px); transition: opacity 0.35s ease, transform 0.35s ease, visibility 0s 0.35s; }
  .hh-car-slide.is-on { opacity: 1; visibility: visible; transform: none; transition: opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s, visibility 0s; }
  .hh-car-sub { font-size: 0.6875rem; color: var(--ink-2); letter-spacing: 0.04em; margin-bottom: 4px; }
  .hh-car-title { font-size: 1.0625rem; font-weight: 700; letter-spacing: -0.01em; color: var(--ink); margin-bottom: 8px; }
  .hh-car-desc { font-size: 0.8125rem; line-height: 1.6; color: var(--ink-2); margin: 0 0 12px; }
  .hh-car-link { display: inline-flex; align-items: center; gap: 6px; font-size: 0.8125rem; font-weight: 600; color: var(--ink); text-decoration: none; }
  .hh-car-link svg { transition: transform 0.25s; }
  .hh-car-link:hover svg { transform: translateX(3px); }
  .hh-car-nav { display: flex; align-items: center; gap: 14px; margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border-site); }
  .hh-car-bars { flex: 1; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .hh-car-bar { height: 4px; padding: 0; border: none; border-radius: 4px; background: var(--border-site); cursor: pointer; overflow: hidden; position: relative; }
  .hh-car-bar.is-done { background: var(--brand); }
  .hh-car-bar span, .svc-car-dot span { position: absolute; inset: 0; background: var(--brand); transform-origin: left; animation-name: carFill; animation-timing-function: linear; animation-fill-mode: forwards; }
  @keyframes carFill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .hh-car-arrows { display: flex; gap: 6px; }
  .hh-car-arrows button { width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--border-mid); background: #fff; color: var(--ink); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.25s, color 0.25s, border-color 0.25s; }
  .hh-car-arrows button:hover { background: var(--brand); border-color: var(--brand); color: #fff; }
  .hh-st { display: flex; align-items: center; gap: 10px; padding: 16px 22px; border-right: 1px solid var(--border-site); }
  .hh-st:first-child { border-left: 1px solid var(--border-site); }
  .svc-car { position: relative; height: 380px; border-radius: 20px; overflow: hidden; background: var(--brand-soft); }
  .svc-car-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.04); transition: opacity 0.9s ease, transform 1.4s ease; }
  .svc-car-img.is-on { opacity: 1; transform: none; }
  .svc-car-cap { position: absolute; left: 16px; top: 16px; display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 999px; background: #fff; font-size: 0.75rem; font-weight: 600; color: var(--ink); text-decoration: none; }
  .svc-car-no { color: var(--ink-2); }
  .svc-car-dots { position: absolute; left: 16px; bottom: 16px; display: flex; gap: 6px; }
  .svc-car-dot { position: relative; width: 28px; height: 4px; padding: 0; border: none; border-radius: 4px; background: rgba(255,255,255,0.6); cursor: pointer; overflow: hidden; }
  .svc-car-dot.is-on { width: 44px; }
  @media (prefers-reduced-motion: reduce) { .hh-car-bar span, .svc-car-dot span { animation: none; transform: scaleX(1); } .hh-bg, .svc-car-img { transition: none; } }
  .hh-overlay { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(10,16,40,0.8) 0%, rgba(10,16,40,0.62) 42%, rgba(10,16,40,0.18) 70%, rgba(10,16,40,0) 100%); }
  .hh-main { position: relative; z-index: 2; flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 48px; padding-bottom: 40px; }
  .hh-content { max-width: 640px; align-self: center; }
  .hh-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; margin-bottom: 20px; border: 1px solid var(--border-site); border-radius: 999px; background: rgba(255,255,255,0.8); font-size: 0.75rem; font-weight: 600; color: var(--ink); }
  .hh-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--brand); }
  .hh .home-hero-title { margin: 0 0 18px !important; line-height: 1.3 !important; color: #fff !important; }
  .hh .home-hero-title span { color: #A9BBFA !important; }
  .hh .home-hero-copy { color: rgba(255,255,255,0.9) !important; }
  .hh .home-hero-copy { margin: 0 0 28px !important; }
  .hh-actions { display: flex; gap: 14px; flex-wrap: wrap; }
  .hh-stats { display: grid; grid-template-columns: 1fr 1fr; background: #fff; border: 1px solid var(--border-site); border-radius: 16px; box-shadow: none; min-width: 340px; }
  .hh-stat { display: flex; align-items: center; gap: 10px; padding: 14px 18px; }
  .hh-stat:nth-child(odd) { border-right: 1px solid var(--border-site); }
  .hh-stat:nth-child(-n+2) { border-bottom: 1px solid var(--border-site); }
  .hh-stat-ic { width: 30px; height: 30px; border-radius: 10px; background: var(--brand-tint); color: var(--brand); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .hh-stat-val { font-size: 0.9375rem; font-weight: 700; letter-spacing: -0.01em; color: var(--ink); line-height: 1.2; }
  .hh-stat-lbl { font-size: 0.625rem; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-2); margin-top: 2px; }
  .hh-strip { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(4, 1fr); margin: 0 calc(var(--gutter) * -1); padding: 0 var(--gutter); background: rgba(255,255,255,0.9); border-top: 1px solid var(--border-site); }
  .hh-svc { display: flex; align-items: center; gap: 12px; padding: 18px 22px; text-decoration: none; color: var(--ink); border-right: 1px solid var(--border-site); position: relative; transition: background 0.3s; }
  .hh-svc:first-child { border-left: 1px solid var(--border-site); }
  .hh-svc::after { content: ""; position: absolute; left: 0; right: 0; top: -1px; height: 2px; background: var(--brand); transform: scaleX(0); transform-origin: left; transition: transform 0.4s cubic-bezier(.22,1,.36,1); }
  .hh-svc:hover { background: var(--brand-mist); }
  .hh-svc:hover::after { transform: scaleX(1); }
  .hh-svc-no { font-size: 0.75rem; font-weight: 600; color: var(--ink-2); flex-shrink: 0; }
  .hh-svc-text { flex: 1; min-width: 0; }
  .hh-svc-title { display: block; font-size: 0.875rem; font-weight: 600; line-height: 1.3; }
  .hh-svc-sub { display: block; font-size: 0.75rem; color: var(--ink-2); line-height: 1.3; margin-top: 2px; }
  .hh-svc-arrow { color: var(--ink-2); flex-shrink: 0; transition: transform 0.3s, color 0.3s; }
  .hh-svc:hover .hh-svc-arrow { color: var(--brand); transform: translate(2px, -2px); }
  @media (max-width: 1100px) {
    .hh-main { grid-template-columns: 1fr; align-items: start; gap: 40px; }
    .hh-car { width: auto; max-width: 560px; }
    .hh-strip { grid-template-columns: 1fr 1fr; }
    .hh-st:nth-child(2n+1) { border-left: 1px solid var(--border-site); }
    .hh-st:nth-child(-n+2) { border-bottom: 1px solid var(--border-site); }
    .svc-car { height: 320px; }
  }
  @media (max-width: 768px) {
    .hh { min-height: 0; padding-top: 92px; }
    .hh-overlay { background: rgba(10,16,40,0.72); }
    .hh-main { gap: 32px; padding-bottom: 40px; }
    .hh-eyebrow { margin-bottom: 20px; }
    .hh .home-hero-copy { margin-bottom: 28px !important; }
  }
  @media (max-width: 540px) {
    .hh-stat { padding: 14px 12px; gap: 10px; }
    .hh-stat-ic { width: 28px; height: 28px; }
    .hh-stat-val { font-size: 0.875rem; }
    .hh-actions > * { flex: 1 1 100%; justify-content: center; }
    .hh-svc { padding: 14px 12px; gap: 8px; }
    .hh-st { padding: 14px 12px; gap: 8px; }
    .svc-car { height: 260px; }
    .hh-svc-arrow { display: none; }
  }
  .pc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .pc { background: #fff; border: 1px solid var(--border-site); border-radius: 20px; padding: 10px; transition: box-shadow 0.3s, border-color 0.3s; }
  .pc-media { height: 240px; border-radius: 14px; background: var(--brand-soft); display: flex; align-items: center; justify-content: center; padding: 26px; overflow: hidden; }
  .pc-media img { max-width: 100%; max-height: 100%; object-fit: contain; display: block; transition: transform 0.5s ease; }
  .pc-body { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 18px 12px 10px; }
  .pc-tag { font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--brand); margin-bottom: 6px; }
  .pc-title { font-size: 0.9375rem; font-weight: 700; letter-spacing: -0.01em; color: var(--ink); margin: 0; line-height: 1.3; }
  .pc:hover { border-color: var(--border-mid); box-shadow: 0 18px 40px rgba(15,23,42,0.08); }
  .pc:hover .pc-media img { transform: scale(1.05); }
  .pc:hover .circle-btn, .sc:hover .circle-btn { background: var(--brand); border-color: var(--brand); color: #fff; transform: rotate(45deg); }

  /* why-choose feature */
  .feat { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
  .feat-panel { background: var(--brand); color: #fff; border-radius: 20px; padding: 32px 34px; display: flex; flex-direction: column; justify-content: center; }
  .feat-title { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; margin: 0 0 12px; }
  .feat-copy { font-size: 0.9375rem; line-height: 1.7; color: rgba(255,255,255,0.88); margin: 0 0 24px; }
  .feat-sub { font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.75); margin-bottom: 12px; }
  .feat-list { list-style: none; margin: 0 0 30px; padding: 0; display: grid; gap: 10px; }
  .feat-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 0.875rem; line-height: 1.5; }
  .feat-list li svg { margin-top: 2px; padding: 2px; border-radius: 50%; background: rgba(255,255,255,0.16); width: 18px; height: 18px; }
  .feat-media { position: relative; min-height: 300px; border-radius: 20px; overflow: hidden; background: var(--brand-soft); }
  .feat-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }

  /* service cards */
  .svc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  @media (max-width:1200px) { .svc-grid { grid-template-columns: repeat(2, 1fr); } }
  .sc { position: relative; display: flex !important; flex-direction: column; background: #fff; border: 1px solid var(--border-site); border-radius: 16px; overflow: hidden; transition: transform 0.45s cubic-bezier(.22,1,.36,1), box-shadow 0.45s, border-color 0.3s; }
  .sc.rv[data-rv="in"]:hover, .sc.rv.in:hover { transform: translateY(-6px); }
  .sc:hover { border-color: var(--border-mid); box-shadow: 0 22px 44px rgba(17,28,78,0.12); }
  .sc-mw { position: relative; }
  .sc-media { position: relative; height: 180px; overflow: hidden; background: var(--brand-soft); }
  .sc-media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(17,28,78,0) 55%, rgba(17,28,78,0.35) 100%); opacity: 0; transition: opacity 0.45s; }
  .sc:hover .sc-media::after { opacity: 1; }
  .sc-img { width: 100%; height: 100%; display: block; transition: transform 0.8s cubic-bezier(.22,1,.36,1); }
  .sc:hover .sc-img { transform: scale(1.07); }
  .sc-line { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--brand); transform: scaleX(0); transform-origin: left; transition: transform 0.5s cubic-bezier(.22,1,.36,1); z-index: 1; }
  .sc:hover .sc-line { transform: scaleX(1); }
  .sc-icon { position: absolute; left: 18px; bottom: -22px; z-index: 2; width: 44px; height: 44px; border-radius: 12px; background: #fff; color: var(--brand); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px rgba(17,28,78,0.14); border: 1px solid var(--border-site); transition: background 0.35s, color 0.35s, transform 0.45s cubic-bezier(.22,1,.36,1); }
  .sc:hover .sc-icon { background: var(--brand); color: #fff; border-color: var(--brand); transform: translateY(-3px); }
  .sc-body { flex: 1; display: flex; flex-direction: column; padding: 34px 18px 16px; }
  .sc-sub { font-size: 0.65rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); line-height: 1.45; min-height: 2.9em; margin-bottom: 6px; }
  .sc-title { font-size: 1.0625rem; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); margin: 0 0 8px; }
  .sc-desc { font-size: 0.8125rem; line-height: 1.65; color: var(--ink-2); margin: 0 0 16px; }
  .sc-foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; padding-top: 12px; border-top: 1px solid var(--border-site); font-size: 0.875rem; font-weight: 600; color: var(--ink); }
  .sc-more { position: relative; }
  .sc-more::after { content: ""; position: absolute; left: 0; bottom: -3px; height: 1.5px; width: 100%; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform 0.4s cubic-bezier(.22,1,.36,1); }
  .sc:hover .sc-more::after { transform: scaleX(1); }
  .sc .circle-btn { width: 38px; height: 38px; }
  @media (prefers-reduced-motion: reduce) { .sc, .sc-img, .sc-icon, .sc-line, .sc-more::after { transition: none !important; } .sc:hover, .sc:hover .sc-img, .sc:hover .sc-icon { transform: none !important; } }

  /* about */
  .mi { border-radius: 16px; overflow: hidden; background: var(--cream-dark); }
  .mi img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .ab-badge { position: absolute; bottom: -20px; right: -20px; z-index: 3; background: var(--brand); color: #fff; border-radius: 16px; padding: 20px 24px; box-shadow: 0 14px 30px rgba(15,23,42,0.18); border: 4px solid #fff; }
  .ab-badge-val { font-size: 1.875rem; font-weight: 700; line-height: 1; letter-spacing: -0.03em; }
  .ab-badge-lbl { font-size: 0.6875rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 500; color: rgba(255,255,255,0.85); margin-top: 6px; }
  .sp-list { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 20px; margin-top: 26px; }
  .sp-item { display: flex; align-items: center; gap: 10px; font-size: 0.875rem; font-weight: 500; color: var(--ink); }
  .sp-ic { width: 24px; height: 24px; border-radius: 50%; background: var(--brand-tint); color: var(--brand); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }

  /* advantage cards (dark section) */
  .why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border-top: 1px solid rgba(255,255,255,0.14); }
  .wc { padding: 32px 30px 30px; border-bottom: 1px solid rgba(255,255,255,0.14); border-right: 1px solid rgba(255,255,255,0.14); transition: background 0.3s; }
  .why-grid > .wc:nth-child(3n) { border-right: none; }
  .wc:hover { background: rgba(255,255,255,0.05); }
  .wc .ic-tile { transition: transform 0.35s cubic-bezier(.22,1,.36,1); }
  .wc:hover .ic-tile { transform: translateY(-3px); }
  .ic-tile { width: 48px; height: 48px; border-radius: 12px; background: var(--brand); color: #fff; display: flex; align-items: center; justify-content: center; margin-bottom: 22px; }
  .wc-title { font-size: 1rem; font-weight: 700; letter-spacing: -0.01em; color: #fff; margin: 0 0 10px; }
  .wc-desc { font-size: 0.875rem; line-height: 1.7; color: var(--brand-pale); margin: 0; }

  /* cta */
  .hp-cta { background: var(--brand); border-radius: 20px; padding: 44px; display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
  .hp-cta-lead { color: var(--brand-pale); font-size: 0.9375rem; line-height: 1.7; max-width: 520px; margin: 0 0 24px; }
  .hp-cta-contact { list-style: none; margin: 0; padding: 20px 0 0; border-top: 1px solid rgba(255,255,255,0.18); display: grid; gap: 12px; }
  .hp-cta-contact li { display: flex; align-items: center; gap: 10px; color: #fff; font-size: 0.875rem; }
  .hp-cta-contact a { color: #fff; text-decoration: none; }
  .hp-cta-contact a:hover { text-decoration: underline; }
  .hp-form { background: #fff; border-radius: 14px; padding: 26px; display: grid; gap: 14px; }
  .hp-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .hp-field { display: grid; gap: 6px; }
  .hp-field span { font-size: 0.75rem; font-weight: 600; color: var(--ink); }
  .hp-field input, .hp-field select, .hp-field textarea { width: 100%; font: inherit; font-size: 0.875rem; color: var(--ink); background: var(--brand-mist); border: 1px solid var(--border-site); border-radius: 10px; padding: 11px 12px; outline: none; transition: border-color 0.2s, background 0.2s; }
  .hp-field textarea { resize: vertical; min-height: 84px; }
  .hp-field input:focus, .hp-field select:focus, .hp-field textarea:focus { border-color: var(--brand); background: #fff; }
  .hp-field [aria-invalid="true"] { border-color: #d9534f; }
  .hp-form-err { font-size: 0.8125rem; color: #c0392b; }
  .hp-form-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 14px 20px; border: none; border-radius: 10px; background: var(--brand); color: #fff; font: inherit; font-size: 0.875rem; font-weight: 600; cursor: pointer; transition: background 0.25s; }
  .hp-form-btn:hover { background: var(--brand-hover); }
  .hp-cta-actions { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-ghost-light { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 15px 26px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,0.5); color: #fff; font-size: 0.875rem; font-weight: 600; text-decoration: none; transition: background 0.2s, border-color 0.2s; }
  .btn-ghost-light:hover { background: rgba(255,255,255,0.1); border-color: #fff; }

  /* ---------- tablet ---------- */
  @media (max-width:1100px) {
    .ab-float { right: 16px; }
  }
  @media (max-width:900px) {
    .dn-m { display:none!important; }
    .hg,.sg,.ag,.cg,.pc-grid { grid-template-columns:1fr!important; }
    .mg { grid-template-columns:1fr 1fr!important; grid-template-rows:200px 150px!important; }
    .pg { grid-template-columns:1fr 1fr!important;grid-template-rows:auto!important; }
    .wg, .why-grid { grid-template-columns:1fr 1fr!important; }
    .feat { grid-template-columns: 1fr !important; }
    .hi { display:none!important; }
    .hp-sec { padding: 44px var(--gutter); }
    .sec-head { margin-bottom: 26px; }
    .cg { gap: 28px; margin-top: 28px; }
    .ag { gap: 40px !important; }
    .hp-band { grid-template-columns: repeat(3, 1fr); row-gap: 24px; }
    .hp-band-item:nth-child(4) { border-left: none; padding-left: 0; }
    .hp-cta { grid-template-columns: 1fr; padding: 40px 32px; }
    .feat-panel { padding: 36px 30px; }
    .feat-media { min-height: 280px; }
    .px-panel { grid-template-columns: 1fr; }
    .px-media { order: -1; min-height: 220px; padding: 24px; border-left: none; border-bottom: 1px solid var(--border-site); }
    .px-media img { max-height: 180px; }
    .px-info { padding: 26px 24px; }
    .seg-grid { grid-template-columns: 1fr 1fr; }
    .why-grid > .wc:nth-child(3n) { border-right: 1px solid rgba(255,255,255,0.14); }
    .why-grid > .wc:nth-child(2n) { border-right: none; }
  }

  /* ---------- phone ---------- */
  @media (max-width:540px) {
    .wg, .why-grid { grid-template-columns:1fr!important; }
    .hp-sec { padding: 36px var(--gutter); }
    .h-sec.h-sec { font-size: 1.25rem; }
    .h-sec.h-sm { font-size: 1.25rem; }
    .hp-band { grid-template-columns: 1fr 1fr; }
    .hp-band-item { border-left: none !important; padding: 0 !important; }
    .hp-band-item:last-child { grid-column: 1 / -1; }
    .ab-float { position: static; margin-top: 14px; grid-template-columns: 1fr 1fr; box-shadow: none; }
    .ab-badge { right: 10px; bottom: 10px; padding: 12px 16px; border-width: 3px; }
    .ab-badge-val { font-size: 1.5rem; }
    .sp-list { grid-template-columns: 1fr; }
    .hp-btns > * { flex: 1 1 100%; }
    .pc-media { height: 210px; }
    .wc { padding: 24px 22px; }
    .feat-panel { padding: 30px 22px; }
    .hp-cta { padding: 32px 22px; border-radius: 18px; }
    .hp-cta-actions > * { flex: 1 1 100%; }
    .px-tabs { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: max-content; overflow-x: auto; }
    .px-tab { padding: 14px 16px; white-space: nowrap; }
    .px-specs { grid-template-columns: 1fr; }
    .px-actions > * { flex: 1 1 100%; justify-content: center; }
    .seg-grid { grid-template-columns: 1fr; }
    .seg { padding: 22px 20px; }
    .why-grid > .wc { border-right: none !important; }
    .hp-form { padding: 20px; }
    .hp-form-row { grid-template-columns: 1fr; }
  }
`;

const SERVICES_ICON = <LuLayoutGrid size={16} aria-hidden />;

function useReveal() {
  useEffect(() => {
    const observed = new WeakSet<Element>();

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.dataset.rv = "in";
          obs.unobserve(el);
        });
      },
      { threshold: 0.1 }
    );

    const ensureObserved = (el: HTMLElement) => {
      if (observed.has(el)) return;
      observed.add(el);
      obs.observe(el);
    };

    document.querySelectorAll<HTMLElement>(".rv").forEach(ensureObserved);

    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.classList.contains("rv")) ensureObserved(n);
          n.querySelectorAll?.<HTMLElement>(".rv").forEach(ensureObserved);
        });
      }
    });

    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      obs.disconnect();
    };
  }, []);
}

function Hero() {
  const { openWAModal } = useModal();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const fade = (d: number): CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "none" : "translateY(28px)",
    transition: `opacity 0.9s cubic-bezier(.22,1,.36,1) ${d}s, transform 0.9s cubic-bezier(.22,1,.36,1) ${d}s`,
  });

  const stats: Array<{ Icon: IconType; val: string; label: string }> = [
    { Icon: LuChartColumn, val: "3150 MW+", label: "Projects Delivered" },
    { Icon: LuWrench, val: "500+", label: "Plants Serviced" },
    { Icon: LuStar, val: "ISO 9001", label: "Certified" },
    { Icon: LuGlobe, val: "Pan India", label: "Coverage" },
  ];

  const [slide, setSlide] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i: number) => {
    setSlide((i + HERO_SERVICES.length) % HERO_SERVICES.length);
    setCycle((c) => c + 1);
  };

  return (
    <section className="home-hero hh">
      <div className="hh-bgs" aria-hidden="true">
        {HERO_SERVICES.map((sv, i) => (
          <div
            key={sv.href}
            className={`hh-bg${i === slide ? " is-on" : ""}`}
            style={{ backgroundImage: `url('${sv.bg}')`, backgroundPosition: sv.bgPos }}
          />
        ))}
      </div>
      <div className="hh-overlay" aria-hidden="true" />

      <div className="hh-main">
        <div className="hh-content">
          <div className="hh-eyebrow" style={fade(0.1)}>
            <span className="hh-dot" aria-hidden="true" />
            Solar Engineering &amp; Services Company · Since 2016
          </div>
          <h1
            className="home-hero-title"
            style={{
              ...fade(0.22),
              fontSize: "clamp(1.5rem, 1.2vw, 1.875rem)",
              fontWeight: 500,
              color: "var(--ink)",
              lineHeight: 1.2,
              letterSpacing: "-0.015em",
              margin: "0 0 24px",
            }}
          >
            Repair. Engineer. Build. Monitor.
            <br />
            Four Solar Services,{" "}
            <span style={{ color: "var(--brand)", fontWeight: 700, fontStyle: "italic", fontFamily: "serif" }}>One Expert Team.</span>
          </h1>
          <p
            className="home-hero-copy"
            style={{
              ...fade(0.38),
              fontSize: "13px",
              color: "var(--ink-2)",
              lineHeight: 1.82,
              maxWidth: 680,
              margin: "0 0 24px",
            }}
          >
            Sunce Renewables designs, builds, maintains and monitors solar plants
            across India — solar inverter repair, AMC &amp; O&amp;M; solar, substation and
            transmission line design with PMC; solar EPC; and IoT
            &amp; SCADA monitoring, all from a single expert team.
          </p>
          <div className="hh-actions" style={fade(0.52)}>
            <Link href="/services" className="btn-choco">
              {SERVICES_ICON} Our Services
            </Link>
            <button onClick={openWAModal} className="btn-dark">
              Get a Free Quote <LuArrowRight size={16} style={{ verticalAlign: "-3px" }} aria-hidden />
            </button>
          </div>
        </div>

        <div
          className="hh-car"
          style={fade(0.66)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hh-car-body">
          <div className="hh-car-top">
            <span className="hh-car-kicker">Our Services</span>
            <span className="hh-car-count">0{slide + 1} / 0{HERO_SERVICES.length}</span>
          </div>
          <div className="hh-car-slides">
            {HERO_SERVICES.map((sv, i) => (
              <div key={sv.href} className={`hh-car-slide${i === slide ? " is-on" : ""}`} aria-hidden={i !== slide}>
                <div className="hh-car-sub">{sv.sub}</div>
                <div className="hh-car-title">{sv.title}</div>
                <p className="hh-car-desc">{sv.desc}</p>
                <Link href={sv.href} className="hh-car-link" tabIndex={i === slide ? 0 : -1}>
                  Explore service <LuArrowRight size={15} aria-hidden />
                </Link>
              </div>
            ))}
          </div>
          <div className="hh-car-nav">
            <div className="hh-car-bars">
              {HERO_SERVICES.map((sv, i) => (
                <button
                  key={sv.href}
                  type="button"
                  aria-label={`Show ${sv.title}`}
                  className={`hh-car-bar${i < slide ? " is-done" : ""}`}
                  onClick={() => go(i)}
                >
                  {i === slide ? (
                    <span
                      key={cycle}
                      style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                      onAnimationEnd={() => go(slide + 1)}
                    />
                  ) : null}
                </button>
              ))}
            </div>
            <div className="hh-car-arrows">
              <button type="button" aria-label="Previous service" onClick={() => go(slide - 1)}><LuChevronLeft size={16} aria-hidden /></button>
              <button type="button" aria-label="Next service" onClick={() => go(slide + 1)}><LuChevronRight size={16} aria-hidden /></button>
            </div>
          </div>
          </div>
        </div>
      </div>

      <div className="hh-strip" style={fade(0.8)}>
        {stats.map((st) => (
          <div key={st.label} className="hh-st">
            <span className="hh-stat-ic"><st.Icon size={16} aria-hidden /></span>
            <div>
              <div className="hh-stat-val">{st.val}</div>
              <div className="hh-stat-lbl">{st.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const HERO_SERVICES = [
  {
    title: "Solar Inverter Repair",
    sub: "AMC · O&M · PCB Repair",
    href: "/services/solar-inverter",
    img: "/services/photos/inverter-relay-board.jpg",
    pos: "center",
    bg: "/services/photos/inverter-pcb-closeup-wide.jpg",
    bgPos: "right center",
    desc: "Component-level repair for all major inverter brands, preventive maintenance, AMCs and complete plant O&M.",
  },
  {
    title: "Design & PMC",
    sub: "Solar · Substation · TL",
    href: "/services/design-pmc",
    img: "/sunce1.jpeg",
    pos: "center 78%",
    bg: "/sunce1.jpeg",
    bgPos: "center 80%",
    desc: "IEC / IS compliant design for solar plants, substations and transmission lines, with independent project management.",
  },
  {
    title: "EPC",
    sub: "Rooftop to utility scale",
    href: "/services/epc",
    img: "/sunce4.jpg",
    pos: "center",
    bg: "/sunce4.jpg",
    bgPos: "center",
    desc: "End-to-end solar EPC under one contract, from 1 MW rooftops to 500 MW+ ground-mount plants.",
  },
  {
    title: "IoT & SCADA",
    sub: "Real-time monitoring",
    href: "/services/iot-scada",
    img: "/services/photos/inverter-data-logging-site.jpg",
    pos: "center 30%",
    bg: "/sunce2.jpg",
    bgPos: "center 35%",
    desc: "String and inverter-level monitoring with our own SNet devices, live dashboards and automated alerts.",
  },
];

/** How long each service stays on screen in the hero and About carousels. */
const SLIDE_MS = 5000;

/** About section: photos of the four services, changing on their own. */
function ServiceCarousel() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const go = (i: number) => {
    setIdx((i + HERO_SERVICES.length) % HERO_SERVICES.length);
    setCycle((c) => c + 1);
  };
  return (
    <div className="svc-car" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {HERO_SERVICES.map((sv, i) => (
        <img
          key={sv.href}
          src={sv.img}
          alt={`Sunce Renewables ${sv.title}`}
          className={`svc-car-img${i === idx ? " is-on" : ""}`}
          style={{ objectPosition: sv.pos }}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
      <Link href={HERO_SERVICES[idx].href} className="svc-car-cap">
        <span className="svc-car-no">0{idx + 1}</span>
        {HERO_SERVICES[idx].title}
        <LuArrowUpRight size={14} aria-hidden />
      </Link>
      <div className="svc-car-dots">
        {HERO_SERVICES.map((sv, i) => (
          <button
            key={sv.href}
            type="button"
            aria-label={`Show ${sv.title}`}
            className={`svc-car-dot${i === idx ? " is-on" : ""}`}
            onClick={() => go(i)}
          >
            {i === idx ? (
              <span
                key={cycle}
                style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                onAnimationEnd={() => go(idx + 1)}
              />
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}

function CuttingEdgeIntro() {
  return (
    <section className="hp-sec" style={{ background: "#fff" }}>
      <div className="rv sec-head">
        <div>
          <span className="slabel">End-to-End Solar Services</span>
          <h2 className="h-sec">
            One Partner Across the <span className="serif-it" style={{ color: "var(--brand)" }}>Solar Project Lifecycle</span>
          </h2>
        </div>
        <p className="sec-lead">
          From the first design drawing to years of reliable generation, Sunce
          covers four service lines: <strong>Solar Inverter Repair</strong>{" "}and
          AMC and plant O&amp;M; <strong>Design &amp; PMC</strong>{" "}for solar plants, substations up
          to 400 kV and transmission lines up to 765 kV; <strong>EPC</strong>{" "}from
          rooftops to utility-scale plants; and <strong>IoT &amp; SCADA</strong>{" "}monitoring with our o wn SNet
          devices. Project owners, EPC firms and lenders across India rely on us
          for engineering they can build on and plants that keep performing.
        </p>
      </div>

      <div className="cg">
        <div className="rv ab-media">
          <ServiceCarousel />
          <div className="ab-float">
            <div className="ab-float-row">
              <span className="ab-float-ic"><LuUsers size={18} aria-hidden /></span>
              <div>
                <div className="ab-float-val">350+</div>
                <div className="ab-float-lbl">Skilled professionals</div>
              </div>
            </div>
            <div className="ab-float-row">
              <span className="ab-float-ic"><LuCalendar size={18} aria-hidden /></span>
              <div>
                <div className="ab-float-val">2016</div>
                <div className="ab-float-lbl">Established</div>
              </div>
            </div>
          </div>
        </div>

        <div className="rv">
          <span className="slabel">Get to know us</span>
          <h3 className="h-sec h-sm">Find Out More About Us</h3>
          <p className="body-p">
            At Sunce, established in 2016 by three visionary technocrats, we
            believe in redefining the way businesses and products are developed.
            Our unique approach focuses on a market-pull orientation rather than
            a technology-push model. By gaining in-depth market insights before
            creating technology solutions, we ensure customer satisfaction and
            market readiness for our products.
          </p>
          <p className="body-p">
            Whether it&apos;s engineering a new solar plant or substation,
            managing a project through construction and commissioning, repairing
            an inverter breakdown, or monitoring a running plant in real time,
            our services are tailored to meet market demands effectively.
          </p>
          <p className="body-p">
            Our commercial mindset drives our mission at Sunce. We bring together
            entrepreneurial thinkers with exceptional technical expertise and
            business acumen. With over 350 skilled professionals, we&apos;ve
            developed comprehensive capabilities in product development and
            business growth.
          </p>
          <div className="hp-btns">
            <Link href="/about" className="btn-choco">Explore Now</Link>
            <Link href="/login" className="btn-dark">Log In</Link>
            <Link href="/signup" className="btn-dark">
              Raise a Ticket <LuArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const PRODUCT_CARDS = [
  {
    title: "SNet Portable String Monitoring",
    tab: "String Monitoring",
    img: "/1.png",
    href: "/products/snet-portable-string-monitoring-device",
    desc: "A PV string monitoring device that detects abnormal conditions in a solar plant. It monitors every string in a combiner box without interrupting generation.",
    specs: ["12 to 24-channel DC current measurement", "Voltage measurement up to 1500 V DC", "Reverse current detection up to -5 A", "4G communication and Modbus RTU"],
  },
  {
    title: "SNet LoRa",
    tab: "LoRa Module",
    img: "/2.png",
    href: "/products/snet-lora",
    desc: "Wireless data acquisition over LoRa, supporting wireless sensors and wireless RS485 serial data conversion across large plant sites.",
    specs: ["Communication distance up to 12 km in open areas", "Up to 250 device collecting points", "Modbus TCP and Modbus RTU compatible", "Encrypted, bidirectional data transfer"],
  },
  {
    title: "SNet IoT Gateway",
    tab: "IoT Gateway",
    img: "/3.png",
    href: "/products/snet-iot-gateway",
    desc: "Collects data from inverters, meters and sensors and sends it to your monitoring platform, with digital inputs and outputs for remote control.",
    specs: ["RS232 and RS485 ports for data acquisition", "HTTP, TCP/IP, FTP and MQTT support", "Programmable automation logic", "Operating temperature -40 to +85 °C"],
  },
];

/** Counts a stat like "500 MW+" up from 0 the first time it scrolls into view. */
function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  // Server render and no-JS show the final number; the count starts after mount.
  const [n, setN] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setN(0);
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setN(Math.round(eased * target));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{n}{suffix}</span>
    </span>
  );
}

const BAND_STATS = [
  { val: "15+", label: "Team Experience" },
  { val: "500 MW+", label: "Utility Size Capacity" },
  { val: "200 MW+", label: "Rooftop Capacity" },
  { val: "40+", label: "Customer Service Base" },
  { val: "25+", label: "Team Size" },
];

function ProductsShowcase() {
  const { openWAModal } = useModal();
  const [prod, setProd] = useState(0);

  return (
    <section id="products" style={{ background: "#fff" }}>
      <div style={{ background: "var(--brand-navy)", color: "#fff" }}>
        <div className="rv hp-band" style={{ padding: "34px var(--gutter)" }}>
          {BAND_STATS.map((s) => (
            <div key={s.label} className="hp-band-item">
              <div className="hp-band-val"><CountUp value={s.val} /></div>
              <div className="hp-band-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hp-sec">
        <div className="rv sec-head">
          <div>
            <span className="slabel">Latest Products</span>
            <h2 className="h-sec">Our Products &amp; Services</h2>
          </div>
          <p className="sec-lead">
            SNet monitoring hardware developed in-house, backed by the same team
            that designs, builds and maintains your plant.
          </p>
        </div>

        <div className="rv px">
          <div className="px-tabs" role="tablist" aria-label="SNet products">
            {PRODUCT_CARDS.map((p, i) => (
              <button
                key={p.title}
                type="button"
                role="tab"
                id={`px-tab-${i}`}
                aria-selected={i === prod}
                aria-controls={`px-panel-${i}`}
                className={`px-tab${i === prod ? " is-active" : ""}`}
                onClick={() => setProd(i)}
              >
                <span className="px-tab-no">0{i + 1}</span>
                {p.tab}
              </button>
            ))}
          </div>
          <div className="px-panels">
            {PRODUCT_CARDS.map((p, i) => (
              <div
                key={p.title}
                id={`px-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`px-tab-${i}`}
                className={`px-panel${i === prod ? " is-active" : ""}`}
              >
                <div className="px-info">
                  <div className="px-tag">SNet Series</div>
                  <h3 className="px-title">{p.title}</h3>
                  <p className="px-desc">{p.desc}</p>
                  <ul className="px-specs">
                    {p.specs.map((sp) => (
                      <li key={sp}><LuCheck size={15} aria-hidden /> {sp}</li>
                    ))}
                  </ul>
                  <div className="px-actions">
                    <Link href={p.href} className="btn-choco" tabIndex={i === prod ? 0 : -1} style={{ fontWeight: 600 }}>
                      View Details <LuArrowRight size={16} aria-hidden />
                    </Link>
                    <button type="button" onClick={openWAModal} className="px-enquire" tabIndex={i === prod ? 0 : -1}>
                      Send Enquiry
                    </button>
                  </div>
                </div>
                <div className="px-media">
                  <img
                    src={p.img}
                    alt={p.title}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wg feat">
          <div className="rv feat-panel">
            <span className="slabel slabel-light">Why choose us</span>
            <h3 className="feat-title">Design, Build, Maintain &amp; Monitor</h3>
            <p className="feat-copy">
              One accountable team for the whole life of your solar asset — ISO 9001 certified, with 3150 MW+ of projects delivered.
            </p>
            <div className="feat-sub">Our Service Lines</div>
            <ul className="feat-list">
              <li><LuCheck size={16} aria-hidden /> Solar inverter repair, AMC &amp; O&amp;M — all makes, out of warranty</li>
              <li><LuCheck size={16} aria-hidden /> Solar, substation &amp; transmission line design, PMC &amp; LIE</li>
              <li><LuCheck size={16} aria-hidden /> Solar EPC — rooftop to utility scale</li>
              <li><LuCheck size={16} aria-hidden /> IoT &amp; SCADA plant monitoring</li>
            </ul>
            <button type="button" onClick={openWAModal} className="btn-light" style={{ alignSelf: "flex-start", fontWeight: 600 }}>
              Contact Us <LuArrowRight size={16} aria-hidden />
            </button>
          </div>

          <div className="rv feat-media">
            <img
              src="/4.webp"
              alt="Sunce Renewables team at work"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICES: Array<{
  Icon: IconType;
  title: string;
  sub: string;
  desc: string;
  img: string;
  href: string;
  tag: string | null;
  fit?: "cover" | "contain";
  pos?: string;
}> = [
  {
    Icon: LuWrench,
    title: "Solar Inverter Repair",
    sub: "Repair · Maintenance & AMC · O&M",
    desc: "Component-level repair for all major brands, preventive maintenance, AMCs and complete plant O&M — we restore inverters that others would replace.",
    img: "/design.png.webp",
    href: "/services/solar-inverter",
    tag: null,
    fit: "cover",
    pos: "center",
  },
  {
    Icon: LuChartColumn,
    title: "Design & PMC",
    sub: "Solar · Substation · Transmission Line",
    desc: "IEC / IS compliant design engineering and independent project management — from DPR through construction supervision to commissioning.",
    img: "/sunce1.jpeg",
    href: "/services/design-pmc",
    tag: null,
    fit: "cover",
    pos: "center",
  },
  {
    Icon: LuHardHat,
    title: "EPC",
    sub: "Engineering · Procurement · Construction",
    desc: "End-to-end solar EPC under one contract — from 1 MW rooftops to 500 MW+ ground-mount plants, through testing and commissioning.",
    img: "/sunce4.jpg",
    href: "/services/epc",
    tag: null,
    fit: "cover",
    pos: "center",
  },
  {
    Icon: LuChartBar,
    title: "IoT & SCADA",
    sub: "Real-Time Plant Monitoring",
    desc: "Inverter and string-level monitoring with our own SNet devices, live dashboards and automated alerts — full plant visibility from anywhere.",
    img: "/sunce2.jpg",
    href: "/services/iot-scada",
    tag: null,
    fit: "cover",
    pos: "center 35%",
  },
];

function Services() {
  return (
    <section id="services" className="hp-sec" style={{ background: "var(--brand-mist)" }}>
      <div className="rv sec-head">
        <div>
          <span className="slabel">What We Do</span>
          <h2 className="h-sec">Complete Solar Energy Services</h2>
        </div>
        <p className="sec-lead">
          Four focused service lines, one engineering team — covering every
          stage from design and construction to repair and live monitoring.
        </p>
      </div>
      <div className="sg svc-grid">
        {SERVICES.map((s, i) => (
          <Link key={s.href} href={s.href} className="rv sc" style={{ transitionDelay: `${i * 0.09}s`, textDecoration: "none" }}>
            <div className="sc-mw">
            <div className="sc-media">
              <img
                className="sc-img"
                src={s.img}
                alt={s.title}
                style={{
                  objectFit: s.fit ?? "cover",
                  objectPosition: s.pos ?? "center",
                }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <span className="sc-line" aria-hidden />
            </div>
            <span className="sc-icon"><s.Icon size={20} /></span>
            </div>
            <div className="sc-body">
              <div className="sc-sub">{s.sub}</div>
              <h3 className="sc-title">{s.title}</h3>
              <p className="sc-desc">{s.desc}</p>
              <div className="sc-foot">
                <span className="sc-more">Learn more</span>
                <span className="circle-btn"><LuArrowUpRight size={17} aria-hidden /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const SEGMENTS: Array<{ Icon: IconType; title: string; desc: string; href: string }> = [
  { Icon: LuHouse, title: "Residential Rooftops", desc: "Rooftop systems designed, installed and serviced for homes and housing societies.", href: "/services/epc" },
  { Icon: LuFactory, title: "Commercial & Industrial", desc: "Captive rooftop and ground-mount plants for factories, offices and warehouses.", href: "/services/epc" },
  { Icon: LuSunMedium, title: "Utility-Scale Solar Parks", desc: "Design, PMC and EPC support for ground-mount plants of 500 MW and above.", href: "/services/design-pmc" },
  { Icon: LuUtilityPole, title: "Substations & Transmission", desc: "Engineering for 220 kV and 400 kV substations and 66 kV to 765 kV lines.", href: "/services/design-pmc" },
  { Icon: LuGauge, title: "Plant Owners & IPPs", desc: "Inverter repair, AMC and string-level monitoring that protect generation.", href: "/services/solar-inverter" },
  { Icon: LuLandmark, title: "Lenders & Investors", desc: "Lender's Independent Engineering, due diligence and progress monitoring.", href: "/services/design-pmc" },
];

function Segments() {
  return (
    <section className="hp-sec" style={{ background: "#fff" }}>
      <div className="rv sec-head">
        <div>
          <span className="slabel">Who We Work With</span>
          <h2 className="h-sec">Built for Every Kind of Project</h2>
        </div>
        <p className="sec-lead">
          From a single rooftop to a grid-connected solar park, the same team
          brings the right engineering and service support to each project.
        </p>
      </div>
      <div className="rv seg-grid">
        {SEGMENTS.map((g) => (
          <Link key={g.title} href={g.href} className="seg">
            <span className="seg-ic"><g.Icon size={20} aria-hidden /></span>
            <span className="seg-arrow" aria-hidden><LuArrowUpRight size={16} /></span>
            <h3 className="seg-title">{g.title}</h3>
            <p className="seg-desc">{g.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function About() {
  const sp = ["Solar Inverter Repair & AMC", "Plant O&M", "Solar & Substation Design & PMC", "Solar EPC", "IoT & SCADA Monitoring", "Pan India Coverage"];
  return (
    <section className="hp-sec" style={{ background: "#fff" }}>
      <div className="ag" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center" }}>
        <div className="rv mg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "250px 200px", gap: 14, position: "relative" }}>
          <div className="mi" style={{ gridRow: "1/3" }}><img src="/sunce2.jpg" alt="Sunce Renewables team in Noida" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="mi"><img src="/sunce4.jpg" alt="Sunce Renewables solar project work" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="mi"><img src="/sunce1.jpeg" alt="Rooftop solar plant maintained by Sunce Renewables" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="ab-badge">
            <div className="ab-badge-val">7+</div>
            <div className="ab-badge-lbl">Years of<br />Excellence</div>
          </div>
        </div>
        <div className="rv" style={{ transitionDelay: "0.15s" }}>
          <span className="slabel">Who We Are</span>
          <h2 className="h-sec" style={{ marginBottom: 20 }}>Powering India&apos;s Clean Energy Future</h2>
          <p className="body-p">Founded in 2017, Sunce Renewables Pvt. Ltd. is headquartered in Sector 80, NOIDA. We provide innovative products and service solutions — delivering expert consultancy from project conception all the way to commissioning.</p>
          <p className="body-p">Our engineers design solar plants, substations and transmission lines, build them through EPC, manage projects through PMC, keep running plants healthy with PCB-level inverter repair and O&amp;M, and give owners full visibility through IoT &amp; SCADA monitoring.</p>
          <div className="sp-list">
            {sp.map((item) => (
              <div key={item} className="sp-item">
                <span className="sp-ic"><LuCheck size={14} aria-hidden /></span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY: Array<{ Icon: IconType; title: string; desc: string }> = [
  { Icon: LuWrench, title: "Card-Level PCB Repair", desc: "Deep component diagnostics most providers skip. We repair what others replace." },
  { Icon: LuChartColumn, title: "Standards-Compliant Design", desc: "IEC / IS compliant engineering for solar plants, substations up to 400 kV and lines up to 765 kV." },
  { Icon: LuStar, title: "Independent PMC & LIE", desc: "Unbiased project management and lender's engineering, with 3150 MW+ of project exposure." },
  { Icon: LuChartBar, title: "IoT-Enabled SCADA", desc: "Our own SNet devices and live dashboards maximising plant uptime and ROI." },
  { Icon: LuGlobe, title: "Pan India Reach", desc: "Remote monitoring + nationwide field teams for rapid on-site support." },
  { Icon: LuTicket, title: "Single-Partner Approach", desc: "Design to decommission — one team, one point of contact, zero gaps." },
];

function WhyUs() {
  return (
    <section className="hp-sec" style={{ background: "var(--brand-navy)" }}>
      <div className="rv sec-head">
        <div>
          <span className="slabel slabel-light">Why Sunce</span>
          <h2 className="h-sec" style={{ color: "#fff" }}>The Sunce Advantage</h2>
        </div>
        <p className="sec-lead" style={{ color: "var(--brand-pale)" }}>
          What project owners, EPC firms and lenders get when they work with a
          single, accountable engineering partner.
        </p>
      </div>
      <div className="wg why-grid">
        {WHY.map((w, i) => (
          <div key={w.title} className="rv wc" style={{ transitionDelay: `${i * 0.07}s` }}>
            <div className="ic-tile"><w.Icon size={22} /></div>
            <h3 className="wc-title">{w.title}</h3>
            <p className="wc-desc">{w.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const IMGS: Array<{
    src: string;
    label: string;
    fit?: "cover" | "contain";
    pos?: string;
  }> = [
    { src: "/sunce1.jpeg", label: "Inverter PCB Repair Lab" },
    { src: "/sunce2.jpg", label: "Solar Farm O&M" },
    { src: "/sunce4.jpg", label: "SCADA Control Room" },
    {
      src: "/design.png.webp",
      label: "Rooftop Installation",
      fit: "contain",
      pos: "center",
    },
  ];
  return (
    <section style={{ background: "var(--cream)", padding: "64px var(--gutter)" }}>
      <div className="rv" style={{ marginBottom: 36 }}>
        <span className="slabel">Our Work</span>
        <h2 className="h-sec">Projects &amp; Installations</h2>
      </div>
      <div className="pg" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "270px 270px", gap: 16 }}>
        <div className="rv mi" style={{ gridRow: "1/3", position: "relative" }}>
          <img src={IMGS[0].src} alt={IMGS[0].label} style={{ width: "100%", height: "100%", objectFit: IMGS[0].fit ?? "cover", objectPosition: IMGS[0].pos ?? "center" }} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(20,27,52,0.65), transparent)", padding: "20px 18px 15px", borderRadius: "0 0 14px 14px" }}><span style={{ fontSize: "0.6875rem", color: "var(--cream)", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}>{IMGS[0].label}</span></div>
        </div>
        {IMGS.slice(1, 3).map((img, i) => (
          <div key={i} className="rv mi" style={{ position: "relative", transitionDelay: `${(i + 1) * 0.1}s` }}>
            <img src={img.src} alt={img.label} style={{ width: "100%", height: "100%", objectFit: img.fit ?? "cover", objectPosition: img.pos ?? "center" }} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(20,27,52,0.65), transparent)", padding: "16px 14px 12px", borderRadius: "0 0 14px 14px" }}><span style={{ fontSize: "0.6875rem", color: "var(--cream)", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}>{img.label}</span></div>
          </div>
        ))}
        <div className="rv mi" style={{ gridColumn: "2/4", position: "relative", transitionDelay: "0.3s" }}>
          <img src={IMGS[3].src} alt={IMGS[3].label} style={{ width: "100%", height: "100%", objectFit: IMGS[3].fit ?? "cover", objectPosition: IMGS[3].pos ?? "center" }} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(20,27,52,0.65), transparent)", padding: "16px 14px 12px", borderRadius: "0 0 14px 14px" }}><span style={{ fontSize: "0.6875rem", color: "var(--cream)", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}>{IMGS[3].label}</span></div>
        </div>
      </div>
    </section>
  );
}




const CTA_SERVICES = ["Solar Inverter Repair", "Design & PMC", "Solar EPC", "IoT & SCADA Monitoring", "Other"];

function CTA() {
  const waNumber = useWhatsappNumber();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(CTA_SERVICES[0]);
  const [msg, setMsg] = useState("");
  const [tried, setTried] = useState(false);
  const phoneOk = phone.replace(/\D/g, "").length >= 10;
  const ok = name.trim().length > 1 && phoneOk;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!ok) return;
    const text =
      `Hello Sunce Renewables,\n\nName: ${name.trim()}\nPhone: ${phone.trim()}\nService: ${service}` +
      (msg.trim() ? `\nRequirement: ${msg.trim()}` : "") +
      "\n\nPlease contact me with a quote.";
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section className="hp-sec" style={{ background: "#fff" }}>
      <div className="rv hp-cta">
        <div className="hp-cta-copy">
          <span className="slabel slabel-light">Free Consultation</span>
          <h2 className="h-sec" style={{ color: "#fff", marginBottom: 12 }}>Ready to get started?</h2>
          <p className="hp-cta-lead">
            Tell us about your plant or project. Our team will get back to you with a free
            consultation and quote for inverter service, Design &amp; PMC, EPC or SCADA monitoring.
          </p>
          <ul className="hp-cta-contact">
            <li><LuPhone size={16} aria-hidden /> <a href="tel:+919540263987">+91 95402 63987</a></li>
            <li><LuMail size={16} aria-hidden /> <a href="mailto:info@suncerenewable.com">info@suncerenewable.com</a></li>
            <li><LuMapPin size={16} aria-hidden /> D-98, Block D, Sector 80, Noida, Uttar Pradesh 201305</li>
          </ul>
        </div>
        <form className="hp-form" onSubmit={submit} noValidate>
          <div className="hp-form-row">
            <label className="hp-field">
              <span>Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={tried && name.trim().length < 2} />
            </label>
            <label className="hp-field">
              <span>Phone</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" aria-invalid={tried && !phoneOk} />
            </label>
          </div>
          <label className="hp-field">
            <span>Service</span>
            <select value={service} onChange={(e) => setService(e.target.value)}>
              {CTA_SERVICES.map((sv) => <option key={sv}>{sv}</option>)}
            </select>
          </label>
          <label className="hp-field">
            <span>Requirement (optional)</span>
            <textarea rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} />
          </label>
          {tried && !ok ? <div className="hp-form-err">Please enter your name and a valid phone number.</div> : null}
          <button type="submit" className="hp-form-btn">
            Get a Free Quote <LuSend size={16} aria-hidden />
          </button>
        </form>
      </div>
    </section>
  );
}

export default function HomePage() {
  useReveal();

  return (
    <main>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
      <Hero />
      <CuttingEdgeIntro />
      <Services />
      <Segments />
      <ProductsShowcase />
      <About />
      <WhyUs />
      <CTA />
    </main>
  );
}
