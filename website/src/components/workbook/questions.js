import React, { useEffect, useRef } from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { useLocation } from '@docusaurus/router';
import { RiArrowDownSLine, RiLockLine } from 'react-icons/ri';
import { useProgress, toggle } from './progress';

export function PracticeRow({ children, level }) {
  return (
    <span className="book-practice">
      <span>{children}</span>
      <span className={`book-level ${level}`}>{level}</span>
    </span>
  );
}

export function PaidLabel() {
  return (
    <span className="book-paid">
      &nbsp;
      <RiLockLine aria-hidden="true" />
      Paid
    </span>
  );
}

export function WorkbookCheck({ id, label }) {
  const { metadata } = useDoc();
  const key = metadata.permalink + '#' + id;
  const checked = useProgress().has(key);
  return (
    <input
      type="checkbox"
      className="book-check"
      aria-label={label}
      checked={checked}
      onChange={() => toggle(key)}
    />
  );
}

export function WorkbookQuestion({ id, number, children }) {
  const [question, ...answer] = React.Children.toArray(children);
  return (
    <div className="book-question">
      <WorkbookCheck id={id} label={`Reviewed question ${number}`} />
      <details>
        <summary>
          {question}
          <RiArrowDownSLine aria-hidden="true" />
        </summary>
        <div className="book-answer">{answer}</div>
      </details>
    </div>
  );
}

export function QuizTools({ count }) {
  const { hash } = useLocation();
  const tools = useRef(null);
  const progress = useProgress();
  const { metadata, toc } = useDoc();
  const questions = toc
    .filter((heading) => heading.level === 3)
    .slice(0, Number(count));
  const reviewed = questions.filter(({ id }) =>
    progress.has(metadata.permalink + '#' + id),
  ).length;

  useEffect(() => {
    if (!hash) return;
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    const details = target?.closest('.book-question details');
    if (details) {
      details.open = true;
      target.scrollIntoView();
    }
  }, [hash]);

  if (!questions.length) return null;
  function setOpen(open) {
    tools.current
      .closest('article')
      .querySelectorAll('.book-question details')
      .forEach((item) => {
        item.open = open;
      });
  }

  return (
    <div className="quiz-tools" ref={tools}>
      <strong>
        {reviewed} of {questions.length} reviewed
      </strong>
      <button type="button" onClick={() => setOpen(true)}>
        Expand all
      </button>
      <button type="button" onClick={() => setOpen(false)}>
        Collapse all
      </button>
    </div>
  );
}
