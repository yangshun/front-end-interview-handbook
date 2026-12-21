import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ReadingProgress from '@site/src/components/workbook/reading-progress';
import { useChapter } from '@site/src/components/workbook/chapter';
import { useWindowSize } from '@docusaurus/theme-common';
import {
  useDoc,
  useSidebarBreadcrumbs,
} from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import EditThisPage from '@theme/EditThisPage';
import TagsListInline from '@theme/TagsListInline';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';

import styles from './styles.module.css';

function BreadcrumbMetadata() {
  const { siteConfig } = useDocusaurusContext();
  const breadcrumbs = useSidebarBreadcrumbs();
  if (!breadcrumbs) return null;

  const pages = [
    { label: siteConfig.customFields.handbookName, href: siteConfig.baseUrl },
    ...breadcrumbs.filter((item) => item.href && !item.linkUnlisted),
  ];
  if (pages.length < 2) return null;
  const trail = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: pages.map(({ label, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      item: new URL(href, siteConfig.url).href,
    })),
  };
  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify(trail).replace(/</g, '\\u003c')}
      </script>
    </Head>
  );
}

export function ChapterLayout({ permalink, sidebar, paginator, children }) {
  const mobile = useWindowSize() === 'mobile';
  const { chapter } = useChapter(permalink);
  return (
    <div className={`${styles.layout} ${chapter?.className ?? ''}`}>
      <BreadcrumbMetadata />
      {mobile && <ReadingProgress mobile />}
      <div className={styles.page}>
        <DocVersionBanner />
        <div className={styles.docItemContainer}>
          <article>
            <DocVersionBadge />
            {children}
          </article>
          {paginator}
        </div>
      </div>
      {!mobile && sidebar}
    </div>
  );
}

export default function DocItemLayout({ children }) {
  const {
    frontMatter,
    toc,
    metadata: { editUrl, tags, permalink },
  } = useDoc();
  const showToc = !frontMatter.hide_table_of_contents && toc.length > 0;
  return (
    <ChapterLayout
      permalink={permalink}
      sidebar={showToc && <DocItemTOCDesktop />}
      paginator={<DocItemPaginator />}>
      <DocItemContent mobileToc={showToc && <DocItemTOCMobile />}>
        {children}
      </DocItemContent>
      <footer className="theme-doc-footer">
        {tags.length > 0 && <TagsListInline tags={tags} />}
        {editUrl && (
          <div className={styles.edit}>
            <EditThisPage editUrl={editUrl} />
          </div>
        )}
      </footer>
    </ChapterLayout>
  );
}
