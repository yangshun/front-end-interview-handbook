import React from 'react';
import { useDocsSidebar } from '@docusaurus/plugin-content-docs/client';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { RiArrowRightLine, RiArrowLeftLine } from 'react-icons/ri';
import Translate from '@docusaurus/Translate';

function PageLink({ page, next }) {
  const { items } = useDocsSidebar();
  const item = items
    .flatMap((group) => [group, ...(group.items || [])])
    .find((entry) => entry.href === page.permalink);
  const art = useBaseUrl(item?.customProps?.illustration);
  return (
    <Link className={next ? 'book-next' : 'book-prev'} to={page.permalink}>
      {art && <img width={62} height={58} alt="" loading="lazy" src={art} />}
      <span>
        <small>
          {next ? (
            <>
              <Translate id="theme.docs.paginator.next">Next</Translate>{' '}
              <RiArrowRightLine aria-hidden="true" />
            </>
          ) : (
            <>
              <RiArrowLeftLine aria-hidden="true" />{' '}
              <Translate id="theme.docs.paginator.previous">Previous</Translate>
            </>
          )}
        </small>
        {page.title}
      </span>
    </Link>
  );
}

export default function DocPaginator({ previous, next }) {
  return (
    <nav className="book-pager" aria-label="Handbook pages">
      {previous && <PageLink page={previous} />}
      {next && <PageLink page={next} next />}
    </nav>
  );
}
