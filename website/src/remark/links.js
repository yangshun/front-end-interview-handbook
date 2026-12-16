// MDX bypasses the Markdown link renderer for explicit JSX anchors.
// Route links through the same component and leave named anchors alone.
module.exports = function links() {
  return function visit(node) {
    if (
      (node.type === 'mdxJsxFlowElement' ||
        node.type === 'mdxJsxTextElement') &&
      node.name === 'a' &&
      node.attributes.some((attribute) => attribute.name === 'href')
    ) {
      node.name = 'Link';
    }
    node.children?.forEach(visit);
  };
};
