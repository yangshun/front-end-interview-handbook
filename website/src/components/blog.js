import React from 'react';
import { useDateTimeFormat } from '@docusaurus/theme-common/internal';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { RiTimeLine } from 'react-icons/ri';

const covers = {
  'javascript-object-vs-map': {
    topic: 'JavaScript',
    chapter: 'intro',
    art: 'javascript-map',
  },
  'front-end-vs-back-end-system-design-interviews': {
    topic: 'System design',
    chapter: 'design',
    art: 'front-end-system-design',
  },
  'a-glimpse-into-front-end-interviews': {
    topic: 'Interviews',
    chapter: 'quiz',
    art: 'trivia',
  },
  'front-end-career-questions': {
    topic: 'Career',
    chapter: 'behavioral',
    art: 'behavioral',
  },
  'are-front-end-development-skills-enough-for-a-career': {
    topic: 'Career',
    chapter: 'resume',
    art: 'resume',
  },
};

export function usePostCover({ frontMatter }) {
  const { topic, chapter, art } = covers[frontMatter.slug] ?? {
    topic: 'Front end',
    chapter: 'intro',
    art: 'introduction',
  };
  return {
    topic,
    className: `chapter-${chapter}`,
    src: useBaseUrl(`img/chapters/${art}.svg`),
  };
}

export function PostDate({ date, itemProp }) {
  const dateFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <time itemProp={itemProp} dateTime={date}>
      {dateFormat.format(new Date(date))}
    </time>
  );
}

export function PostLabel({ topic, readingTime }) {
  return (
    <div className="blog-label">
      <span>{topic}</span>
      {readingTime != null && (
        <span className="book-duration">
          <RiTimeLine aria-hidden="true" />
          {Math.ceil(readingTime)} min read
        </span>
      )}
    </div>
  );
}
