import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { useDateTimeFormat } from '@docusaurus/theme-common/internal';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import MDXComponents from '@theme/MDXComponents';
import authors from '@site/blog/authors.json';
import { repositoryUrl } from '@site/src/data/links';
import { getGuide } from '@site/src/data/workbook';
import { PracticeDemo } from '@site/src/components/practice-demo';
import { ChapterHeading } from '@site/src/components/workbook/chapter';
import {
  Challenge,
  ReadButton,
  Review,
} from '@site/src/components/workbook/review';
import {
  PaidLabel,
  PracticeRow,
  WorkbookQuestion,
  WorkbookCheck,
  QuizTools,
} from '@site/src/components/workbook/questions';
import styles from './styles.module.css';

const components = {
  ...MDXComponents,
  PaidLabel,
  PracticeDemo,
  PracticeRow,
  QuizTools,
  Challenge,
  WorkbookCheck,
  WorkbookQuestion,
};

function ChapterDetails() {
  const { metadata } = useDoc();
  const { lastUpdatedAt, lastUpdatedBy } = metadata;
  const updatedAt = lastUpdatedAt && new Date(lastUpdatedAt);
  const dateFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <div className={styles.details}>
      <span className={styles.byline}>
        <Link className="book-link" href={authors.yangshun.url}>
          <img
            src={useBaseUrl('img/authors/yangshun.webp')}
            width={26}
            height={26}
            alt=""
          />
          {authors.yangshun.name}
        </Link>{' '}
        and{' '}
        <Link
          className="book-link"
          href={`${repositoryUrl}/graphs/contributors`}>
          contributors
        </Link>
      </span>
      {updatedAt && (
        <time
          dateTime={updatedAt.toISOString()}
          title={lastUpdatedBy && `Last updated by ${lastUpdatedBy}`}>
          Updated {dateFormat.format(updatedAt)}
        </time>
      )}
      <ReadButton />
    </div>
  );
}

export default function DocItemContent({ children, mobileToc }) {
  const { metadata, frontMatter, contentTitle } = useDoc();
  const { i18n } = useDocusaurusContext();
  const guide = getGuide(metadata.id);
  const art = frontMatter.sidebar_custom_props;
  const title = (i18n.currentLocale === 'en' && guide?.title) || metadata.title;
  return (
    <>
      {!frontMatter.hide_title && contentTitle === undefined && (
        <ChapterHeading
          title={title}
          permalink={metadata.permalink}
          illustration={art?.illustration}
          logo={art?.logo}
          minutes={frontMatter.readingMinutes}
        />
      )}
      <ChapterDetails />
      {mobileToc}
      <div className="theme-doc-markdown book-prose markdown">
        <MDXProvider components={components}>{children}</MDXProvider>
      </div>
      <Review guide={guide} />
    </>
  );
}
