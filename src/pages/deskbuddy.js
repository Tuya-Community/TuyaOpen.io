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

export default function DeskBuddyLanding() {
  const { i18n, siteConfig } = useDocusaurusContext()
  const locale = i18n.currentLocale === 'zh' || i18n.currentLocale === 'ko' ? i18n.currentLocale : 'en'
  const c = deskBuddyCopy[locale] || deskBuddyCopy.en
  const pageRef = useRef(null)
  const [revealReady, setRevealReady] = useState(false)
  const [activeScreen, setActiveScreen] = useState(0)
  const [galleryPaused, setGalleryPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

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
                <p className={styles.availability}>
                  <span className={styles.availabilityDot} aria-hidden="true" />
                  <strong>{c.hero.availability}</strong>
                  <a className={styles.availabilityNote} href={lp(c.hero.storeUrl)}>
                    {c.hero.availabilityNote}
                  </a>
                </p>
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
                <div className={styles.heroFloatScreen}>
                  <Screen
                    src={`/img/deskbuddy/ui/conversation_idle.png`}
                    alt={screens[1]?.caption || 'DeskBuddy idle face'}
                  />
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
                <div className={styles.faceDevice}>
                  <span className={styles.faceWheel} aria-hidden="true" />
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
                    <h3 className={styles.h3}>{item.title}</h3>
                    <p className={styles.cardBody}>{item.body}</p>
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
              <img
                src={c.hardware.diagram}
                alt={c.hardware.diagramAlt}
                width="1280"
                height="1016"
                loading="lazy"
                decoding="async"
              />
              <figcaption>{c.hardware.diagramCaption}</figcaption>
            </figure>
          </section>

          {/* Developer */}
          <section className={styles.devSection}>
            <div className={styles.devInner}>
              <div className={clsx(styles.devCopy, styles.reveal)}>
                <h2 className={clsx(styles.h2, styles.h2OnDark)}>{c.dev.title}</h2>
                <p className={clsx(styles.lede, styles.ledeOnDark)}>{c.dev.body}</p>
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
      </div>
    </Layout>
  )
}
