import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  HtmlClassNameProvider,
  PageMetadata,
  translateTagsPageTitle,
} from '@docusaurus/theme-common';
import Translate from '@docusaurus/Translate';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import BlogPostItems from '@theme/BlogPostItems';
import SearchMetadata from '@theme/SearchMetadata';
import { RiArchiveLine, RiPriceTag3Line, RiRssLine } from 'react-icons/ri';

export default function BlogListPage({ items, metadata }) {
  return (
    <HtmlClassNameProvider className="blog-wrapper blog-list-page">
      <PageMetadata
        title={metadata.blogTitle}
        description={metadata.blogDescription}
        image="/social/blog.png"
      />
      <SearchMetadata tag="blog_posts_list" />
      <BlogLayout index>
        <header className="blog-masthead">
          <h1>
            Handbook{' '}
            <span>
              blog
              <svg aria-hidden="true" viewBox="0 0 28 28">
                <path
                  d="m3 14 2-10m5 15 9-12m-3 18 9-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <nav aria-label="Blog">
            <Link to="/blog/tags">
              <RiPriceTag3Line aria-hidden="true" /> {translateTagsPageTitle()}
            </Link>
            <Link to="/blog/archive">
              <RiArchiveLine aria-hidden="true" />{' '}
              <Translate id="theme.blog.archive.title">Archive</Translate>
            </Link>
            {/* oxlint-disable-next-line react/forbid-elements -- Let the browser load the XML feed directly. */}
            <a href={useBaseUrl('/blog/rss.xml')} aria-label="RSS feed">
              <RiRssLine aria-hidden="true" /> RSS
            </a>
          </nav>
        </header>
        <BlogPostItems items={items} featureFirst={metadata.page === 1} />
        <BlogListPaginator metadata={metadata} />
      </BlogLayout>
    </HtmlClassNameProvider>
  );
}
