import React from 'react';
import { translate } from '@docusaurus/Translate';
import { HtmlClassNameProvider, PageMetadata } from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogPostItems from '@theme/BlogPostItems';

export default function BlogArchivePage({ archive }) {
  const title = translate({
    id: 'theme.blog.archive.title',
    message: 'Archive',
  });
  const description = translate({
    id: 'theme.blog.archive.description',
    message: 'Browse all Front End Interview Handbook blog posts by year.',
  });
  const years = new Map();
  for (const post of archive.blogPosts) {
    const year = post.metadata.date.slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year).push({ content: post });
  }

  return (
    <HtmlClassNameProvider className="blog-wrapper blog-archive">
      <PageMetadata title={title} description={description} />
      <BlogLayout>
        <h1>{title}</h1>
        {Array.from(years, ([year, items]) => (
          <section key={year} className="blog-year">
            <h2 id={year}>{year}</h2>
            <BlogPostItems items={items} heading="h3" />
          </section>
        ))}
      </BlogLayout>
    </HtmlClassNameProvider>
  );
}
