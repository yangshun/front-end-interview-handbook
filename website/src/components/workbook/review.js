import React from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  RiCheckboxCircleFill,
  RiCheckLine,
  RiLightbulbLine,
  RiArrowDownSLine,
} from 'react-icons/ri';
import { getGuide } from '@site/src/data/workbook';
import { useProgress, toggle } from './progress';
import { WorkbookCheck } from './questions';

export function ReadButton() {
  const { metadata } = useDoc();
  const read = useProgress().has(metadata.permalink);
  return (
    <button
      type="button"
      className="book-toggle"
      aria-pressed={read}
      onClick={() => toggle(metadata.permalink)}>
      {read ? (
        <RiCheckboxCircleFill aria-hidden="true" />
      ) : (
        <RiCheckLine aria-hidden="true" />
      )}
      {read ? 'Read' : 'Mark as read'}
    </button>
  );
}

export function Challenge() {
  const guide = getGuide(useDoc().metadata.id);
  const art = useBaseUrl('img/topics/quiz.svg');
  if (!guide?.prompt) return null;
  return (
    <aside className="book-challenge">
      <strong>
        <img alt="" src={art} width={39} height={36} /> Try it yourself
      </strong>
      <p>{guide.prompt}</p>
      <details>
        <summary>
          <RiLightbulbLine aria-hidden="true" />
          Hint <RiArrowDownSLine aria-hidden="true" />
        </summary>
        <p>{guide.hint}</p>
      </details>
      <details>
        <summary>
          Sample answer <RiArrowDownSLine aria-hidden="true" />
        </summary>
        <p>{guide.answer}</p>
      </details>
    </aside>
  );
}

export function Review({ guide }) {
  const art = useBaseUrl('img/topics/resume.svg');
  if (!guide) return null;
  return (
    <section className="book-review" aria-label="Review checklist">
      <strong>
        <img alt="" src={art} width={40} height={38} /> Before you move on
      </strong>
      {guide.tasks.map((task) => (
        <label key={task}>
          <WorkbookCheck id={'review-' + task} label={task} />
          {task}
        </label>
      ))}
      <div>
        <ReadButton />
        <small>Progress is saved in this browser.</small>
      </div>
    </section>
  );
}
