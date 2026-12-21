import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  useDocsSidebar,
  isActiveSidebarItem,
} from '@docusaurus/plugin-content-docs/client';
import { RiBuildingLine, RiTimeLine } from 'react-icons/ri';
import Heading from '@theme/Heading';
import GitHubButton from '@site/src/components/github-stars';

export function useChapter(permalink) {
  const { items } = useDocsSidebar();
  const index = items.findIndex((item) => isActiveSidebarItem(item, permalink));
  return { chapter: items[index], number: String(index + 1).padStart(2, '0') };
}

export function ChapterHeading({
  title,
  permalink,
  illustration,
  minutes,
  guideCount,
  logo,
}) {
  const { chapter, number } = useChapter(permalink);
  const art = useBaseUrl(illustration);
  const brand = useBaseUrl(logo);
  return (
    <header className="chapter-heading">
      <div>
        <div className="chapter-label">
          {chapter && <span>Chapter {number}</span>}
          {chapter?.items &&
            chapter.href !== permalink &&
            (chapter.href ? (
              <Link to={chapter.href}>{chapter.label}</Link>
            ) : (
              chapter.label
            ))}
        </div>
        <Heading as="h1">{title}</Heading>
        <div className="chapter-meta">
          {minutes && (
            <span className="book-duration">
              <RiTimeLine aria-hidden="true" /> {minutes} min read
            </span>
          )}
          {guideCount != null && (
            <span className="book-duration">
              <RiBuildingLine aria-hidden="true" /> {guideCount} guides
            </span>
          )}
          <GitHubButton />
        </div>
      </div>
      {art && (
        <div className="chapter-art">
          <img src={art} width={160} height={150} alt="" />
          {brand && (
            <img
              className="chapter-brand"
              src={brand}
              width={36}
              height={36}
              alt=""
            />
          )}
        </div>
      )}
    </header>
  );
}
