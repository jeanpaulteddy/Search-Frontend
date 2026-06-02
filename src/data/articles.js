// A static collection of articles used as the search corpus.
// No backend required — everything is searched client-side.
export const ARTICLES = [
  {
    id: 1,
    title: 'Getting Started with React Hooks',
    category: 'React',
    author: 'Dan Abramov',
    date: '2024-01-12',
    body:
      'Hooks let you use state and other React features without writing a class. ' +
      'The useState hook returns a stateful value and a function to update it, while ' +
      'useEffect lets you perform side effects in function components.',
  },
  {
    id: 2,
    title: 'Understanding the JavaScript Event Loop',
    category: 'JavaScript',
    author: 'Lydia Hallie',
    date: '2024-02-03',
    body:
      'The event loop is what allows JavaScript to perform non-blocking operations ' +
      'despite being single-threaded. It continuously checks the call stack and the ' +
      'callback queue, pushing queued callbacks onto the stack when it is empty.',
  },
  {
    id: 3,
    title: 'A Practical Guide to CSS Grid',
    category: 'CSS',
    author: 'Rachel Andrew',
    date: '2024-02-21',
    body:
      'CSS Grid is a two-dimensional layout system for the web. It lets you lay out ' +
      'items in rows and columns, and has many features that make building complex ' +
      'responsive layouts straightforward without relying on floats or positioning.',
  },
  {
    id: 4,
    title: 'TypeScript for Beginners',
    category: 'TypeScript',
    author: 'Anders Hejlsberg',
    date: '2024-03-08',
    body:
      'TypeScript is a strongly typed programming language that builds on JavaScript. ' +
      'It adds static type definitions, giving you better tooling, earlier error ' +
      'detection, and more confidence when refactoring large codebases.',
  },
  {
    id: 5,
    title: 'Building Accessible Web Forms',
    category: 'Accessibility',
    author: 'Sara Soueidan',
    date: '2024-03-19',
    body:
      'Accessible forms ensure everyone can complete important tasks online. Use ' +
      'proper labels, group related fields with fieldset and legend, provide clear ' +
      'error messages, and make sure every control is reachable with the keyboard.',
  },
  {
    id: 6,
    title: 'An Introduction to Node.js Streams',
    category: 'Node.js',
    author: 'Matteo Collina',
    date: '2024-04-02',
    body:
      'Streams are one of the most powerful concepts in Node.js. They let you process ' +
      'data piece by piece without keeping it all in memory, which is essential for ' +
      'handling large files and building efficient network applications.',
  },
  {
    id: 7,
    title: 'State Management with Redux Toolkit',
    category: 'React',
    author: 'Mark Erikson',
    date: '2024-04-25',
    body:
      'Redux Toolkit is the official, recommended way to write Redux logic. It ' +
      'simplifies store setup, reduces boilerplate, and includes utilities like ' +
      'createSlice and createAsyncThunk for managing state and asynchronous data.',
  },
  {
    id: 8,
    title: 'Demystifying HTTP Caching',
    category: 'Web',
    author: 'Ilya Grigorik',
    date: '2024-05-10',
    body:
      'HTTP caching can dramatically speed up your website by reusing previously ' +
      'fetched resources. Understanding headers like Cache-Control, ETag, and ' +
      'Last-Modified lets you control exactly how and when responses are stored.',
  },
  {
    id: 9,
    title: 'Responsive Images on the Modern Web',
    category: 'CSS',
    author: 'Jen Simmons',
    date: '2024-05-28',
    body:
      'Serving the right image for every device saves bandwidth and improves ' +
      'performance. The srcset and sizes attributes, along with the picture element, ' +
      'let the browser choose the most appropriate image source automatically.',
  },
  {
    id: 10,
    title: 'Writing Tests with Vitest',
    category: 'Testing',
    author: 'Anthony Fu',
    date: '2024-06-14',
    body:
      'Vitest is a blazing fast unit test framework powered by Vite. It offers a ' +
      'Jest-compatible API, instant watch mode, and first-class TypeScript support, ' +
      'making it a great choice for testing modern front-end applications.',
  },
]
