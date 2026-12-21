import React from 'react';
import Link from '@docusaurus/Link';
import { PageMetadata, ThemeClassNames } from '@docusaurus/theme-common';
import { useCurrentSidebarCategory } from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import DocPaginator from '@theme/DocPaginator';
import { ChapterLayout } from '@theme/DocItem/Layout';
import { PageSidebar } from '@theme/TOC';
import { RiArrowRightLine, RiCheckboxCircleFill } from 'react-icons/ri';
import { ChapterHeading } from '@site/src/components/workbook/chapter';
import { useProgress } from '@site/src/components/workbook/progress';

function Company({ item, read }) {
  const logo = useBaseUrl(item.customProps?.logo);
  return (
    <Link to={item.href} className="book-company">
      {logo && <img src={logo} width={30} height={30} alt="" />}
      {item.label}
      {read ? (
        <RiCheckboxCircleFill aria-label="Read" className="book-read" />
      ) : (
        <RiArrowRightLine aria-hidden="true" />
      )}
    </Link>
  );
}

export default function CompanyDirectory({ categoryGeneratedIndex: page }) {
  const category = useCurrentSidebarCategory();
  const completed = useProgress();
  const total = category.items.length;
  const read = category.items.filter((item) => completed.has(item.href)).length;
  return (
    <>
      <PageMetadata
        title={page.title}
        description={page.description}
        image={page.image}
      />
      <ChapterLayout
        permalink={page.permalink}
        paginator={<DocPaginator {...page.navigation} />}
        sidebar={
          <PageSidebar className={ThemeClassNames.docs.docTocDesktop}>
            <div className="book-reading book-guide-progress">
              <h3>Guides read</h3>
              <span>
                {read} / {total}
              </span>
              <progress
                aria-label="Company guides read"
                value={read}
                max={total}
              />
            </div>
          </PageSidebar>
        }>
        <ChapterHeading
          title={category.label}
          permalink={page.permalink}
          illustration={category.customProps.illustration}
          guideCount={total}
        />
        <div className="book-companies">
          {category.items.map((item) => (
            <Company
              key={item.href}
              item={item}
              read={completed.has(item.href)}
            />
          ))}
        </div>
      </ChapterLayout>
    </>
  );
}
