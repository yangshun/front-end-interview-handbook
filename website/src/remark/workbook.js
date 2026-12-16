const { createHash } = require('node:crypto');
const path = require('node:path');
const practiceQuestions = require('../data/practice-questions.json');

function component(name, attributes, children = []) {
  return {
    type: 'mdxJsxFlowElement',
    name,
    attributes: Object.entries(attributes).map(([name, value]) => ({
      type: 'mdxJsxAttribute',
      name,
      value,
    })),
    children,
  };
}

// Docusaurus has already generated heading IDs and the page outline.
function foldAnswers(tree) {
  const output = [];
  let current;
  const questions = [];
  const lastHeading = tree.children.findLast(
    (node) => node.type === 'heading' && node.depth === 3,
  );
  // Translated quiz pages also end with "Other Answers", a list of source URLs.
  const lastBody = tree.children[tree.children.indexOf(lastHeading) + 1];
  const references =
    lastBody?.type === 'list' &&
    lastBody.children.every((item) => /^https?:/.test(textOf(item)));
  for (const node of tree.children) {
    if (node.name === 'TOCInline') continue;
    if (node.type === 'heading' && node.depth <= 3) {
      current = null;
      if (node.depth === 3 && !(node === lastHeading && references)) {
        current = component('WorkbookQuestion', {
          id: node.data.id,
          number: String(questions.length + 1),
        });
        questions.push(current);
        output.push(current);
      }
    }
    (current?.children ?? output).push(node);
  }
  if (questions.length) {
    output.splice(
      output.indexOf(questions[0]),
      0,
      component('QuizTools', { count: String(questions.length) }),
    );
    tree.children = output;
  }
}

function textOf(node) {
  return node.value ?? node.children?.map(textOf).join('') ?? '';
}

const accessLabel = / \((?:Free|Paid)\)/;

function inlineComponent(name, attributes, children) {
  return {
    ...component(name, attributes, children),
    type: 'mdxJsxTextElement',
  };
}

// Match the linked GreatFrontEnd question, which can differ from the prompt.
function formatPractice(node) {
  if (node.type !== 'paragraph') {
    node.children?.forEach(formatPractice);
    return;
  }
  const link = node.children.find(
    (child) =>
      child.type === 'link' &&
      child.url.startsWith('https://www.greatfrontend.com/questions/'),
  );
  if (!link) return;

  // Older guides have inconsistent access labels for the same question.
  const label = node.children.find(
    (child) => child.type === 'text' && accessLabel.test(child.value),
  );
  if (label) label.value = label.value.replace(accessLabel, '');

  const slug = new URL(link.url).pathname.slice('/questions/'.length);
  const question = practiceQuestions[slug];
  if (!question) return;
  // Standard questions are free to attempt. Only their solutions are paid.
  if (question.access === 'premium') {
    const afterLink = node.children.indexOf(link) + 1;
    node.children.splice(afterLink, 0, inlineComponent('PaidLabel', {}));
  }
  node.children = [
    inlineComponent(
      'PracticeRow',
      { level: question.difficulty },
      node.children,
    ),
  ];
}

function markExercises(list, section) {
  list.data = { hProperties: { className: 'book-exercises' } };
  for (const item of list.children) {
    const prompt = textOf(item.children[0]).trim();
    // Keep checked items stable if the list is reordered or a URL changes.
    const id = createHash('sha256')
      .update(section + ':' + prompt)
      .digest('hex')
      .slice(0, 16);
    // Keep the original prompt in the progress key even when its label changes.
    formatPractice(item);
    item.children.unshift(
      component('WorkbookCheck', {
        id,
        label: prompt.replace(accessLabel, ''),
      }),
    );
  }
}

module.exports = function workbook() {
  return (tree, file) => {
    const name = path.parse(file.path).name;
    if (
      ['javascript-questions', 'html-questions', 'css-questions'].includes(name)
    ) {
      foldAnswers(tree);
      return;
    }
    const headings = tree.children.filter(
      (node) => node.type === 'heading' && node.depth === 2,
    );
    const first = headings[0];
    if (first && !name.endsWith('-front-end-interview-questions')) {
      const before = name === 'introduction' ? headings[1] : first;
      if (before)
        tree.children.splice(
          tree.children.indexOf(before),
          0,
          component('Challenge', {}),
        );
    }
    let section;
    for (const node of tree.children) {
      if (node.type === 'heading') section = node.data.id;
      if (!section || node.type !== 'list' || node.ordered) continue;
      const isCompany = name.endsWith('-front-end-interview-questions');
      if (
        (isCompany &&
          /(^questions$|-questions$|^algorithm$|^coding-and-system-design$)/.test(
            section,
          )) ||
        (name === 'javascript-utility-function' &&
          ['basic-examples', 'advanced-examples', 'where-to-practice'].includes(
            section,
          )) ||
        (name === 'trivia' && section === 'advanced-examples') ||
        (name.startsWith('front-end-system-design-') && section === 'examples')
      ) {
        markExercises(node, section);
      } else if (
        (name === 'build-front-end-user-interfaces' &&
          section === 'where-to-practice') ||
        (name === 'front-end-system-design' &&
          section === 'front-end-system-design-examples') ||
        (name === 'trivia' && section === 'basic-examples')
      ) {
        for (const item of node.children) {
          for (const nested of item.children.filter(
            (child) => child.type === 'list',
          )) {
            markExercises(nested, textOf(item.children[0]));
          }
        }
      }
    }
  };
};
