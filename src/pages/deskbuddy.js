import Head from '@docusaurus/Head'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import clsx from 'clsx'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { deskBuddyCopy } from '../data/deskBuddyCopy'
import { localePath } from '../utils/localePath'
import styles from './deskbuddy.module.css'

const RESOURCE_ICONS = {
  doc: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </svg>
  ),
  download: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5M12 15V3" />
    </svg>
  ),
  code: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
    </svg>
  ),
}

function Screen({ src, alt, className }) {
  return <img className={clsx(styles.roundScreen, className)} src={src} alt={alt} loading="lazy" decoding="async" />
}

const TILES_2048 = [
  { v: '2', bg: '#eee4da', fg: '#776e65', fs: 30 },
  { v: '4', bg: '#ede0c8', fg: '#776e65', fs: 30 },
  { v: '8', bg: '#f2b179', fg: '#ffffff', fs: 30 },
  { v: '16', bg: '#f59563', fg: '#ffffff', fs: 28 },
  { v: '32', bg: '#f67c5f', fg: '#ffffff', fs: 28 },
  { v: '64', bg: '#f65e3b', fg: '#ffffff', fs: 28 },
  { v: '128', bg: '#edcf72', fg: '#ffffff', fs: 23 },
  { v: '256', bg: '#edcc61', fg: '#ffffff', fs: 23 },
  { v: '2048', bg: '#edc22e', fg: '#ffffff', fs: 19 },
]

function AppArt({ id }) {
  switch (id) {
    case 'radio':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <g stroke="#5b9dff" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M152 76a40 40 0 0 1 56 0" />
            <path d="M160 84a28 28 0 0 1 40 0" />
            <path d="M169 93a16 16 0 0 1 22 0" />
          </g>
          <circle cx="180" cy="104" r="5" fill="#5b9dff" />
          <circle cx="250" cy="74" r="4" fill="#ff5a5a" />
          <text x="304" y="80" textAnchor="end" fontSize="16" fontWeight="700" letterSpacing="2" fill="#ff8a8a">
            LIVE
          </text>
          <text x="180" y="178" textAnchor="middle" fontSize="44" fontWeight="700" fill="#ffffff">
            Lo-Fi Beats
          </text>
          <text x="180" y="212" textAnchor="middle" className={styles.appSmallText}>
            Chillhop station
          </text>
          <rect x="72" y="246" width="216" height="6" rx="3" fill="#2a2f38" />
          <rect x="72" y="246" width="140" height="6" rx="3" fill="#5b9dff" opacity="0.9" />
          <circle cx="212" cy="249" r="7" fill="#ffffff" />
          <g fill="#c9d2de">
            <rect x="100" y="296" width="5" height="20" rx="2.5" />
            <path d="M126 296v20l-19-10z" />
            <rect x="255" y="296" width="5" height="20" rx="2.5" />
            <path d="M234 296v20l19-10z" />
          </g>
          <circle cx="180" cy="306" r="24" fill="#5b9dff" />
          <path d="M173 294l19 12-19 12z" fill="#ffffff" />
        </svg>
      )
    case 'stocks':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <text x="56" y="110" className={styles.appRowText}>
            TUYA
          </text>
          <text x="304" y="110" textAnchor="end" className={styles.appUpText}>
            +2.41%
          </text>
          <text x="56" y="146" className={styles.appSmallText}>
            GD32
          </text>
          <text x="304" y="146" textAnchor="end" className={styles.appUpText}>
            +0.86%
          </text>
          <polygon
            points="48,306 48,238 104,204 150,220 206,166 252,182 312,128 312,306"
            fill="rgba(53, 208, 127, 0.12)"
          />
          <polyline
            points="48,238 104,204 150,220 206,166 252,182 312,128"
            fill="none"
            stroke="#35d07f"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="48" y="306" width="264" height="2" rx="1" fill="#2a2f38" />
        </svg>
      )
    case 'weather':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <g stroke="#ffcf5c" strokeWidth="5" strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
              const rad = (angle * Math.PI) / 180
              return (
                <line
                  key={angle}
                  x1={128 + Math.cos(rad) * 54}
                  y1={128 + Math.sin(rad) * 54}
                  x2={128 + Math.cos(rad) * 70}
                  y2={128 + Math.sin(rad) * 70}
                />
              )
            })}
          </g>
          <circle cx="128" cy="128" r="42" fill="#ffcf5c" />
          <g fill="#dfe6f0">
            <ellipse cx="216" cy="198" rx="62" ry="32" />
            <ellipse cx="170" cy="210" rx="46" ry="26" />
            <ellipse cx="254" cy="212" rx="40" ry="24" />
          </g>
          <text x="180" y="312" textAnchor="middle" className={styles.appBigText}>
            23°
          </text>
        </svg>
      )
    case 'clock':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180 - Math.PI / 2
            const major = i % 3 === 0
            const inner = major ? 100 : 108
            return (
              <line
                key={i}
                x1={180 + Math.cos(rad) * inner}
                y1={180 + Math.sin(rad) * inner}
                x2={180 + Math.cos(rad) * 122}
                y2={180 + Math.sin(rad) * 122}
                stroke={major ? '#f2f5fa' : '#3a4150'}
                strokeWidth={major ? 7 : 4}
                strokeLinecap="round"
              />
            )
          })}
          <g strokeLinecap="round">
            <line
              x1="180"
              y1="180"
              x2="180"
              y2="124"
              stroke="#f2f5fa"
              strokeWidth="12"
              transform="rotate(305 180 180)"
            />
            <line x1="180" y1="180" x2="180" y2="92" stroke="#f2f5fa" strokeWidth="8" transform="rotate(60 180 180)" />
            <line x1="180" y1="180" x2="180" y2="76" stroke="#5b9dff" strokeWidth="4" transform="rotate(204 180 180)" />
            <line x1="180" y1="180" x2="180" y2="198" stroke="#5b9dff" strokeWidth="4" transform="rotate(24 180 180)" />
          </g>
          <circle cx="180" cy="180" r="9" fill="#f2f5fa" />
          <circle cx="180" cy="180" r="4" fill="#5b9dff" />
          <text x="180" y="258" textAnchor="middle" fontSize="17" fontWeight="600" letterSpacing="2" fill="#5a6373">
            DEC 6
          </text>
        </svg>
      )
    case 'pet':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <text x="142" y="78" textAnchor="middle" fill="#ff6b81" fontSize="26">
            ♥
          </text>
          <text x="180" y="74" textAnchor="middle" fill="#ff8b9a" fontSize="32">
            ♥
          </text>
          <text x="218" y="78" textAnchor="middle" fill="#ff6b81" fontSize="26">
            ♥
          </text>
          <g fill="#f2f5fa">
            <rect x="150" y="140" width="60" height="96" rx="8" />
            <rect x="128" y="164" width="104" height="52" rx="10" />
          </g>
          <rect x="152" y="164" width="14" height="20" rx="3" fill="#0a0c10" />
          <rect x="194" y="164" width="14" height="20" rx="3" fill="#0a0c10" />
          <rect x="171" y="192" width="18" height="10" rx="2" fill="#ffcf5c" />
          <rect x="150" y="236" width="26" height="14" rx="4" fill="#c9d2de" />
          <rect x="184" y="236" width="26" height="14" rx="4" fill="#c9d2de" />
          <rect x="104" y="254" width="152" height="5" rx="2.5" fill="#2a2f38" />
        </svg>
      )
    case 'timer':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <circle cx="180" cy="180" r="104" fill="none" stroke="#22262e" strokeWidth="16" />
          <circle
            cx="180"
            cy="180"
            r="104"
            fill="none"
            stroke="#5b9dff"
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray="408 653"
            transform="rotate(-90 180 180)"
          />
          <text x="180" y="198" textAnchor="middle" className={styles.appBigText}>
            04:32
          </text>
        </svg>
      )
    case 'assistant':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <defs>
            <radialGradient id="dbOrbGlow" cx="38%" cy="30%" r="78%">
              <stop offset="0%" stopColor="#a8ccff" />
              <stop offset="42%" stopColor="#5b9dff" />
              <stop offset="100%" stopColor="#2f5fd0" />
            </radialGradient>
          </defs>
          <circle cx="180" cy="172" r="112" fill="none" stroke="rgba(91, 157, 255, 0.14)" strokeWidth="3" />
          <circle cx="180" cy="172" r="88" fill="none" stroke="rgba(91, 157, 255, 0.24)" strokeWidth="3" />
          <circle cx="180" cy="172" r="62" fill="url(#dbOrbGlow)" />
          {[12, 26, 42, 26, 12].map((h, i) => (
            <rect
              key={i}
              x={151 + i * 13}
              y={172 - h / 2}
              width="6"
              height={h}
              rx="3"
              fill="rgba(255, 255, 255, 0.92)"
            />
          ))}
          <text x="180" y="304" textAnchor="middle" className={styles.appSmallText}>
            LISTENING
          </text>
        </svg>
      )
    case 'flappy':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <text x="180" y="96" textAnchor="middle" className={styles.appScoreText}>
            12
          </text>
          <g fill="#3ddc6a">
            <rect x="236" y="0" width="46" height="118" />
            <rect x="230" y="118" width="58" height="20" rx="4" />
            <rect x="86" y="242" width="46" height="120" />
            <rect x="80" y="222" width="58" height="20" rx="4" />
          </g>
          <g>
            <rect x="140" y="168" width="58" height="40" rx="14" fill="#ffd34d" />
            <circle cx="184" cy="180" r="9" fill="#ffffff" />
            <circle cx="186" cy="180" r="4" fill="#0a0c10" />
            <path d="M198 186l16 8-16 8z" fill="#ff8b3d" />
            <path d="M146 178q-14 6 0 14 6-8 0-14" fill="#f2b93d" />
          </g>
          <rect x="0" y="316" width="360" height="4" fill="#2a3a2f" />
        </svg>
      )
    case 'game2048':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          {TILES_2048.map((tile, i) => {
            const x = 57 + (i % 3) * 86
            const y = 57 + Math.floor(i / 3) * 86
            return (
              <g key={tile.v}>
                <rect x={x} y={y} width="74" height="74" rx="10" fill={tile.bg} />
                <text
                  x={x + 37}
                  y={y + 37 + tile.fs * 0.35}
                  textAnchor="middle"
                  fill={tile.fg}
                  fontSize={tile.fs}
                  fontWeight="700"
                >
                  {tile.v}
                </text>
              </g>
            )
          })}
        </svg>
      )
    case 'music':
      return (
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <text x="180" y="66" textAnchor="middle" className={styles.appSmallText}>
            Night Drive
          </text>
          <circle cx="180" cy="172" r="64" fill="#12151b" stroke="#2b3039" strokeWidth="3" />
          <circle cx="180" cy="172" r="48" fill="none" stroke="#1f242c" strokeWidth="2" />
          <circle cx="180" cy="172" r="18" fill="#08090b" stroke="#2b3039" strokeWidth="3" />
          <circle cx="180" cy="172" r="8" fill="#2b3039" />
          <path
            d="M124 172a56 56 0 0 1 22-44"
            fill="none"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {[26, 54, 38, 66, 30, 58, 22].map((h, i) => (
            <rect
              key={i}
              className={styles.appEqBar}
              x={93 + i * 26}
              y={312 - h}
              width="14"
              height={h}
              rx="4"
              fill="#5b9dff"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </svg>
      )
    default:
      return null
  }
}

export default function DeskBuddyLanding() {
  const { i18n, siteConfig } = useDocusaurusContext()
  const locale = i18n.currentLocale === 'zh' || i18n.currentLocale === 'ko' ? i18n.currentLocale : 'en'
  const c = deskBuddyCopy[locale] || deskBuddyCopy.en
  const pageRef = useRef(null)
  const [revealReady, setRevealReady] = useState(false)
  const [activeScreen, setActiveScreen] = useState(0)
  const [galleryPaused, setGalleryPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [diagramOpen, setDiagramOpen] = useState(false)

  const lp = useCallback((path) => localePath(locale, path), [locale])
  const ogImage = `${siteConfig.url}/img/deskbuddy/deskbuddy-hero.jpg`
  const screens = c.face.screens
  const currentScreen = screens[activeScreen] || screens[0]

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (event) => setReducedMotion(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!diagramOpen) {
      return undefined
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDiagramOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [diagramOpen])

  useEffect(() => {
    const root = pageRef.current
    if (!root) {
      return undefined
    }
    if (reducedMotion) {
      setRevealReady(true)
      root.querySelectorAll(`.${styles.reveal}`).forEach((el) => el.classList.add(styles.revealVisible))
      return undefined
    }
    setRevealReady(true)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealVisible)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    root.querySelectorAll(`.${styles.reveal}`).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion || galleryPaused) {
      return undefined
    }
    const timer = window.setInterval(() => {
      setActiveScreen((index) => (index + 1) % screens.length)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [reducedMotion, galleryPaused, screens.length])

  const selectScreen = (index) => {
    setActiveScreen(index)
    setGalleryPaused(true)
  }

  return (
    <Layout title={c.meta.title} description={c.meta.description}>
      <Head>
        <meta name="keywords" content={c.meta.keywords} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={c.meta.title} />
        <meta property="og:description" content={c.meta.description} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div ref={pageRef} className={clsx(styles.page, revealReady && styles.revealReady)}>
        <main>
          {/* Hero */}
          <section className={styles.hero}>
            <div className={styles.heroGlow} aria-hidden="true" />
            <div className={styles.heroInner}>
              <div className={styles.heroCopy}>
                <div className={styles.brandRow}>
                  <span className={styles.brandGiga}>
                    <img
                      className={styles.brandGigaIcon}
                      src="/img/deskbuddy/gigadevice-icon.png"
                      alt=""
                      width="746"
                      height="750"
                    />
                    <img
                      className={styles.brandGigaWord}
                      src="/img/deskbuddy/gigadevice-wordmark.png"
                      alt="GigaDevice"
                      width="189"
                      height="44"
                    />
                  </span>
                  <span className={styles.brandCross} aria-hidden="true">
                    ×
                  </span>
                  <img
                    className={styles.brandTuya}
                    src="/img/home/tuyaopen-logo-dark.png"
                    alt="TuyaOpen"
                    width="15549"
                    height="3701"
                  />
                </div>
                <h1 className={styles.heroTitle}>{c.hero.title}</h1>
                <p className={styles.tagline}>{c.hero.tagline}</p>
                <p className={styles.heroSentence}>{c.hero.sentence}</p>
                <div className={styles.heroActions}>
                  <Link to={lp(c.hero.primaryHref)} className={styles.btnPrimary}>
                    {c.hero.primaryCta} <span aria-hidden="true">→</span>
                  </Link>
                  <Link to={lp(c.hero.secondaryHref)} className={styles.btnGhost}>
                    {c.hero.secondaryCta}
                  </Link>
                </div>
              </div>
              <div className={styles.heroMedia}>
                <figure className={styles.heroFigure}>
                  <img
                    className={styles.heroImg}
                    src={c.hero.image}
                    alt={c.hero.imageAlt}
                    width="1536"
                    height="1024"
                    fetchPriority="high"
                  />
                </figure>
                <div className={styles.heroFloatRow}>
                  <div className={styles.heroFloatScreen}>
                    <Screen
                      src={`/img/deskbuddy/ui/conversation_idle.png`}
                      alt={screens[1]?.caption || 'DeskBuddy idle face'}
                    />
                  </div>
                  <div className={clsx(styles.heroFloatScreen, styles.heroFloatApp)}>
                    <AppArt id="radio" />
                  </div>
                  <div className={clsx(styles.heroFloatScreen, styles.heroFloatApp, styles.heroFloatAppFar)}>
                    <AppArt id="clock" />
                  </div>
                </div>
                <ul className={styles.heroChips}>
                  {c.hero.floatChips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Spec strip */}
          <section className={styles.specStrip} aria-label={c.hardware.title}>
            <div className={styles.specStripInner}>
              {c.specs.map((item) => (
                <div key={item.value} className={styles.specItem}>
                  <span className={styles.specValue}>{item.value}</span>
                  <span className={styles.specLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Face */}
          <section className={styles.faceSection}>
            <div className={styles.faceInner}>
              <div className={clsx(styles.faceCopy, styles.reveal)}>
                <h2 className={styles.h2}>{c.face.title}</h2>
                <p className={styles.lede}>{c.face.body}</p>
                <div className={styles.faceTabs} role="tablist" aria-label={c.face.tabAria}>
                  {screens.map((screen, index) => (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={activeScreen === index}
                      className={clsx(styles.faceTab, activeScreen === index && styles.faceTabActive)}
                      onClick={() => selectScreen(index)}
                    >
                      {screen.label}
                    </button>
                  ))}
                </div>
                <p className={styles.faceCaption} aria-live="polite">
                  {currentScreen.caption}
                </p>
              </div>
              <div className={clsx(styles.faceStage, styles.reveal)}>
                <div className={styles.faceHalo} aria-hidden="true" />
                <div className={styles.faceUnit}>
                  <span className={styles.faceWheel} aria-hidden="true" />
                  <div className={styles.faceDevice}>
                    <span className={styles.faceCam} aria-hidden="true" />
                    <span className={styles.faceSensor} aria-hidden="true" />
                    <div className={styles.faceScreen}>
                      {screens.map((screen, index) => (
                        <img
                          key={screen.id}
                          className={clsx(styles.faceImg, activeScreen === index && styles.faceImgActive)}
                          src={screen.src}
                          alt={screen.label}
                          loading={index === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Apps lineup */}
          <section className={styles.appsSection} aria-label={c.apps.title}>
            <div className={styles.appsInner}>
              <div className={clsx(styles.appsHead, styles.reveal)}>
                <h2 className={clsx(styles.h2, styles.h2OnDark)}>{c.apps.title}</h2>
                <p className={clsx(styles.lede, styles.ledeOnDark)}>{c.apps.body}</p>
              </div>
              <ul className={styles.appsGrid}>
                {c.apps.items.map((app) => (
                  <li key={app.id} className={styles.reveal}>
                    <figure className={styles.appCard}>
                      <div className={styles.appScreen}>
                        <AppArt id={app.id} />
                      </div>
                      <figcaption>{app.label}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Feature bento */}
          <section className={styles.featureSection}>
            <div className={styles.sectionHead}>
              <h2 className={styles.h2}>{c.features.title}</h2>
            </div>
            <div className={styles.featureGrid}>
              {c.features.items.map((item) => {
                const wide = item.id === 'cameras'
                const full = item.id === 'ota'
                if (wide) {
                  return (
                    <article key={item.id} className={clsx(styles.featureCard, styles.featureCardMedia, styles.reveal)}>
                      <div className={styles.featureCardCopy}>
                        <h3 className={styles.h3}>{item.title}</h3>
                        <p className={styles.cardBody}>{item.body}</p>
                      </div>
                      <div className={styles.featureCardImage}>
                        <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
                      </div>
                    </article>
                  )
                }
                if (full) {
                  return (
                    <article key={item.id} className={clsx(styles.featureCard, styles.featureCardWide, styles.reveal)}>
                      <div className={styles.featureCardCopy}>
                        <h3 className={styles.h3}>{item.title}</h3>
                        <p className={styles.cardBody}>{item.body}</p>
                      </div>
                      <div className={styles.featureScreens}>
                        {item.screens?.map((src) => (
                          <Screen key={src} src={src} alt={item.title} />
                        ))}
                      </div>
                    </article>
                  )
                }
                return (
                  <article key={item.id} className={clsx(styles.featureCard, styles.reveal)}>
                    <div className={styles.featureCardCopy}>
                      <h3 className={styles.h3}>{item.title}</h3>
                      <p className={styles.cardBody}>{item.body}</p>
                    </div>
                    {item.screens?.length ? (
                      <div className={styles.featureScreens}>
                        {item.screens.map((src) => (
                          <Screen key={src} src={src} alt={item.title} />
                        ))}
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>
          </section>

          {/* Companion */}
          <section className={styles.companionSection}>
            <div className={styles.companionInner}>
              <figure className={clsx(styles.companionMedia, styles.reveal)}>
                <img src={c.companion.image} alt={c.companion.imageAlt} loading="lazy" decoding="async" />
              </figure>
              <div className={clsx(styles.companionCopy, styles.reveal)}>
                <h2 className={clsx(styles.h2, styles.h2OnDark)}>{c.companion.title}</h2>
                <p className={clsx(styles.lede, styles.ledeOnDark)}>{c.companion.body}</p>
                <ul className={styles.companionList}>
                  {c.companion.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Hardware */}
          <section className={styles.hardwareSection}>
            <div className={styles.hardwareInner}>
              <div className={clsx(styles.hardwareCopy, styles.reveal)}>
                <h2 className={styles.h2}>{c.hardware.title}</h2>
                <p className={styles.lede}>{c.hardware.body}</p>
                <dl className={styles.specList}>
                  {c.hardware.rows.map(([key, value]) => (
                    <div key={key} className={styles.specRow}>
                      <dt>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link to={lp(c.hardware.linkHref)} className={styles.textLink}>
                  {c.hardware.linkLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <figure className={clsx(styles.hardwareMedia, styles.reveal)}>
                <img
                  src={c.hardware.image}
                  alt={c.hardware.imageAlt}
                  width="1280"
                  height="839"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
            <figure className={clsx(styles.hardwareDiagram, styles.reveal)}>
              <h3 className={styles.hardwareDiagramTitle}>{c.hardware.diagramTitle}</h3>
              <button
                type="button"
                className={styles.diagramZoom}
                onClick={() => setDiagramOpen(true)}
                aria-label={c.hardware.diagramZoom}
              >
                <img
                  src={c.hardware.diagram}
                  alt={c.hardware.diagramAlt}
                  width="1280"
                  height="1016"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>{c.hardware.diagramCaption}</figcaption>
            </figure>
          </section>

          {/* Developer */}
          <section className={styles.devSection}>
            <div className={styles.devInner}>
              <div className={clsx(styles.devCopy, styles.reveal)}>
                <h2 className={clsx(styles.h2, styles.h2OnDark)}>{c.dev.title}</h2>
                <p className={clsx(styles.lede, styles.ledeOnDark)}>{c.dev.body}</p>
                {c.dev.highlights?.length ? (
                  <ul className={styles.devHighlights}>
                    {c.dev.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                <div className={styles.devActions}>
                  <Link to={lp(c.dev.primaryHref)} className={styles.btnPrimary}>
                    {c.dev.primaryCta} <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    className={styles.btnGhostOnDark}
                    href={c.dev.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {c.dev.secondaryCta}
                  </a>
                  <Link to={lp(c.dev.tertiaryHref)} className={styles.linkOnDark}>
                    {c.dev.tertiaryCta} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
              <Link
                to={lp(c.dev.primaryHref)}
                className={clsx(styles.devMonitor, styles.reveal)}
                aria-label={c.dev.primaryCta}
              >
                <div className={styles.macDisplay}>
                  <div className={styles.macDisplayScreen}>
                    <div className={styles.macDisplayInner}>
                      <img
                        src={c.dev.ideImage}
                        alt={c.dev.ideImageAlt}
                        className={styles.macDisplayImg}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                  <div className={styles.macDisplayNeck} aria-hidden="true" />
                  <div className={styles.macDisplayFoot} aria-hidden="true" />
                </div>
              </Link>
            </div>
          </section>

          {/* Resources */}
          <section className={styles.resourcesSection}>
            <div className={styles.sectionHead}>
              <h2 className={styles.h2}>{c.resources.title}</h2>
            </div>
            <div className={styles.resourcesGrid}>
              {c.resources.items.map((item) => {
                const external = item.external
                const content = (
                  <>
                    <span className={styles.resourceIcon}>{RESOURCE_ICONS[item.icon] || RESOURCE_ICONS.doc}</span>
                    <h3 className={styles.h3}>{item.title}</h3>
                    <p className={styles.cardBody}>{item.body}</p>
                    <span className={styles.resourceCta}>
                      {item.cta} <span aria-hidden="true">→</span>
                    </span>
                  </>
                )
                return external ? (
                  <a
                    key={item.id}
                    className={styles.resourceCard}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <Link key={item.id} className={styles.resourceCard} to={lp(item.href)}>
                    {content}
                  </Link>
                )
              })}
            </div>
          </section>

          {/* Final CTA */}
          <section className={styles.finalCta}>
            <div className={styles.finalInner}>
              <h2 className={styles.finalTitle}>{c.final.title}</h2>
              <p className={styles.finalBody}>{c.final.body}</p>
              <div className={styles.finalActions}>
                <Link to={lp(c.final.primaryHref)} className={styles.btnPrimary}>
                  {c.final.primaryCta} <span aria-hidden="true">→</span>
                </Link>
                <a className={styles.btnGhost} href={c.final.secondaryHref} target="_blank" rel="noopener noreferrer">
                  {c.final.secondaryCta}
                </a>
              </div>
              <p className={styles.finalNote}>{c.final.note}</p>
              <p className={styles.finalInBox}>{c.final.inBox}</p>
            </div>
          </section>
        </main>
        {diagramOpen ? (
          <div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={c.hardware.diagramAlt}
            onClick={() => setDiagramOpen(false)}
          >
            <img src={c.hardware.diagram} alt={c.hardware.diagramAlt} />
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setDiagramOpen(false)}
              aria-label={c.hardware.closeLabel}
            >
              ×
            </button>
          </div>
        ) : null}
      </div>
    </Layout>
  )
}
