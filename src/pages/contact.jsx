import Head from '@docusaurus/Head'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import React from 'react'

import LeadForm from '../components/LeadForm/LeadForm'
import { LEAD_FORM_COPY } from '../data/leadFormCopy'
import styles from './contact.module.css'

const ICONS = {
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.3-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.2-3.1-.12-.3-.52-1.48.1-3.08 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.6.23 2.78.11 3.08.75.8 1.2 1.84 1.2 3.1 0 4.43-2.7 5.4-5.28 5.69.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
  discord: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.317 4.369A19.791 19.791 0 0 0 16.885 3.2a.074.074 0 0 0-.079.037c-.34.607-.719 1.395-.984 2.01a18.524 18.524 0 0 0-5.59 0 12.51 12.51 0 0 0-.995-2.01.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.369a.069.069 0 0 0-.032.027C.533 9.09-.32 13.579.099 18.021a.082.082 0 0 0 .031.056c2.128 1.565 4.195 2.51 6.229 3.13a.077.077 0 0 0 .084-.027c.48-.66.91-1.356 1.273-2.084a.076.076 0 0 0-.041-.104c-.676-.256-1.32-.568-1.938-.936a.077.077 0 0 1-.008-.127c.13-.098.26-.2.384-.304a.074.074 0 0 1 .077-.01c4.06 1.855 8.447 1.855 12.47 0a.075.075 0 0 1 .078.009c.124.104.254.206.385.304a.077.077 0 0 1-.007.127 12.298 12.298 0 0 1-1.939.936.076.076 0 0 0-.04.105c.36.728.792 1.424 1.272 2.084a.076.076 0 0 0 .084.028c2.04-.62 4.106-1.565 6.23-3.13a.077.077 0 0 0 .03-.055c.5-5.177-.838-9.637-3.548-13.625a.061.061 0 0 0-.03-.028ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.094 2.157 2.418 0 1.334-.955 2.419-2.157 2.419Zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.094 2.157 2.418 0 1.334-.947 2.419-2.157 2.419Z" />
    </svg>
  ),
  forum: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.72-.34-3.88-.94L3 21l1.44-5.62A8.5 8.5 0 1 1 21 12Z" />
      <path d="M8.5 12h.01M12.5 12h.01M16.5 12h.01" />
    </svg>
  ),
  tuya: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15.3 15.3 0 0 1 0 18M12 3a15.3 15.3 0 0 0 0 18" />
    </svg>
  ),
}

const COPY = {
  en: {
    meta: {
      title: 'Contact Us — Talk to the TuyaOpen Team',
      description:
        'Contact the TuyaOpen team about partnerships, engineering, events or feedback — or reach us on GitHub, Discord and the forum.',
    },
    kicker: 'Contact us',
    title: 'Talk to the TuyaOpen team',
    subtitle:
      'Tell us about your project, your questions or your ideas. Fill in the form and we will get back to you by email.',
    channelsTitle: 'Other ways to reach us',
    channels: [
      {
        icon: 'github',
        title: 'GitHub Discussions',
        body: 'Ask technical questions and share what you are building with the community.',
        label: 'Open Discussions',
        href: 'https://github.com/tuya/TuyaOpen/discussions',
      },
      {
        icon: 'discord',
        title: 'Discord',
        body: 'Chat in real time with other developers and the TuyaOpen team.',
        label: 'Join Discord',
        href: 'https://discord.com/invite/yPPShSTttG',
      },
      {
        icon: 'forum',
        title: 'Developer Forum',
        body: 'Long-form questions and answers, indexed for the whole community.',
        label: 'Visit the forum',
        href: 'https://forum-tuyaopen.discourse.group/',
      },
      {
        icon: 'tuya',
        title: 'Tuya Inc.',
        body: 'Business and partnership inquiries handled by Tuya, the company behind TuyaOpen.',
        label: 'tuya.com/contact',
        href: 'https://www.tuya.com/contact',
      },
    ],
  },
  zh: {
    meta: {
      title: '联系我们 — 与 TuyaOpen 团队对话',
      description: '商务合作、技术研发、活动或社区反馈，欢迎联系 TuyaOpen 团队，也可以通过 GitHub、Discord 和论坛找到我们。',
    },
    kicker: '联系我们',
    title: '和 TuyaOpen 团队聊聊',
    subtitle: '介绍你的项目、问题或想法，填表留言，我们会通过邮箱与你联系。',
    channelsTitle: '其他联系方式',
    channels: [
      {
        icon: 'github',
        title: 'GitHub Discussions',
        body: '提出技术问题，与社区分享你的作品。',
        label: '前往 Discussions',
        href: 'https://github.com/tuya/TuyaOpen/discussions',
      },
      {
        icon: 'discord',
        title: 'Discord',
        body: '与其他开发者和 TuyaOpen 团队实时交流。',
        label: '加入 Discord',
        href: 'https://discord.com/invite/yPPShSTttG',
      },
      {
        icon: 'forum',
        title: '开发者论坛',
        body: '沉淀式的问答讨论，对整个社区开放。',
        label: '访问论坛',
        href: 'https://forum-tuyaopen.discourse.group/',
      },
      {
        icon: 'tuya',
        title: '涂鸦智能',
        body: '商务合作与生态洽谈，由 TuyaOpen 背后的涂鸦智能受理。',
        label: 'tuya.com/contact',
        href: 'https://www.tuya.com/contact',
      },
    ],
  },
  ko: {
    meta: {
      title: '문의하기 — TuyaOpen 팀과 대화하세요',
      description: '협력, 엔지니어링, 이벤트, 커뮤니티 피드백은 TuyaOpen 팀에 문의하세요. GitHub, Discord, 포럼에서도 만날 수 있습니다.',
    },
    kicker: '문의하기',
    title: 'TuyaOpen 팀과 이야기해 보세요',
    subtitle: '프로젝트, 질문, 아이디어를 들려주세요. 양식을 작성해 주시면 이메일로 연락드리겠습니다.',
    channelsTitle: '다른 연락 방법',
    channels: [
      {
        icon: 'github',
        title: 'GitHub Discussions',
        body: '기술적인 질문을 하고 커뮤니티와 작업을 공유하세요.',
        label: 'Discussions 열기',
        href: 'https://github.com/tuya/TuyaOpen/discussions',
      },
      {
        icon: 'discord',
        title: 'Discord',
        body: '다른 개발자와 TuyaOpen 팀이 실시간으로 대화합니다.',
        label: 'Discord 참여',
        href: 'https://discord.com/invite/yPPShSTttG',
      },
      {
        icon: 'forum',
        title: '개발자 포럼',
        body: '커뮤니티 전체가 함께 보는 질문과 답변 공간입니다.',
        label: '포럼 방문',
        href: 'https://forum-tuyaopen.discourse.group/',
      },
      {
        icon: 'tuya',
        title: 'Tuya Inc.',
        body: '비즈니스 및 협력 문의는 TuyaOpen을 만드는 Tuya가 담당합니다.',
        label: 'tuya.com/contact',
        href: 'https://www.tuya.com/contact',
      },
    ],
  },
}

export default function ContactPage() {
  const { i18n } = useDocusaurusContext()
  const locale = i18n.currentLocale === 'zh' || i18n.currentLocale === 'ko' ? i18n.currentLocale : 'en'
  const c = COPY[locale]

  return (
    <Layout title={c.meta.title} description={c.meta.description}>
      <Head>
        <meta name="keywords" content="contact tuyaopen, tuyaopen team, tuyaopen partnership, tuyaopen support" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </Head>
      <div className={styles.page}>
        <div className={styles.aurora} aria-hidden />
        <div className={styles.container}>
          <header className={styles.hero}>
            <span className={styles.kicker}>{c.kicker}</span>
            <h1 className={styles.title}>{c.title}</h1>
            <p className={styles.subtitle}>{c.subtitle}</p>
          </header>
          <div className={styles.layout}>
            <div className={styles.formColumn}>
              <LeadForm copy={LEAD_FORM_COPY[locale]} idPrefix="contact-lead" />
            </div>
            <aside className={styles.channelsColumn}>
              <h2 className={styles.channelsTitle}>{c.channelsTitle}</h2>
              <div className={styles.channels}>
                {c.channels.map((channel) => (
                  <div key={channel.title} className={styles.channelCard}>
                    <span className={styles.channelIcon}>{ICONS[channel.icon]}</span>
                    <h3 className={styles.channelName}>{channel.title}</h3>
                    <p className={styles.channelBody}>{channel.body}</p>
                    <Link className={styles.channelLink} to={channel.href}>
                      {channel.label}
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  )
}
