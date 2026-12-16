import React from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { RiArrowRightUpLine } from 'react-icons/ri';

import styles from './styles.module.css';

function FAANGTechLeads({ position }) {
  return (
    <Link
      className={`${styles.card} ${styles.resume}`}
      href={`https://www.faangtechleads.com?utm_source=techinterviewhandbook&utm_medium=referral&utm_content=${position}&aff=1e80c401fe7e2`}
      rel="noopener"
      onClick={() => {
        window.gtag?.('event', `faangtechleads.${position}.click`);
      }}>
      <img
        src={useBaseUrl('img/resume-templates.svg')}
        width={188}
        height={94}
        alt=""
      />
      <span className={styles.title}>Build your resume</span>
      <span className={styles.copy}>
        Start with real examples from FAANG Tech Leads.
      </span>
      <span className={styles.action}>
        View templates <RiArrowRightUpLine aria-hidden="true" />
      </span>
    </Link>
  );
}

function GreatFrontEnd({ position }) {
  return (
    <Link
      className={styles.card}
      href={`https://www.greatfrontend.com?utm_source=frontendinterviewhandbook&utm_medium=referral&utm_content=${position}&gnrs=frontendinterviewhandbook`}
      rel="noopener"
      onClick={() => {
        window.gtag?.('event', `greatfrontend.${position}.click`);
      }}>
      <img
        src={useBaseUrl('img/practice.svg')}
        width={188}
        height={88}
        alt=""
      />
      <span className={styles.title}>Practice on GreatFrontEnd</span>
      <span className={styles.copy}>
        Compare your code with expert solutions.
      </span>
      <span className={styles.action}>
        Start coding <RiArrowRightUpLine aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function SidebarAd({ position }) {
  const { pathname } = useLocation();
  return pathname.includes('resume') ? (
    <FAANGTechLeads position={position} />
  ) : (
    <GreatFrontEnd position={position} />
  );
}
