import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import DocSidebarItemLink from '@theme-original/DocSidebarItem/Link';
import { useProgress } from '@site/src/components/workbook/progress';

export default function SidebarLink(props) {
  const logo = useBaseUrl(props.item.customProps?.logo);
  const read = useProgress().has(props.item.href);
  return (
    <DocSidebarItemLink
      {...props}
      data-company-logo={logo ? '' : undefined}
      data-read={read || undefined}
      aria-label={read ? props.item.label : undefined}
      aria-description={read ? 'Read' : undefined}
      style={
        logo
          ? { ...props.style, '--company-logo': `url("${logo}")` }
          : props.style
      }
    />
  );
}
