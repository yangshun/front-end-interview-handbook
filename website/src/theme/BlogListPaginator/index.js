import React from 'react';
import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri';

export default function BlogListPaginator({ metadata }) {
  const { previousPage, nextPage, page, totalPages } = metadata;
  if (!previousPage && !nextPage) {
    return null;
  }

  return (
    <nav
      className="blog-pager"
      aria-label={translate({
        id: 'theme.blog.paginator.navAriaLabel',
        message: 'Blog list page navigation',
      })}>
      {previousPage && (
        <Link to={previousPage} rel="prev">
          <RiArrowLeftLine aria-hidden="true" />
          <Translate id="theme.blog.paginator.newerEntries">
            Newer posts
          </Translate>
        </Link>
      )}
      <span aria-current="page">
        <Translate id="blog.paginator.pageCount" values={{ page, totalPages }}>
          {'Page {page} of {totalPages}'}
        </Translate>
      </span>
      {nextPage && (
        <Link to={nextPage} rel="next">
          <Translate id="theme.blog.paginator.olderEntries">
            Older posts
          </Translate>
          <RiArrowRightLine aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
