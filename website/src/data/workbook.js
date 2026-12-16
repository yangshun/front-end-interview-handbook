// Short display headings leave the descriptive document titles intact for search.
const quizChecklist = [
  'Explain three answers out loud before revealing them.',
  'Write a small example for one answer you missed.',
  'Retry that question without looking at your notes.',
];

const company = {
  tasks: [
    'Choose one question from this guide to rehearse.',
    'Talk through your approach with a timer running.',
    'Write down one follow-up question to ask the interviewer.',
  ],
};

const guides = {
  introduction: {
    prompt:
      'You have a week until your first front end interview. What should you practice first?',
    hint: 'Start by finding out what the interviewer will ask you to do.',
    answer:
      'Ask the recruiter about the format and tools. If the round involves building a widget, try a timed implementation in the same environment. Use the gaps you find to plan the rest of the week.',
    tasks: [
      'Identify the interview formats you need to prepare for.',
      'Pick a topic where you need more practice.',
      'Schedule a timed practice session.',
    ],
  },
  'javascript-utility-function': {
    title: 'JavaScript coding questions',
    prompt:
      'A search box uses a trailing debounce of 300 ms. You type at 0, 100 and 250 ms. When should the search run?',
    hint: 'Each keystroke cancels the pending timer and starts a new one.',
    answer:
      'Once, at about 550 ms or later. The last keystroke starts a fresh 300 ms timer, and the callback runs when the event loop can process it.',
    tasks: [
      'Implement debounce and test repeated calls.',
      'Handle a rejected promise in your own Promise.all.',
      'Explain the time and space costs of one solution.',
    ],
  },
  'build-front-end-user-interfaces': {
    title: 'User interface coding questions',
    prompt:
      'What should happen to keyboard focus when a modal dialog opens and closes?',
    hint: 'Imagine opening the dialog without a mouse and pressing Tab several times.',
    answer:
      'Move focus to a suitable element inside the dialog, keep Tab navigation inside it while open, then return focus to the trigger when the dialog closes if the trigger still exists.',
    tasks: [
      'Build a component in a blank editor.',
      'Use it with the keyboard and a narrow screen.',
      'Check that two instances work independently.',
    ],
  },
  algorithms: {
    title: 'Algorithms for front end interviews',
    prompt: 'How would you find the closest matching descendant of a DOM node?',
    hint: 'Consider the order in which you visit each level of the tree.',
    answer:
      'Use breadth-first search. Queue the children, then check each queued node before appending its children. The first match has the smallest depth.',
    tasks: [
      'Implement a tree traversal in JavaScript.',
      'Test empty, wide and deeply nested trees.',
      'Explain when a queue is preferable to a stack.',
    ],
  },
  trivia: {
    title: 'Quiz questions',
    prompt: 'How would you explain a closure in one sentence and one example?',
    hint: 'Think about a function that remembers a value after its creator returns.',
    answer:
      'A closure gives a function access to its surrounding lexical scope. For example, a counter factory can return a function that increments a private count on each call.',
    tasks: quizChecklist,
  },
  'javascript-questions': {
    title: 'JavaScript interview questions',
    tasks: quizChecklist,
  },
  'html-questions': { title: 'HTML interview questions', tasks: quizChecklist },
  'css-questions': { title: 'CSS interview questions', tasks: quizChecklist },
  'front-end-system-design': {
    title: 'Front end system design',
    prompt:
      'Your interviewer asks you to design a news feed. What do you clarify before drawing the architecture?',
    hint: 'Consider who reads the feed, where they use it and how frequently it changes.',
    answer:
      'Ask which actions matter, which devices to support and how fresh the feed should be. A read-only mobile feed has different caching and update needs from a live feed with comments.',
    tasks: [
      'Clarify the requirements for a sample product.',
      'Sketch the client architecture and data model.',
      'Explain a performance trade-off using RADIO.',
    ],
  },
  'front-end-system-design-ui-components': {
    title: 'Designing UI components',
    prompt:
      'How can an autocomplete prevent an old response from replacing newer results?',
    hint: 'A request for a shorter prefix might finish last.',
    answer:
      'Assign each search a sequence number and display a response only if its number still matches the latest search. Cancel obsolete requests to save work.',
    tasks: [
      'Define a component API and its state.',
      'Sketch loading, empty and error states.',
      'Walk through keyboard interaction and focus.',
    ],
  },
  'front-end-system-design-applications': {
    title: 'Designing applications',
    prompt:
      'A user returns from a post to a long feed. What state makes the transition feel seamless?',
    hint: 'Think about item identity, network latency and scroll position.',
    answer:
      'Keep the loaded pages and a stable anchor such as the first visible post ID and its offset. Restore the view from cache before refreshing it in the background.',
    tasks: [
      'Map one user journey across screens.',
      'Sketch the data flow and API boundaries.',
      'Plan a recovery path for a failed request.',
    ],
  },
  behavioral: {
    title: 'Behavioral interviews',
    prompt:
      'Tell me about a time you changed a teammate’s mind. What made the difference?',
    hint: 'Describe the disagreement, your specific contribution and what changed.',
    answer:
      '“We disagreed about delaying a release for a keyboard issue. I demonstrated the blocked checkout flow and paired with my teammate on a small fix. We shipped on time and added a keyboard check to our release checklist.”',
    tasks: [
      'Choose a story about a disagreement.',
      'Describe your own actions and the outcome.',
      'Rehearse a follow-up about what you learned.',
    ],
  },
  resume: {
    prompt:
      'How could you make “Worked on site performance” more useful to a hiring manager?',
    hint: 'Name the user experience, your change and a result you can verify.',
    answer:
      'For example, “Deferred the product carousel script so shoppers could interact with the product page sooner.” Add a before-and-after measurement if you have one.',
    tasks: [
      'Match your opening bullets to the role.',
      'Describe the impact of a recent project.',
      'Check your links and exported PDF.',
    ],
  },
};

export function getGuide(id) {
  return id.startsWith('companies/') ? company : guides[id];
}
