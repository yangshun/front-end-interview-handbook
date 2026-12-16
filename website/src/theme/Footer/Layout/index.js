import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  RiArrowRightUpLine,
  RiDiscordFill,
  RiGithubFill,
  RiTwitterXFill,
} from 'react-icons/ri';
import { discordUrl, repositoryUrl, xUrl } from '@site/src/data/links';
import styles from './styles.module.css';

const socialLinks = [
  { name: 'GitHub repository', url: repositoryUrl, Icon: RiGithubFill },
  { name: 'Discord community', url: discordUrl, Icon: RiDiscordFill },
  { name: 'GreatFrontEnd on X', url: xUrl, Icon: RiTwitterXFill },
];
const sponsorUrl = 'https://opencollective.com/tech-interview-handbook';

function FooterBrand() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <div className={styles.brand}>
      <Link className={styles.wordmark} to="/">
        <img src={useBaseUrl('img/logo.svg')} alt="" width={60} height={48} />
        <span>{siteConfig.customFields.handbookName}</span>
      </Link>
      <p>
        Free, open-source interview prep for front end engineers since 2018.
      </p>
      <div className={styles.socials}>
        {socialLinks.map(({ name, url, Icon }) => (
          <Link key={url} href={url} aria-label={name} title={name}>
            <Icon aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

function Sponsors() {
  return (
    <div className={styles.sponsors}>
      {[0, 1].map((index) => (
        <Link
          key={index}
          href={`${sponsorUrl}/sponsor/${index}/website`}
          rel="noopener sponsored">
          <img
            src={`${sponsorUrl}/sponsor/${index}/avatar.svg`}
            alt={`Visit sponsor ${index + 1}`}
            width={152}
            height={38}
            loading="lazy"
          />
        </Link>
      ))}
      <Link className="book-link" href={sponsorUrl}>
        Become a sponsor <RiArrowRightUpLine aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function FooterLayout({ links, copyright }) {
  return (
    <footer id="footer" className={`footer ${styles.footer}`}>
      <div className={styles.container}>
        <div className={styles.main}>
          <FooterBrand />
          <nav aria-label="Footer">{links}</nav>
        </div>
        <div className={styles.bottom}>
          {copyright}
          <Sponsors />
        </div>
      </div>
    </footer>
  );
}
