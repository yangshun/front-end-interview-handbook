import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { PostLabel, usePostCover } from '@site/src/components/blog';

function PostPreview({ post, featured, heading: Heading }) {
  const {
    title,
    permalink,
    authors,
    description,
    date,
    formattedDate,
    readingTime,
  } = post;
  const cover = usePostCover(post);
  const avatar = useBaseUrl(authors[0]?.imageURL);
  return (
    <article
      className={clsx('blog-preview', cover.className, featured && 'blog-lead')}
      itemProp="blogPost"
      itemScope
      itemType="https://schema.org/BlogPosting">
      <div className="blog-illustration">
        <img src={cover.src} alt="" loading={featured ? 'eager' : 'lazy'} />
      </div>
      <div>
        <PostLabel topic={cover.topic} readingTime={readingTime} />
        <Heading className="blog-title" itemProp="headline">
          <Link to={permalink} itemProp="url">
            {title}
          </Link>
        </Heading>
        {featured && <p itemProp="description">{description}</p>}
        <div className="blog-credit">
          {authors.length > 0 && (
            <span itemProp="author">
              {avatar && authors.length === 1 && (
                <img src={avatar} width="26" height="26" alt="" />
              )}
              {authors.map(({ name }) => name).join(', ')}
            </span>
          )}
          <time itemProp="datePublished" dateTime={date}>
            {formattedDate}
          </time>
        </div>
      </div>
    </article>
  );
}

export default function BlogPostItems({ items, featureFirst, heading = 'h2' }) {
  return (
    <div className="blog-stories">
      {items.map(({ content: { metadata } }, index) => (
        <PostPreview
          key={metadata.permalink}
          post={metadata}
          heading={heading}
          featured={featureFirst && index === 0}
        />
      ))}
    </div>
  );
}
