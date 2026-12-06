import Head from '@docusaurus/Head'
import Link from '@docusaurus/Link'
import useBrokenLinks from '@docusaurus/useBrokenLinks'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import clsx from 'clsx'
import React, { useCallback, useEffect, useState } from 'react'

import { deskBuddyCopy } from '../../data/deskBuddyCopy'
import { localePath } from '../../utils/localePath'
import styles from './tech.module.css'

export default function DeskBuddyTech() {
  const { i18n } = useDocusaurusContext()
  const locale = i18n.currentLocale === 'zh' || i18n.currentLocale === 'ko' ? i18n.currentLocale : 'en'
  const c = (deskBuddyCopy[locale] || deskBuddyCopy.en).tech
  const lp = useCallback((path) => localePath(locale, path), [locale])
  const [activeId, setActiveId] = useState(c.nav[0].id)

  // Raw section ids aren't known to Docusaurus' built-in anchor checker (it only
  // sees anchors registered by theme components), so register them explicitly.
  const brokenLinks = useBrokenLinks()
  c.nav.forEach((item) => brokenLinks.collectAnchor(`#${item.id}`))

  useEffect(() => {
    const sections = c.nav.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!sections.length) {
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [c.nav])

  return (
    <Layout title={c.meta.title} description={c.meta.description}>
      <Head>
        <meta name="keywords" content="DeskBuddy datasheet, GD32H7, GD32H779, TuyaOpen, your_chat_bot, OTA" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={c.meta.title} />
        <meta property="og:description" content={c.meta.description} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <Link className={styles.backLink} to={lp(c.hero.backHref)}>
                ← {c.hero.backLabel}
              </Link>
              <h1 className={styles.heroTitle}>{c.hero.title}</h1>
              <p className={styles.heroBody}>{c.hero.body}</p>
              <div className={styles.heroActions}>
                <a className={styles.btnPrimary} href={c.hero.primaryHref} target="_blank" rel="noopener noreferrer">
                  {c.hero.primaryCta}
                </a>
                <a className={styles.btnGhost} href={c.hero.secondaryHref} target="_blank" rel="noopener noreferrer">
                  {c.hero.secondaryCta}
                </a>
                <Link className={styles.link} to={lp(c.hero.tertiaryHref)}>
                  {c.hero.tertiaryCta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <img
                src="/img/deskbuddy/deskbuddy-three-view.jpg"
                alt="DeskBuddy front, side and back views"
                width="1536"
                height="576"
                fetchPriority="high"
              />
            </figure>
          </div>
        </header>

        <div className={styles.layout}>
          <aside className={styles.toc}>
            <nav aria-label={c.hero.title}>
              <ul className={styles.tocList}>
                {c.nav.map((item) => (
                  <li key={item.id}>
                    <a
                      className={clsx(styles.tocLink, activeId === item.id && styles.tocLinkActive)}
                      href={`#${item.id}`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <main className={styles.content}>
            <section id="datasheet" className={styles.section} aria-labelledby="datasheet-heading">
              <h2 id="datasheet-heading" className={styles.h2}>
                {c.datasheet.title}
              </h2>
              <p className={styles.intro}>{c.datasheet.intro}</p>
              <figure className={styles.diagramFigure}>
                <img
                  src="/img/deskbuddy/deskbuddy-hardware-diagram.jpg"
                  alt={c.datasheet.diagramAlt}
                  width="1280"
                  height="1016"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              {c.datasheet.groups.map((group) => (
                <div key={group.title} className={styles.group}>
                  <h3 className={styles.h3}>{group.title}</h3>
                  <table className={styles.table}>
                    <tbody>
                      {group.rows.map(([key, value]) => (
                        <tr key={key}>
                          <th scope="row">{key}</th>
                          <td>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </section>

            <section id="controls" className={styles.section} aria-labelledby="controls-heading">
              <h2 id="controls-heading" className={styles.h2}>
                {c.controls.title}
              </h2>
              <p className={styles.intro}>{c.controls.intro}</p>
              <table className={styles.table}>
                <tbody>
                  {c.controls.rows.map(([key, value]) => (
                    <tr key={key}>
                      <th scope="row">{key}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className={styles.notes}>
                {c.controls.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>

            <section id="firmware" className={styles.section} aria-labelledby="firmware-heading">
              <h2 id="firmware-heading" className={styles.h2}>
                {c.firmware.title}
              </h2>
              <p className={styles.intro}>{c.firmware.intro}</p>
              <dl className={styles.facts}>
                {c.firmware.facts.map(([key, value]) => (
                  <div key={key} className={styles.factRow}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className={styles.note}>{c.firmware.note}</p>
            </section>

            <section id="downloads" className={styles.section} aria-labelledby="downloads-heading">
              <h2 id="downloads-heading" className={styles.h2}>
                {c.downloads.title}
              </h2>
              <div className={styles.downloadGrid}>
                {c.downloads.items.map((item) => {
                  const body = (
                    <>
                      <h3 className={styles.downloadTitle}>{item.title}</h3>
                      <p className={styles.downloadBody}>{item.body}</p>
                      <span className={styles.downloadCta}>
                        {item.cta} <span aria-hidden="true">→</span>
                      </span>
                    </>
                  )
                  return item.external ? (
                    <a
                      key={item.id}
                      className={styles.downloadCard}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {body}
                    </a>
                  ) : (
                    <Link key={item.id} className={styles.downloadCard} to={lp(item.href)}>
                      {body}
                    </Link>
                  )
                })}
              </div>
            </section>

            <section id="get-started" className={styles.section} aria-labelledby="get-started-heading">
              <h2 id="get-started-heading" className={styles.h2}>
                {c.getStarted.title}
              </h2>
              <ol className={styles.steps}>
                {c.getStarted.steps.map((step, index) => (
                  <li key={step.title} className={styles.step}>
                    <span className={styles.stepNum} aria-hidden="true">
                      {index + 1}
                    </span>
                    <div className={styles.stepBody}>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p>{step.body}</p>
                      {step.code ? (
                        <pre className={styles.code}>
                          <code>{step.code}</code>
                        </pre>
                      ) : null}
                      {step.linkLabel && step.linkHref ? (
                        <a className={styles.stepLink} href={step.linkHref} target="_blank" rel="noopener noreferrer">
                          {step.linkLabel} <span aria-hidden="true">→</span>
                        </a>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="faq" className={styles.section} aria-labelledby="faq-heading">
              <h2 id="faq-heading" className={styles.h2}>
                {c.faq.title}
              </h2>
              <div className={styles.faqList}>
                {c.faq.items.map((item) => (
                  <details key={item.q} className={styles.faqItem}>
                    <summary className={styles.faqQuestion}>{item.q}</summary>
                    <p className={styles.faqAnswer}>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className={styles.finalPanel} aria-labelledby="tech-final-heading">
              <h2 id="tech-final-heading" className={styles.finalTitle}>
                {c.final.title}
              </h2>
              <p className={styles.finalBody}>{c.final.body}</p>
              <div className={styles.finalActions}>
                <Link className={styles.btnPrimary} to={lp(c.final.primaryHref)}>
                  {c.final.primaryCta} <span aria-hidden="true">→</span>
                </Link>
                <Link className={styles.btnGhost} to={lp(c.final.secondaryHref)}>
                  {c.final.secondaryCta}
                </Link>
              </div>
            </section>
          </main>
        </div>
      </div>
    </Layout>
  )
}
