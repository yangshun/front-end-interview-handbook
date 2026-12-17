import React from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiDoubleQuotesL,
} from 'react-icons/ri';

import authors from '@site/blog/authors.json';
import GitHubButton, {
  useGitHubStars,
} from '@site/src/components/github-stars';
import { PracticeVideo } from '@site/src/components/practice-demo';
import { discordUrl, repositoryUrl, xUrl } from '@site/src/data/links';
import successStories from '@site/src/data/successStories';

const firstCommitUrl = `${repositoryUrl}/commit/08425beacb0e92de37d59aee247c070b95864007`;
const published = '2018-01-13';
const author = {
  '@type': 'Person',
  name: authors.yangshun.name,
  url: authors.yangshun.url,
  sameAs: ['https://github.com/yangshun', 'https://www.yangshuntay.com/'],
};
const publisher = {
  '@type': 'Organization',
  '@id': 'https://www.greatfrontend.com/#organization',
  name: 'GreatFrontEnd',
  url: 'https://www.greatfrontend.com/',
  sameAs: [
    'https://github.com/greatfrontend',
    'https://www.linkedin.com/company/greatfrontend',
    xUrl,
  ],
};

export default function Home() {
  const { siteConfig = {} } = useDocusaurusContext();
  const { handbookName, companyGuideCount } = siteConfig.customFields;
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `The Official ${handbookName}`,
    alternateName: handbookName,
    url: `${siteConfig.url}/`,
    publisher,
    mainEntity: {
      '@type': 'Book',
      name: handbookName,
      author,
      publisher: { '@id': publisher['@id'] },
      datePublished: published,
      isAccessibleForFree: true,
      sameAs: repositoryUrl,
    },
  };

  return (
    <Layout description={siteConfig.tagline}>
      <Head>
        <meta property="og:site_name" content={website.name} />
        <script type="application/ld+json">
          {JSON.stringify(website).replace(/</g, '\\u003c')}
        </script>
      </Head>
      <main className={styles.home}>
        <HeroSection />
        <HandbookStats companyGuideCount={companyGuideCount} />
        <TopicsSection />
        <AuthorSection />
        <CompaniesSection count={companyGuideCount} />
        <GreatFrontEndSection />
        <SuccessStoriesSection />
        <GetInvolvedSection />
      </main>
    </Layout>
  );
}

function HeroSection() {
  const { siteConfig = {} } = useDocusaurusContext();

  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className={styles.heroLayout}>
        <div>
          <h1 className="hero__title">{siteConfig.title}</h1>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <p className={styles.byline}>
            Created by <Link href={author.url}>{author.name}</Link> in{' '}
            <Link href={firstCommitUrl}>
              <time dateTime={published}>{published.slice(0, 4)}</time>
            </Link>{' '}
            and maintained by <Link href={publisher.url}>{publisher.name}</Link>
            .
          </p>
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              to="/introduction">
              Start reading <RiArrowRightLine aria-hidden="true" />
            </Link>
            <GitHubButton large />
          </div>
          <p className={styles.heroNote}>
            The original <Link href={repositoryUrl}>open-source handbook</Link>.{' '}
            <strong>100% free.</strong>
          </p>
        </div>
        <img
          alt={siteConfig.title}
          className={styles.heroBannerLogo}
          src={useBaseUrl('img/logo.svg')}
        />
      </div>
    </header>
  );
}

function HandbookStats({ companyGuideCount }) {
  const stars = useGitHubStars();

  return (
    <dl className={clsx(styles.container, styles.stats)}>
      <div className={styles.stars}>
        <dt>GitHub stars</dt>
        <dd>
          <Link href={repositoryUrl}>{stars}</Link>
        </dd>
      </div>
      <div className={styles.guides}>
        <dt>Company guides</dt>
        <dd>{companyGuideCount}</dd>
      </div>
      <div className={styles.published}>
        <dt>First published</dt>
        <dd>{published.slice(0, 4)}</dd>
      </div>
      <div className={styles.free}>
        <dt>Free to read</dt>
        <dd>100%</dd>
      </div>
    </dl>
  );
}

const topics = [
  {
    title: 'JavaScript coding',
    to: '/coding/javascript-utility-function',
    art: 'javascript',
    description: 'Implement debounce, throttle, and Promise.all from scratch.',
  },
  {
    title: 'UI coding',
    to: '/coding/build-front-end-user-interfaces',
    art: 'ui',
    description: 'Build tabs, image carousels, and star rating widgets.',
  },
  {
    title: 'System design',
    to: '/front-end-system-design',
    art: 'design',
    description: 'Design a news feed using the RADIO framework.',
  },
  {
    title: 'Quiz questions',
    to: '/trivia',
    art: 'quiz',
    description: 'Test your knowledge of HTML, CSS, and JavaScript.',
  },
  {
    title: 'Algorithms',
    to: '/coding/algorithms',
    art: 'algorithms',
    description: 'Traverse DOM trees and practice binary search.',
  },
  {
    title: 'Behavioral interviews',
    to: '/behavioral',
    art: 'behavioral',
    description: 'Explain how you resolved a conflict with a teammate.',
  },
];

function TopicsSection() {
  const artPath = useBaseUrl('img/topics/');

  return (
    <section
      className={clsx(styles.container, styles.topics)}
      aria-labelledby="topics">
      <h2 id="topics">
        What’s <span className={styles.highlight}>inside</span>
      </h2>
      <div className={styles.topicGrid}>
        {topics.map(({ title, to, art, description }) => (
          <Link key={to} to={to} className={clsx(styles.topic, styles[art])}>
            <h3>{title}</h3>
            <p>{description}</p>
            <RiArrowRightLine
              className={styles.topicArrow}
              aria-hidden="true"
            />
            <img src={`${artPath}${art}.svg`} width={160} height={150} alt="" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function AuthorSection() {
  return (
    <section id="about" className={styles.author} aria-labelledby="author">
      <div className={styles.container}>
        <div className={styles.portrait}>
          <img
            alt={author.name}
            src={useBaseUrl('img/authors/yangshun.webp')}
            width={160}
            height={160}
            loading="lazy"
          />
        </div>
        <div>
          <h2 id="author">
            Meet the <span className={styles.highlight}>author</span>
          </h2>
          <p>
            Hi, I’m <Link href={author.url}>{author.name}</Link>, a former staff
            engineer at Meta.
          </p>
          <p>
            I couldn’t find detailed answers to{' '}
            <Link href="https://github.com/h5bp/Front-end-Developer-Interview-Questions">
              H5BP’s front end interview questions
            </Link>
            , so I wrote my own and published the{' '}
            <Link href={firstCommitUrl}>first&nbsp;edition</Link> in January
            2018. We’ve since added the company guides below using questions
            candidates shared with us.
          </p>
        </div>
      </div>
    </section>
  );
}

const companies = [
  { name: 'Google', example: 'Traverse the DOM' },
  { name: 'Meta', example: 'Design a news feed' },
  { name: 'Amazon', example: 'Build an address book' },
  { name: 'Apple', example: 'Create a masonry layout' },
  { name: 'Microsoft', example: 'Build tic-tac-toe' },
  { name: 'Netflix', example: 'Discuss a past project' },
  { name: 'Airbnb', example: 'Build an image carousel' },
  { name: 'Uber', example: 'Implement a rate limiter' },
  { name: 'OpenAI', example: 'Stream chat responses' },
  { name: 'Stripe', example: 'Validate a form' },
  { name: 'LinkedIn', example: 'Build infinite scroll' },
  {
    name: 'TikTok',
    example: 'Implement Promise.all',
    slug: 'bytedance-tiktok',
  },
];

function CompaniesSection({ count }) {
  const logoPath = useBaseUrl('img/companies/');

  return (
    <section
      className={clsx(styles.container, styles.companies)}
      aria-labelledby="companies">
      <h2 id="companies">
        Company interview <span className={styles.highlight}>guides</span>
      </h2>
      <div className={styles.companyGrid}>
        {companies.map(({ name, example, slug }) => {
          const logo = name.toLowerCase();
          return (
            <Link
              key={name}
              className={styles.company}
              to={`/companies/${slug ?? logo}-front-end-interview-questions`}>
              <img
                alt=""
                src={`${logoPath}${logo}.svg`}
                width={44}
                height={44}
                loading="lazy"
              />
              <div>
                <strong>{name}</strong>
                <span>{example}</span>
              </div>
              <RiArrowRightLine aria-hidden="true" />
            </Link>
          );
        })}
      </div>
      <Link
        to="/company-interview-questions"
        className={clsx(styles.browse, 'book-link')}>
        Browse all {count} companies <RiArrowRightLine aria-hidden="true" />
      </Link>
    </section>
  );
}

function GreatFrontEndSection() {
  return (
    <section
      id="practice"
      className={clsx(styles.container, styles.practice)}
      aria-labelledby="practice-heading">
      <div>
        <h2 id="practice-heading">
          Ready to put your knowledge into practice?
        </h2>
        <p>
          Write code in your browser, run automated tests, and compare your
          approach with solutions from experienced interviewers.
        </p>
        <Link
          className="button button--primary"
          href="https://www.greatfrontend.com/interviews/get-started?gnrs=frontendinterviewhandbook"
          rel="noopener"
          onClick={() =>
            window.gtag?.('event', 'greatfrontend.homepage.system_design.click')
          }>
          Practice on GreatFrontEnd <RiArrowRightUpLine aria-hidden="true" />
        </Link>
      </div>
      <PracticeVideo
        label="Solving Debounce in JavaScript on GreatFrontEnd, running both tests, and comparing code with the official solution"
        poster="img/greatfrontend-practice.webp"
        src="greatfrontend-practice.mp4"
      />
    </section>
  );
}

function SuccessStoriesSection() {
  return (
    <section
      className={clsx(styles.container, styles.stories)}
      aria-labelledby="stories">
      <h2 id="stories">
        What <span className={styles.highlight}>readers</span> say
      </h2>
      <div className={styles.quotes}>
        {successStories.map(({ name, quote, title, thumbnail, url }) => (
          <figure key={name} className={styles.story}>
            <RiDoubleQuotesL aria-hidden="true" />
            <blockquote>{quote}</blockquote>
            <figcaption>
              <img
                alt=""
                src={thumbnail}
                width={44}
                height={44}
                loading="lazy"
              />
              <div>
                <strong>{url ? <Link href={url}>{name}</Link> : name}</strong>
                <span>{title}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function GetInvolvedSection() {
  return (
    <section className={styles.involved} aria-labelledby="get-involved">
      <div className={styles.container}>
        <h2 id="get-involved">Get involved</h2>
        <p>
          <Link href={publisher.url}>{publisher.name}</Link> and{' '}
          <Link href={`${repositoryUrl}/graphs/contributors`}>
            open-source contributors
          </Link>{' '}
          keep the handbook up to date. Join us on{' '}
          <Link href={discordUrl}>Discord</Link> or{' '}
          <Link href={`${repositoryUrl}/blob/main/CONTRIBUTING.md`}>
            improve an answer on GitHub
          </Link>
          .
        </p>
        <Link className="button button--primary button--lg" to="/introduction">
          Start reading <RiArrowRightLine aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
