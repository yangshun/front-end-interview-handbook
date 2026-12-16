import React from 'react';
import SidebarItems from '@theme-original/DocSidebarItems';
import { useProgress } from '@site/src/components/workbook/progress';

function Contents({ items }) {
  const completed = useProgress();
  const pages = items.flatMap((item) => item.items ?? [item]);
  const count = pages.filter((page) => completed.has(page.href)).length;
  return (
    <li className="book-contents">
      <strong>Contents</strong>
      <span>
        {count} / {pages.length} read
      </span>
      <progress aria-label="Pages read" value={count} max={pages.length} />
    </li>
  );
}

export default function DocSidebarItems(props) {
  return (
    <>
      {props.level === 1 && <Contents items={props.items} />}
      <SidebarItems {...props} />
    </>
  );
}
