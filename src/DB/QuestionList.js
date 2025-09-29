export const questionsDatabase = [
    {
        id: 1,
        question: "What is React primarily used for?",
        options: [
            "Building server-side applications",
            "Building user interfaces",
            "Managing databases",
            "Performing system-level operations"
        ],
        correctAnswer: 1,
        explanation: "React is a JavaScript library focused on building interactive user interfaces."
    },
    {
        id: 2,
        question: "Which company maintains React?",
        options: ["Google", "Microsoft", "Facebook (Meta)", "Amazon"],
        correctAnswer: 2,
        explanation: "React was developed and is maintained by Facebook (now Meta)."
    },
    {
        id: 3,
        question: "What type of library is React?",
        options: ["Full-stack framework", "UI library", "Database library", "CSS preprocessor"],
        correctAnswer: 1,
        explanation: "React is a JavaScript library for building user interfaces."
    },
    {
        id: 4,
        question: "What is JSX in React?",
        options: [
            "A CSS framework",
            "A syntax extension for JavaScript",
            "A database query language",
            "A testing library"
        ],
        correctAnswer: 1,
        explanation: "JSX (JavaScript XML) allows writing HTML-like syntax inside JavaScript."
    },
    {
        id: 5,
        question: "Which method is used to create components in React (pre-hooks)?",
        options: ["class Component", "React.create()", "React.makeComponent()", "ReactClass()"],
        correctAnswer: 0,
        explanation: "Class components were traditionally used to create stateful components."
    },
    {
        id: 6,
        question: "What does the Virtual DOM in React do?",
        options: [
            "Directly modifies the real DOM",
            "Provides a lightweight copy of the DOM for efficient updates",
            "Handles routing",
            "Acts as a database"
        ],
        correctAnswer: 1,
        explanation: "The Virtual DOM improves performance by calculating the minimal changes required before updating the real DOM."
    },
    {
        id: 7,
        question: "Which hook is used for managing state in functional components?",
        options: ["useEffect", "useContext", "useState", "useReducer"],
        correctAnswer: 2,
        explanation: "useState allows functional components to manage state."
    },
    {
        id: 8,
        question: "What is the default port for React development server?",
        options: ["3000", "5000", "8000", "4200"],
        correctAnswer: 0,
        explanation: "React’s default development server runs on port 3000."
    },
    {
        id: 9,
        question: "Which command creates a new React app using Create React App?",
        options: [
            "npx create-react-app myApp",
            "npm new react myApp",
            "npm create react-app myApp",
            "react-create-app myApp"
        ],
        correctAnswer: 0,
        explanation: "The correct way is using NPX: npx create-react-app myApp."
    },
    {
        id: 10,
        question: "What is ReactDOM used for?",
        options: [
            "Handling state",
            "Rendering React components to the DOM",
            "Managing CSS",
            "Creating APIs"
        ],
        correctAnswer: 1,
        explanation: "ReactDOM renders React components into the actual DOM tree."
    },
    {
        id: 11,
        question: "Which hook is used for side effects?",
        options: ["useState", "useReducer", "useEffect", "useMemo"],
        correctAnswer: 2,
        explanation: "useEffect is used to handle side effects like data fetching, subscriptions, etc."
    },
    {
        id: 12,
        question: "In React, keys help in:",
        options: [
            "Styling components",
            "Identifying elements in lists for efficient updates",
            "Managing context",
            "Managing state"
        ],
        correctAnswer: 1,
        explanation: "Keys help React identify which list items changed, updated, or removed."
    },
    {
        id: 13,
        question: "What does lifting state up mean in React?",
        options: [
            "Moving state to a parent component",
            "Using Redux instead of useState",
            "Converting a class component to functional",
            "Moving state to a child component"
        ],
        correctAnswer: 0,
        explanation: "Lifting state up means moving shared state to the nearest common ancestor."
    },
    {
        id: 14,
        question: "Which package is commonly used for routing in React?",
        options: ["react-router-dom", "react-path", "react-navigate", "react-navigation"],
        correctAnswer: 0,
        explanation: "react-router-dom is the standard routing library for React web apps."
    },
    {
        id: 15,
        question: "What is a pure component in React?",
        options: [
            "A component that always re-renders",
            "A component that renders the same output for the same props and state",
            "A component without JSX",
            "A component using only hooks"
        ],
        correctAnswer: 1,
        explanation: "Pure components prevent unnecessary re-renders by doing shallow comparisons of props and state."
    },
    {
        id: 16,
        question: "What is React.Fragment used for?",
        options: [
            "Styling components",
            "Wrapping multiple elements without adding extra DOM nodes",
            "Handling async code",
            "Managing Redux store"
        ],
        correctAnswer: 1,
        explanation: "React.Fragment lets you group elements without adding unnecessary DOM nodes."
    },
    {
        id: 17,
        question: "What does setState() do in React?",
        options: [
            "Directly modifies the state variable",
            "Schedules a state update and re-renders the component",
            "Changes props",
            "Modifies the DOM directly"
        ],
        correctAnswer: 1,
        explanation: "setState schedules a state update and triggers a re-render."
    },
    {
        id: 18,
        question: "Which lifecycle method is called after a component mounts?",
        options: [
            "componentWillMount",
            "componentDidMount",
            "shouldComponentUpdate",
            "render"
        ],
        correctAnswer: 1,
        explanation: "componentDidMount is invoked once after the component is inserted into the DOM."
    },
    {
        id: 19,
        question: "What does useContext provide?",
        options: [
            "A way to share state between deeply nested components",
            "A way to fetch APIs",
            "A way to style components",
            "A way to memoize values"
        ],
        correctAnswer: 0,
        explanation: "useContext provides access to context values without prop drilling."
    },
    {
        id: 20,
        question: "What is Redux used for in React apps?",
        options: [
            "Managing global state",
            "Rendering UI",
            "Handling side effects",
            "Routing"
        ],
        correctAnswer: 0,
        explanation: "Redux is a predictable state container often used for managing global app state."
    },
    {
        id: 21,
        question: "What does React.StrictMode do?",
        options: [
            "Provides strict typing",
            "Highlights potential problems in an application",
            "Disables JSX",
            "Enables server-side rendering"
        ],
        correctAnswer: 1,
        explanation: "React.StrictMode activates additional checks and warnings for its descendants."
    },
    {
        id: 22,
        question: "Which hook is used for performance optimization by memoizing values?",
        options: ["useEffect", "useMemo", "useState", "useReducer"],
        correctAnswer: 1,
        explanation: "useMemo memoizes expensive calculations between renders."
    },
    {
        id: 23,
        question: "What does React.memo() do?",
        options: [
            "Forces re-rendering of a component",
            "Prevents unnecessary re-renders of functional components",
            "Converts a class component to functional",
            "Adds hooks to a component"
        ],
        correctAnswer: 1,
        explanation: "React.memo is a higher-order component that memoizes functional components."
    },
    {
        id: 24,
        question: "What does the dependency array in useEffect([]) mean?",
        options: [
            "Effect will run on every render",
            "Effect will never run",
            "Effect will run only once on mount",
            "Effect will run on unmount"
        ],
        correctAnswer: 2,
        explanation: "An empty dependency array means the effect runs only once after mount."
    },
    {
        id: 25,
        question: "Which method unmounts a React component from the DOM?",
        options: [
            "ReactDOM.destroy()",
            "ReactDOM.remove()",
            "ReactDOM.unmountComponentAtNode()",
            "ReactDOM.detach()"
        ],
        correctAnswer: 2,
        explanation: "ReactDOM.unmountComponentAtNode() removes a React component from the DOM."
    },
    {
        id: 26,
        question: "What is prop drilling?",
        options: [
            "Passing props deeply through components unnecessarily",
            "Extracting props into Redux",
            "Using props only in root components",
            "Using props for API calls"
        ],
        correctAnswer: 0,
        explanation: "Prop drilling refers to passing props through many layers of components unnecessarily."
    },
    {
        id: 27,
        question: "Which hook replaces componentDidMount, componentDidUpdate, and componentWillUnmount?",
        options: ["useState", "useEffect", "useContext", "useMemo"],
        correctAnswer: 1,
        explanation: "useEffect can handle mounting, updating, and cleanup logic."
    },
    {
        id: 28,
        question: "What is the default behavior of React events?",
        options: [
            "They use native browser events",
            "They are wrapped in React’s SyntheticEvent system",
            "They block propagation",
            "They always run asynchronously"
        ],
        correctAnswer: 1,
        explanation: "React uses SyntheticEvent to wrap browser events for consistency across browsers."
    },
    {
        id: 29,
        question: "What is reconciliation in React?",
        options: [
            "Comparing Virtual DOM with Real DOM to update changes",
            "Comparing two databases",
            "Handling async data",
            "Merging CSS styles"
        ],
        correctAnswer: 0,
        explanation: "Reconciliation is the process of updating the DOM when state or props change."
    },
    {
        id: 30,
        question: "Which hook allows you to manage complex state logic with a reducer?",
        options: ["useState", "useReducer", "useMemo", "useRef"],
        correctAnswer: 1,
        explanation: "useReducer is an alternative to useState for complex state logic."
    },
    {
        id: 31,
        question: "What is the useRef hook commonly used for?",
        options: [
            "Directly accessing a DOM element",
            "Managing global state",
            "Fetching APIs",
            "Replacing Redux"
        ],
        correctAnswer: 0,
        explanation: "useRef allows access to DOM nodes and persisting mutable values across renders."
    },
    {
        id: 32,
        question: "What is a controlled component in React?",
        options: [
            "A component that controls other components",
            "A component that stores form input values in state",
            "A component that has no state",
            "A component that uses context"
        ],
        correctAnswer: 1,
        explanation: "Controlled components have form inputs managed by React state."
    },
    {
        id: 33,
        question: "Which method is used to update state in class components?",
        options: ["updateState()", "setState()", "changeState()", "modifyState()"],
        correctAnswer: 1,
        explanation: "setState() is used to update state in class components."
    },
    {
        id: 34,
        question: "What is the main advantage of React’s one-way data binding?",
        options: [
            "Data can flow in both directions",
            "Predictability and easier debugging",
            "Faster backend processing",
            "Automatic global state management"
        ],
        correctAnswer: 1,
        explanation: "One-way binding makes state predictable and easier to debug."
    },
    {
        id: 35,
        question: "What is React’s default rendering behavior?",
        options: [
            "Partial re-rendering",
            "Full re-render of the Virtual DOM tree",
            "Server-side rendering only",
            "Lazy rendering"
        ],
        correctAnswer: 1,
        explanation: "React re-renders the Virtual DOM, then applies minimal updates to the real DOM."
    },
    {
        id: 36,
        question: "What is useCallback used for?",
        options: [
            "Memoizing functions to prevent unnecessary re-creations",
            "Fetching APIs",
            "Declaring state variables",
            "Running side effects"
        ],
        correctAnswer: 0,
        explanation: "useCallback memoizes callback functions for performance optimization."
    },
    {
        id: 37,
        question: "What is React.lazy used for?",
        options: [
            "Delaying state updates",
            "Code-splitting components for lazy loading",
            "Reducing render speed",
            "Suspending DOM updates"
        ],
        correctAnswer: 1,
        explanation: "React.lazy enables code-splitting and lazy loading of components."
    },
    {
        id: 38,
        question: "Which component is used with React.lazy for handling loading states?",
        options: ["<Loader>", "<Suspense>", "<Fallback>", "<Wait>"],
        correctAnswer: 1,
        explanation: "React.Suspense is used with React.lazy to display fallback content while loading."
    },
    {
        id: 39,
        question: "What is the purpose of defaultProps?",
        options: [
            "To set default state values",
            "To provide default values for props",
            "To define default CSS",
            "To handle default API responses"
        ],
        correctAnswer: 1,
        explanation: "defaultProps provide fallback values when props are not passed."
    },
    {
        id: 40,
        question: "Which hook can persist values across renders without triggering re-renders?",
        options: ["useRef", "useEffect", "useState", "useMemo"],
        correctAnswer: 0,
        explanation: "useRef stores mutable values that persist across renders without causing re-renders."
    },
    {
        id: 41,
        question: "What does ReactDOM.render() return?",
        options: [
            "The root component",
            "The DOM element rendered",
            "A reference to the mounted component",
            "Nothing (void)"
        ],
        correctAnswer: 3,
        explanation: "ReactDOM.render() does not return anything useful; it mounts the component."
    },
    {
        id: 42,
        question: "Which hook is best for fetching data in a functional component?",
        options: ["useEffect", "useState", "useContext", "useRef"],
        correctAnswer: 0,
        explanation: "useEffect is used for side effects like data fetching."
    },
    {
        id: 43,
        question: "What are higher-order components (HOCs)?",
        options: [
            "Functions that take a component and return a new component",
            "Components that wrap hooks",
            "Components with state",
            "Functions that return JSX"
        ],
        correctAnswer: 0,
        explanation: "HOCs are functions that enhance components by returning modified components."
    },
    {
        id: 44,
        question: "Which of the following is true about React keys?",
        options: [
            "They must be unique globally",
            "They must be unique among siblings",
            "They can be random",
            "They are optional"
        ],
        correctAnswer: 1,
        explanation: "Keys must be unique among siblings to help React identify list items."
    },
    {
        id: 45,
        question: "What is the purpose of React’s render props pattern?",
        options: [
            "To render multiple roots",
            "To share code between components using a prop whose value is a function",
            "To replace context",
            "To handle CSS rendering"
        ],
        correctAnswer: 1,
        explanation: "Render props is a pattern for code sharing between components via functions."
    },
    {
        id: 46,
        question: "What is the main benefit of using React hooks?",
        options: [
            "They replace Redux",
            "They allow using state and lifecycle in functional components",
            "They eliminate props",
            "They automatically fetch data"
        ],
        correctAnswer: 1,
        explanation: "Hooks enable state and lifecycle features in functional components."
    },
    {
        id: 47,
        question: "Which attribute is required when mapping a list in React?",
        options: ["id", "ref", "key", "name"],
        correctAnswer: 2,
        explanation: "A key is required when rendering lists to help React track elements."
    },
    {
        id: 48,
        question: "What is React Portals used for?",
        options: [
            "Routing",
            "Rendering children into a DOM node outside the parent hierarchy",
            "Creating APIs",
            "CSS-in-JS"
        ],
        correctAnswer: 1,
        explanation: "Portals render children into a DOM node outside the parent component hierarchy."
    },
    {
        id: 49,
        question: "What is the purpose of React.PropTypes?",
        options: [
            "Defining default props",
            "Type-checking props",
            "Declaring state types",
            "Handling API types"
        ],
        correctAnswer: 1,
        explanation: "PropTypes provide runtime type-checking for props."
    },
    {
        id: 50,
        question: "Which hook should you use for subscribing and cleaning up events?",
        options: ["useReducer", "useRef", "useEffect", "useMemo"],
        correctAnswer: 2,
        explanation: "useEffect is used for subscriptions with cleanup functions."
    },
    {
        id: 51,
        question: "What is the return value of useState?",
        options: [
            "A state value and a function to update it",
            "Only a state value",
            "Only a function",
            "A reducer function"
        ],
        correctAnswer: 0,
        explanation: "useState returns a pair: current state and a setter function."
    },
    {
        id: 52,
        question: "What is a key difference between class and functional components?",
        options: [
            "Class components use hooks",
            "Functional components cannot render JSX",
            "Class components use lifecycle methods, functional use hooks",
            "Functional components are slower"
        ],
        correctAnswer: 2,
        explanation: "Class components use lifecycle methods; functional components use hooks."
    },
    {
        id: 53,
        question: "Which hook is useful for optimizing child re-renders?",
        options: ["useMemo", "useEffect", "useRef", "useCallback"],
        correctAnswer: 3,
        explanation: "useCallback helps prevent child components from re-rendering unnecessarily."
    },
    {
        id: 54,
        question: "What is React DevTools used for?",
        options: [
            "Debugging React components",
            "Creating new projects",
            "Managing state",
            "Building APIs"
        ],
        correctAnswer: 0,
        explanation: "React DevTools is a browser extension for inspecting React components."
    },
    {
        id: 55,
        question: "What is a common way to style React components?",
        options: [
            "Inline styles",
            "CSS modules",
            "Styled-components",
            "All of the above"
        ],
        correctAnswer: 3,
        explanation: "React supports multiple styling approaches: inline, CSS modules, styled-components."
    },
    {
        id: 56,
        question: "What is the use of useLayoutEffect?",
        options: [
            "It runs before painting the screen",
            "It runs after painting",
            "It runs before DOM updates",
            "It only runs once"
        ],
        correctAnswer: 0,
        explanation: "useLayoutEffect runs synchronously after DOM mutations, before painting."
    },
    {
        id: 57,
        question: "What are React hooks rules?",
        options: [
            "Hooks must be called at the top level of a component",
            "Hooks must be called in loops",
            "Hooks can be conditional",
            "Hooks must be class methods"
        ],
        correctAnswer: 0,
        explanation: "Hooks must be called unconditionally at the top level of components or custom hooks."
    },
    {
        id: 58,
        question: "Which of these is NOT a React hook?",
        options: ["useHistory", "useState", "useEffect", "useReducer"],
        correctAnswer: 0,
        explanation: "useHistory comes from react-router, not React core."
    },
    {
        id: 59,
        question: "What is the Context API used for?",
        options: [
            "Managing CSS",
            "Sharing state across components without prop drilling",
            "Fetching APIs",
            "Server-side rendering"
        ],
        correctAnswer: 1,
        explanation: "Context API is used to share data across the component tree without props."
    },
    {
        id: 60,
        question: "What does React.StrictMode NOT do?",
        options: [
            "Warn about unsafe lifecycles",
            "Warn about legacy API usage",
            "Prevent rendering",
            "Warn about deprecated findDOMNode usage"
        ],
        correctAnswer: 2,
        explanation: "StrictMode never prevents rendering; it only issues warnings."
    },
    {
        id: 61,
        question: "What is the return type of React.createElement?",
        options: ["JSX", "React element object", "HTML", "DOM node"],
        correctAnswer: 1,
        explanation: "React.createElement returns a plain object called a React element."
    },
    {
        id: 62,
        question: "What are React synthetic events?",
        options: [
            "Native browser events",
            "Cross-browser wrapper for browser events",
            "Custom Redux events",
            "Node.js events"
        ],
        correctAnswer: 1,
        explanation: "Synthetic events wrap browser events for consistency."
    },
    {
        id: 63,
        question: "Which hook lets you cache expensive computations?",
        options: ["useMemo", "useEffect", "useRef", "useCallback"],
        correctAnswer: 0,
        explanation: "useMemo memoizes computed values."
    },
    {
        id: 64,
        question: "Which lifecycle method is used for cleanup in class components?",
        options: ["componentWillUnmount", "componentDidUnmount", "componentCleanup", "willUnmount"],
        correctAnswer: 0,
        explanation: "componentWillUnmount is called right before a component is removed."
    },
    {
        id: 65,
        question: "What is hydration in React?",
        options: [
            "Merging props",
            "Attaching event listeners to server-rendered HTML",
            "Re-rendering components fully",
            "Optimizing hooks"
        ],
        correctAnswer: 1,
        explanation: "Hydration attaches React event listeners to existing HTML rendered on the server."
    },
    {
        id: 66,
        question: "What is React Fiber?",
        options: [
            "A CSS framework",
            "A new reconciliation engine",
            "A testing library",
            "A database"
        ],
        correctAnswer: 1,
        explanation: "React Fiber is the new reconciliation algorithm introduced in React 16."
    },
    {
        id: 67,
        question: "What is the significance of keys in React lists?",
        options: [
            "To identify elements uniquely",
            "To style elements",
            "To bind events",
            "To set state"
        ],
        correctAnswer: 0,
        explanation: "Keys uniquely identify list elements for efficient updates."
    },
    {
        id: 68,
        question: "What happens if you update state directly in React?",
        options: [
            "State updates correctly",
            "State doesn’t update correctly and may cause bugs",
            "React optimizes it",
            "It throws an error"
        ],
        correctAnswer: 1,
        explanation: "Direct state mutation can cause unexpected behavior; always use setState or setter."
    },
    {
        id: 69,
        question: "What does ReactDOM.hydrate() do?",
        options: [
            "Re-renders the app",
            "Attaches event listeners to server-rendered markup",
            "Creates portals",
            "Replaces Redux"
        ],
        correctAnswer: 1,
        explanation: "ReactDOM.hydrate is used for hydrating server-rendered markup."
    },
    {
        id: 70,
        question: "What are React fragments shorthand syntax?",
        options: ["<F>", "<Frag>", "<>", "<RFragment>"],
        correctAnswer: 2,
        explanation: "Shorthand for React.Fragment is <>...</>."
    },
    {
        id: 71,
        question: "Which hook provides a way to access the previous value of props or state?",
        options: ["useRef", "useState", "useEffect", "useMemo"],
        correctAnswer: 0,
        explanation: "useRef can store previous values across renders."
    },
    {
        id: 72,
        question: "What is server-side rendering (SSR) in React?",
        options: [
            "Rendering HTML on the client only",
            "Rendering HTML on the server and sending it to client",
            "Rendering only CSS",
            "Rendering databases"
        ],
        correctAnswer: 1,
        explanation: "SSR generates HTML on the server for faster initial load and SEO."
    },
    {
        id: 73,
        question: "What is code splitting?",
        options: [
            "Splitting JavaScript bundles into smaller pieces",
            "Splitting CSS",
            "Splitting JSX",
            "Splitting Redux stores"
        ],
        correctAnswer: 0,
        explanation: "Code splitting improves performance by loading code on demand."
    },
    {
        id: 74,
        question: "What is dynamic import in React?",
        options: [
            "An import that loads modules at runtime",
            "Importing CSS",
            "Importing Redux",
            "Static imports"
        ],
        correctAnswer: 0,
        explanation: "Dynamic import() allows code splitting by loading modules when needed."
    },
    {
        id: 75,
        question: "What is the main purpose of React keys?",
        options: [
            "Performance optimization in lists",
            "Styling",
            "Creating unique CSS",
            "Handling API keys"
        ],
        correctAnswer: 0,
        explanation: "Keys are used to help React identify which items have changed for performance."
    },
    {
        id: 76,
        question: "What is the role of Babel in React?",
        options: [
            "Transpiling JSX into JavaScript",
            "Bundling files",
            "Styling components",
            "Testing components"
        ],
        correctAnswer: 0,
        explanation: "Babel transpiles JSX into plain JavaScript React.createElement calls."
    },
    {
        id: 77,
        question: "What is the default behavior of useEffect?",
        options: [
            "Runs after every render",
            "Runs only once",
            "Runs only on prop change",
            "Never runs"
        ],
        correctAnswer: 0,
        explanation: "Without dependencies, useEffect runs after every render."
    },
    {
        id: 78,
        question: "What is tree shaking in React apps?",
        options: [
            "Removing unused code during bundling",
            "Shaking component trees",
            "Cleaning the DOM",
            "Re-rendering components"
        ],
        correctAnswer: 0,
        explanation: "Tree shaking eliminates unused code for smaller bundles."
    },
    {
        id: 79,
        question: "Which method is used to test React components?",
        options: ["Jest", "Mocha", "Enzyme", "All of the above"],
        correctAnswer: 3,
        explanation: "Jest and Enzyme are commonly used testing tools for React."
    },
    {
        id: 80,
        question: "What is the main benefit of React’s Virtual DOM?",
        options: [
            "Direct manipulation of real DOM",
            "Performance optimization",
            "Managing databases",
            "Better CSS"
        ],
        correctAnswer: 1,
        explanation: "Virtual DOM makes UI updates more efficient by minimizing real DOM changes."
    },
    {
        id: 81,
        question: "Which lifecycle method is used to handle errors in class components?",
        options: [
            "componentDidCatch",
            "componentWillCatch",
            "catchError",
            "errorBoundary"
        ],
        correctAnswer: 0,
        explanation: "componentDidCatch is used in error boundaries to catch errors."
    },
    {
        id: 82,
        question: "What is an error boundary in React?",
        options: [
            "A way to prevent app crashes by catching errors in components",
            "A firewall",
            "A CSS boundary",
            "A Redux feature"
        ],
        correctAnswer: 0,
        explanation: "Error boundaries catch errors during rendering and prevent crashes."
    },
    {
        id: 83,
        question: "What does React.forwardRef do?",
        options: [
            "Forwards a ref to a child component",
            "Creates refs",
            "Removes refs",
            "Clones refs"
        ],
        correctAnswer: 0,
        explanation: "forwardRef passes refs through to child components."
    },
    {
        id: 84,
        question: "What is the role of React.cloneElement?",
        options: [
            "Clones an element with new props",
            "Clones state",
            "Clones components",
            "Clones Redux store"
        ],
        correctAnswer: 0,
        explanation: "React.cloneElement lets you clone and modify React elements."
    },
    {
        id: 85,
        question: "What is suspense in React?",
        options: [
            "A way to handle asynchronous rendering",
            "A testing tool",
            "A state management tool",
            "A CSS library"
        ],
        correctAnswer: 0,
        explanation: "Suspense allows components to wait for async operations like lazy loading."
    },
    {
        id: 86,
        question: "Which React hook lets you create custom hooks?",
        options: [
            "Any hook can be used to build custom hooks",
            "useCustom",
            "useHooks",
            "useReact"
        ],
        correctAnswer: 0,
        explanation: "Custom hooks are built by reusing existing hooks inside a function."
    },
    {
        id: 87,
        question: "What is the significance of index as key in React lists?",
        options: [
            "It’s recommended always",
            "It’s safe when list order never changes",
            "It’s required for performance",
            "It’s the only valid key"
        ],
        correctAnswer: 1,
        explanation: "Using index as key is safe only if items are static and order never changes."
    },
    {
        id: 88,
        question: "Which hook can be used to store previous props?",
        options: ["useRef", "useState", "useEffect", "useMemo"],
        correctAnswer: 0,
        explanation: "useRef can be used to store previous props across renders."
    },
    {
        id: 89,
        question: "What is the default behavior of useReducer?",
        options: [
            "It accepts a reducer function and initial state",
            "It always returns a boolean",
            "It only works with arrays",
            "It replaces Redux completely"
        ],
        correctAnswer: 0,
        explanation: "useReducer accepts a reducer function and initial state, returning state and dispatch."
    },
    {
        id: 90,
        question: "What is the difference between state and props?",
        options: [
            "State is immutable, props are mutable",
            "Props are immutable, state is mutable",
            "Both are mutable",
            "Neither are mutable"
        ],
        correctAnswer: 1,
        explanation: "Props are immutable inputs; state is mutable and managed within the component."
    },
    {
        id: 91,
        question: "What does ReactDOM.createPortal return?",
        options: [
            "A new root component",
            "A portal element to render outside hierarchy",
            "A React node",
            "Nothing"
        ],
        correctAnswer: 1,
        explanation: "createPortal returns a React portal element to render children outside hierarchy."
    },
    {
        id: 92,
        question: "Which feature of ES6 is heavily used in React?",
        options: ["Classes", "Modules", "Arrow functions", "All of the above"],
        correctAnswer: 3,
        explanation: "React uses ES6 features like classes, modules, and arrow functions."
    },
    {
        id: 93,
        question: "Which React hook allows you to optimize performance by memoizing child components?",
        options: ["useMemo", "useEffect", "useState", "useRef"],
        correctAnswer: 0,
        explanation: "useMemo is used for memoizing values and child components."
    },
    {
        id: 94,
        question: "What is React’s Concurrent Mode?",
        options: [
            "A mode for faster rendering and interruptible rendering",
            "A new hook",
            "A new lifecycle method",
            "A CSS feature"
        ],
        correctAnswer: 0,
        explanation: "Concurrent Mode allows React to prepare multiple versions of the UI simultaneously."
    },
    {
        id: 95,
        question: "Which React hook allows you to focus an input element?",
        options: ["useEffect", "useMemo", "useRef", "useState"],
        correctAnswer: 2,
        explanation: "useRef can store a reference to an input DOM node and focus it."
    },
    {
        id: 96,
        question: "Which lifecycle method is used to catch errors in child components?",
        options: ["componentDidCatch", "componentWillCatch", "catchError", "componentDidError"],
        correctAnswer: 0,
        explanation: "componentDidCatch is part of error boundaries for catching errors in children."
    },
    {
        id: 97,
        question: "What is the role of shouldComponentUpdate?",
        options: [
            "To prevent unnecessary re-renders",
            "To update state directly",
            "To modify props",
            "To rerun effects"
        ],
        correctAnswer: 0,
        explanation: "shouldComponentUpdate determines whether a component should re-render."
    },
    {
        id: 98,
        question: "Which method in class components is invoked before rendering?",
        options: ["render", "componentDidMount", "componentWillMount", "componentDidUpdate"],
        correctAnswer: 0,
        explanation: "render() is always called before the component is displayed."
    },
    {
        id: 99,
        question: "What is the significance of default export in React?",
        options: [
            "Allows exporting multiple functions",
            "Allows exporting a single value per file",
            "Exports constants",
            "Exports state"
        ],
        correctAnswer: 1,
        explanation: "Default export lets you export one value per file as the default."
    },
    {
        id: 100,
        question: "What is JSX transformed into under the hood?",
        options: [
            "React.createElement calls",
            "HTML strings",
            "DOM nodes directly",
            "JSON objects"
        ],
        correctAnswer: 0,
        explanation: "JSX is compiled into React.createElement calls that produce React elements."
    },
    {
        id: 101,
        question: "What is the main purpose of React.StrictMode?",
        options: [
            "To enforce stronger typing",
            "To highlight potential problems in an application",
            "To prevent rendering",
            "To replace useEffect"
        ],
        correctAnswer: 1,
        explanation: "React.StrictMode activates additional checks and warnings during development."
    },
    {
        id: 102,
        question: "Which of the following is NOT a feature of React?",
        options: ["Virtual DOM", "Two-way data binding by default", "Component-based architecture", "JSX syntax"],
        correctAnswer: 1,
        explanation: "React uses one-way data binding by default, not two-way."
    },
    {
        id: 103,
        question: "In JSX, how do you embed a JavaScript expression?",
        options: ["{{ expression }}", "( expression )", "{ expression }", "[ expression ]"],
        correctAnswer: 2,
        explanation: "JavaScript expressions in JSX are wrapped with curly braces {}."
    },
    {
        id: 104,
        question: "What does lifting state up mean in React?",
        options: [
            "Moving state from child to parent component for sharing",
            "Converting props into state",
            "Using Redux for global state",
            "Moving state into useContext"
        ],
        correctAnswer: 0,
        explanation: "Lifting state up means moving shared state to the closest common ancestor."
    },
    {
        id: 105,
        question: "What does ReactDOM.createRoot do?",
        options: [
            "Creates a new component",
            "Creates a root for React 18 concurrent features",
            "Renders the entire DOM again",
            "Initializes state"
        ],
        correctAnswer: 1,
        explanation: "createRoot initializes a React 18 root for concurrent rendering."
    },
    {
        id: 106,
        question: "Which hook would you use to persist values without re-rendering?",
        options: ["useState", "useRef", "useEffect", "useMemo"],
        correctAnswer: 1,
        explanation: "useRef persists mutable values without causing re-renders."
    },
    {
        id: 107,
        question: "Which lifecycle method is called after the component updates?",
        options: ["componentDidMount", "componentDidUpdate", "componentWillUnmount", "render"],
        correctAnswer: 1,
        explanation: "componentDidUpdate is invoked after a component’s updates are flushed to the DOM."
    },
    {
        id: 108,
        question: "What is JSX?",
        options: ["A JavaScript library", "A syntax extension for JavaScript", "A type checker", "A state manager"],
        correctAnswer: 1,
        explanation: "JSX is a syntax extension allowing HTML-like code inside JavaScript."
    },
    {
        id: 109,
        question: "What is the default port of a React app created with create-react-app?",
        options: ["8080", "3000", "4200", "5000"],
        correctAnswer: 1,
        explanation: "By default, CRA apps run on port 3000."
    },
    {
        id: 110,
        question: "Which of these methods is deprecated in React 16?",
        options: ["componentWillMount", "componentDidMount", "render", "componentDidUpdate"],
        correctAnswer: 0,
        explanation: "componentWillMount and similar unsafe methods were deprecated in React 16."
    },
    {
        id: 111,
        question: "What is the difference between useEffect and useLayoutEffect?",
        options: [
            "useLayoutEffect runs after painting, useEffect before",
            "useEffect runs after painting, useLayoutEffect before painting",
            "Both are identical",
            "useEffect is synchronous, useLayoutEffect asynchronous"
        ],
        correctAnswer: 1,
        explanation: "useLayoutEffect runs synchronously after DOM changes, before the browser paints."
    },
    {
        id: 112,
        question: "What is React’s Context API used for?",
        options: [
            "Managing local state",
            "Avoiding prop drilling by providing global values",
            "Replacing Redux fully",
            "Debugging hooks"
        ],
        correctAnswer: 1,
        explanation: "Context API allows sharing data globally without passing props manually."
    },
    {
        id: 113,
        question: "What is the purpose of React’s keys in lists?",
        options: [
            "To identify unique elements",
            "To encrypt data",
            "To handle form values",
            "To provide authentication"
        ],
        correctAnswer: 0,
        explanation: "Keys uniquely identify list items and help React optimize rendering."
    },
    {
        id: 114,
        question: "Which hook is used to memoize a function?",
        options: ["useState", "useEffect", "useMemo", "useCallback"],
        correctAnswer: 3,
        explanation: "useCallback memoizes callback functions to prevent unnecessary recreation."
    },
    {
        id: 115,
        question: "What is the role of React.PureComponent?",
        options: [
            "It prevents all re-renders",
            "It implements a shallow comparison of props and state",
            "It makes components async",
            "It is the base class for all components"
        ],
        correctAnswer: 1,
        explanation: "PureComponent re-renders only when shallow comparisons of props or state change."
    },
    {
        id: 116,
        question: "Which of the following is NOT true about React fragments?",
        options: [
            "They can wrap multiple elements without extra nodes",
            "They can have keys",
            "They add extra nodes to the DOM",
            "They can be written with <> shorthand"
        ],
        correctAnswer: 2,
        explanation: "Fragments don’t add extra DOM nodes."
    },
    {
        id: 117,
        question: "Which lifecycle method is the best place for AJAX requests in class components?",
        options: ["componentDidMount", "componentWillMount", "render", "componentDidUpdate"],
        correctAnswer: 0,
        explanation: "AJAX requests are best placed in componentDidMount after the component mounts."
    },
    {
        id: 118,
        question: "What is the difference between props and state?",
        options: [
            "Props are immutable, state is mutable",
            "State is immutable, props are mutable",
            "Both are mutable",
            "Both are immutable"
        ],
        correctAnswer: 0,
        explanation: "Props are passed and immutable, while state is internal and mutable."
    },
    {
        id: 119,
        question: "Which hook can replace componentWillUnmount?",
        options: ["useEffect cleanup function", "useState", "useMemo", "useRef"],
        correctAnswer: 0,
        explanation: "The cleanup function in useEffect acts like componentWillUnmount."
    },
    {
        id: 120,
        question: "Which of these is a valid controlled component?",
        options: [
            "<input value={value} onChange={handleChange} />",
            "<input defaultValue='test' />",
            "<input />",
            "<input checked />"
        ],
        correctAnswer: 0,
        explanation: "Controlled components use state with onChange handlers."
    },
    {
        id: 121,
        question: "What is an uncontrolled component in React?",
        options: [
            "Input managed by React state",
            "Input managed by the DOM using refs",
            "Component with no props",
            "Component with no children"
        ],
        correctAnswer: 1,
        explanation: "Uncontrolled components store their own state in the DOM; you read values via refs."
    },
    {
        id: 122,
        question: "How do you prevent a form’s default submit in React?",
        options: [
            "return false in render",
            "e.preventDefault() in onSubmit handler",
            "Use <Form prevent>",
            "Call stopSubmit()"
        ],
        correctAnswer: 1,
        explanation: "Call e.preventDefault() inside the onSubmit handler to stop navigation."
    },
    {
        id: 123,
        question: "What does 'lifting state up' solve?",
        options: [
            "Prop drilling",
            "Duplicate state in siblings",
            "Routing issues",
            "Memoization bugs"
        ],
        correctAnswer: 1,
        explanation: "Move shared state to a common parent so siblings get a single source of truth."
    },
    {
        id: 124,
        question: "What should you pass as key when rendering lists?",
        options: [
            "Random Math.random()",
            "Stable unique id of item",
            "Array index always",
            "Parent key"
        ],
        correctAnswer: 1,
        explanation: "Use a stable unique id so React can track items across reorders."
    },
    {
        id: 125,
        question: "What does useEffect return?",
        options: [
            "State setter",
            "Cleanup function or nothing",
            "Promise",
            "DOM node"
        ],
        correctAnswer: 1,
        explanation: "Optionally return a cleanup function to run before re-runs and on unmount."
    },
    {
        id: 126,
        question: "When does a component re-render?",
        options: [
            "When props or state change",
            "Only on route change",
            "Every second",
            "Never after mount"
        ],
        correctAnswer: 0,
        explanation: "React re-renders when its state or props change."
    },
    {
        id: 127,
        question: "What is the dependency array in useEffect for?",
        options: [
            "Prop validation",
            "Controlling when effect runs",
            "Styling",
            "Ref assignment"
        ],
        correctAnswer: 1,
        explanation: "Dependencies tell React when to re-run the effect."
    },
    {
        id: 128,
        question: "Which hook stores mutable values that persist across renders without causing re-render?",
        options: ["useMemo", "useRef", "useState", "useEffect"],
        correctAnswer: 1,
        explanation: "useRef holds .current and changing it doesn’t trigger re-renders."
    },
    {
        id: 129,
        question: "What is React.memo used for?",
        options: [
            "Skip re-render if props are shallow-equal",
            "Create refs",
            "Manage context",
            "Fetch data"
        ],
        correctAnswer: 0,
        explanation: "React.memo memoizes functional components based on props."
    },
    {
        id: 130,
        question: "What does useCallback return?",
        options: [
            "A memoized function",
            "A memoized value",
            "A ref object",
            "A DOM node"
        ],
        correctAnswer: 0,
        explanation: "useCallback memoizes a function across renders based on dependencies."
    },
    {
        id: 131,
        question: "What does useMemo return?",
        options: [
            "A memoized value",
            "A memoized function",
            "A ref",
            "An effect cleanup"
        ],
        correctAnswer: 0,
        explanation: "useMemo caches the result of an expensive calculation."
    },
    {
        id: 132,
        question: "What is prop drilling?",
        options: [
            "Passing props through many layers to reach a child",
            "Using props inside CSS",
            "Drilling into the DOM",
            "Replacing context"
        ],
        correctAnswer: 0,
        explanation: "Context can reduce prop drilling by providing values directly."
    },
    {
        id: 133,
        question: "Which is true about setState/useState?",
        options: [
            "Updates are synchronous always",
            "Updates may be batched and applied asynchronously",
            "They mutate state directly",
            "They block rendering"
        ],
        correctAnswer: 1,
        explanation: "React may batch updates; treat state updates as async."
    },
    {
        id: 134,
        question: "How do you update state based on previous state safely?",
        options: [
            "setCount(count + 1)",
            "setCount(prev => prev + 1)",
            "count++ then setCount(count)",
            "Use ref"
        ],
        correctAnswer: 1,
        explanation: "Use the updater function form to avoid stale closures."
    },
    {
        id: 135,
        question: "React keys must be unique relative to:",
        options: ["The whole app", "Siblings in the list", "The page", "The server"],
        correctAnswer: 1,
        explanation: "Keys need only be unique among siblings in a given list."
    },
    {
        id: 136,
        question: "How to share data to deep children without props?",
        options: ["Redux only", "Context API", "Fragments", "Refs"],
        correctAnswer: 1,
        explanation: "Context API provides values to any descendant."
    },
    {
        id: 137,
        question: "What does React.StrictMode do in dev?",
        options: [
            "Stops rendering",
            "Adds extra checks and warnings",
            "Enables SSR",
            "Minifies code"
        ],
        correctAnswer: 1,
        explanation: "It highlights potential problems during development."
    },
    {
        id: 138,
        question: "What is the purpose of Suspense?",
        options: [
            "Handle async boundaries with fallbacks",
            "Test components",
            "Manage global state",
            "Style components"
        ],
        correctAnswer: 0,
        explanation: "Suspense shows fallback UI while code or data is loading at a boundary."
    },
    {
        id: 139,
        question: "React.lazy is used for:",
        options: [
            "Lazy loading components via dynamic import",
            "Delaying state updates",
            "Deferring effects",
            "Caching DOM nodes"
        ],
        correctAnswer: 0,
        explanation: "React.lazy(() => import('...')) performs code splitting."
    },
    {
        id: 140,
        question: "Which is true about controlled inputs?",
        options: [
            "Value stored in DOM",
            "Value controlled by React state",
            "No onChange needed",
            "Cannot be used with forms"
        ],
        correctAnswer: 1,
        explanation: "Controlled inputs derive value from state and update via onChange."
    },
    {
        id: 141,
        question: "What does componentDidMount correspond to with hooks?",
        options: [
            "useEffect(() => {}, [])",
            "useMemo(() => {}, [])",
            "useRef()",
            "useLayoutEffect() without deps"
        ],
        correctAnswer: 0,
        explanation: "An effect with [] runs after mount."
    },
    {
        id: 142,
        question: "Where do you perform cleanup like removing event listeners with hooks?",
        options: [
            "Inside useMemo",
            "Return function from useEffect",
            "In render",
            "In setState"
        ],
        correctAnswer: 1,
        explanation: "Return a cleanup function from useEffect."
    },
    {
        id: 143,
        question: "Portals allow:",
        options: [
            "Rendering into a different DOM subtree",
            "Server rendering only",
            "Global state",
            "Ref forwarding"
        ],
        correctAnswer: 0,
        explanation: "Portals render children into a DOM node outside the parent hierarchy."
    },
    {
        id: 144,
        question: "Error boundaries catch errors during:",
        options: [
            "Rendering and lifecycle of descendants",
            "Event handlers",
            "Network requests only",
            "Build step"
        ],
        correctAnswer: 0,
        explanation: "They catch render-time errors in child components."
    },
    {
        id: 145,
        question: "How to make a custom hook?",
        options: [
            "Any function starting with 'use' that uses hooks",
            "Use class methods",
            "Use Redux APIs",
            "Prefix with 'hook'"
        ],
        correctAnswer: 0,
        explanation: "Custom hooks are regular functions that call other hooks."
    },
    {
        id: 146,
        question: "Which hook to access a DOM node?",
        options: ["useRef", "useMemo", "useState", "useReducer"],
        correctAnswer: 0,
        explanation: "Attach the ref to the element; useRef().current points to the node."
    },
    {
        id: 147,
        question: "What is reconciliation?",
        options: [
            "Diffing old vs new virtual tree to update DOM",
            "Merging states",
            "Bundling code",
            "Testing components"
        ],
        correctAnswer: 0,
        explanation: "React computes minimal DOM mutations via reconciliation."
    },
    {
        id: 148,
        question: "Which improves performance for big lists?",
        options: [
            "Keys + windowing/virtualization",
            "More context providers",
            "Inline styles",
            "Using index as key always"
        ],
        correctAnswer: 0,
        explanation: "Virtualization renders only visible rows; keys aid diffing."
    },
    {
        id: 149,
        question: "What is the right place to fetch data with hooks?",
        options: [
            "useEffect",
            "useMemo",
            "render",
            "constructor"
        ],
        correctAnswer: 0,
        explanation: "Side effects like fetch go in useEffect."
    },
    {
        id: 150,
        question: "How do you avoid prop drilling for theme/user?",
        options: [
            "Context",
            "Refs",
            "Fragments",
            "Keys"
        ],
        correctAnswer: 0,
        explanation: "Provide values with Context to any descendant."
    },
    {
        id: 151,
        question: "What does useReducer return?",
        options: [
            "[state, dispatch]",
            "[dispatch, state]",
            "[reducer, state]",
            "[action, state]"
        ],
        correctAnswer: 0,
        explanation: "It returns current state and a dispatch function."
    },
    {
        id: 152,
        question: "Good use case for useReducer?",
        options: [
            "Simple boolean flag",
            "Complex state transitions",
            "Styling",
            "Mount effects"
        ],
        correctAnswer: 1,
        explanation: "Reducers shine with complex state logic."
    },
    {
        id: 153,
        question: "setState/useState merges objects automatically?",
        options: [
            "Yes, always deep merges",
            "Yes, shallow merges",
            "No, you must spread yourself",
            "Only for arrays"
        ],
        correctAnswer: 2,
        explanation: "In hooks, setState replaces; you must merge manually."
    },
    {
        id: 154,
        question: "Which is true about keys and array index?",
        options: [
            "Index is always fine",
            "Index can break identity if list changes",
            "Index improves performance always",
            "Index is required"
        ],
        correctAnswer: 1,
        explanation: "Use indexes only for static lists without reordering."
    },
    {
        id: 155,
        question: "What does ReactDOM.createPortal(child, container) do?",
        options: [
            "Creates a new root app",
            "Renders child into container outside parent",
            "Clones child",
            "Replaces Redux"
        ],
        correctAnswer: 1,
        explanation: "Portals render outside the parent hierarchy."
    },
    {
        id: 156,
        question: "How to memoize a computed value from props?",
        options: ["useMemo", "useEffect", "useRef", "useId"],
        correctAnswer: 0,
        explanation: "useMemo caches derived values based on dependencies."
    },
    {
        id: 157,
        question: "What is the purpose of useId?",
        options: [
            "Generate stable unique ids for accessibility",
            "Generate keys",
            "Generate JWT",
            "Generate CSS class"
        ],
        correctAnswer: 0,
        explanation: "useId creates stable ids for labeling form fields, etc."
    },
    {
        id: 158,
        question: "How to pass a ref through a component to a child DOM node?",
        options: [
            "useImperativeHandle",
            "forwardRef",
            "cloneElement",
            "memo"
        ],
        correctAnswer: 1,
        explanation: "forwardRef allows parent refs to reach inner DOM nodes."
    },
    {
        id: 159,
        question: "useImperativeHandle is used to:",
        options: [
            "Customize exposed instance value when using refs",
            "Create reducers",
            "Create contexts",
            "Suspend rendering"
        ],
        correctAnswer: 0,
        explanation: "It controls what is exposed via ref from a component."
    },
    {
        id: 160,
        question: "What is an Error Boundary implemented with?",
        options: [
            "Class component with componentDidCatch",
            "Functional component with useEffect",
            "Portal",
            "Reducer"
        ],
        correctAnswer: 0,
        explanation: "Error boundaries must be class components that implement componentDidCatch."
    },
    {
        id: 161,
        question: "How to render a list efficiently?",
        options: [
            "Map items and provide stable keys",
            "Loop in render without keys",
            "Use innerHTML",
            "Use index as key always"
        ],
        correctAnswer: 0,
        explanation: "Map with stable keys so React can diff efficiently."
    },
    {
        id: 162,
        question: "What is JSX key restriction?",
        options: [
            "key is a reserved prop and not accessible via props",
            "key must be number",
            "key must be global unique",
            "key must be ref"
        ],
        correctAnswer: 0,
        explanation: "key is used by React and isn’t available in child props."
    },
    {
        id: 163,
        question: "How to focus an input after mount?",
        options: [
            "useRef + useEffect to inputRef.current.focus()",
            "useMemo",
            "setState in render",
            "setTimeout in render"
        ],
        correctAnswer: 0,
        explanation: "Use a ref and focus inside an effect after mount."
    },
    {
        id: 164,
        question: "What is a fragment’s shorthand?",
        options: ["<F></F>", "<frag></frag>", "<></>", "<RFrag></RFrag>"],
        correctAnswer: 2,
        explanation: "Use <>...</> as a fragment shorthand."
    },
    {
        id: 165,
        question: "When does useLayoutEffect run?",
        options: [
            "After paint",
            "Synchronously after DOM mutations, before paint",
            "Before render",
            "Only on unmount"
        ],
        correctAnswer: 1,
        explanation: "It runs earlier than useEffect and can measure layout."
    },
    {
        id: 166,
        question: "How to avoid re-render when passing callbacks to children?",
        options: [
            "useCallback with proper deps",
            "Create function inline always",
            "Use index as key",
            "Use context"
        ],
        correctAnswer: 0,
        explanation: "Memoize callbacks so child props identity stays stable."
    },
    {
        id: 167,
        question: "Which hook helps expose imperative methods to parent via ref?",
        options: ["useId", "useImperativeHandle", "useReducer", "useMemo"],
        correctAnswer: 1,
        explanation: "useImperativeHandle customizes ref values from child."
    },
    {
        id: 168,
        question: "Which is true about React events?",
        options: [
            "They are native only",
            "They use SyntheticEvent wrapper",
            "They require jQuery",
            "They run in Node"
        ],
        correctAnswer: 1,
        explanation: "React normalizes events via SyntheticEvent for cross-browser support."
    },
    {
        id: 169,
        question: "How to stop event propagation in React?",
        options: [
            "e.stopPropagation()",
            "e.cancel()",
            "return false",
            "event.block()"
        ],
        correctAnswer: 0,
        explanation: "Use stopPropagation to prevent bubbling."
    },
    {
        id: 170,
        question: "What does dangerouslySetInnerHTML do?",
        options: [
            "Injects HTML string into DOM",
            "Escapes HTML",
            "Validates HTML",
            "Converts HTML to JSX"
        ],
        correctAnswer: 0,
        explanation: "It sets raw HTML—use with caution."
    },
    {
        id: 171,
        question: "What does key help React with?",
        options: [
            "Finding which items changed/added/removed",
            "Styling components",
            "Bundling code",
            "Fetching data"
        ],
        correctAnswer: 0,
        explanation: "Keys guide reconciliation for lists."
    },
    {
        id: 172,
        question: "How to conditionally render in JSX?",
        options: [
            "Use if statements inside JSX",
            "Use expressions like condition && <A/>",
            "Use SQL",
            "Use return false in render"
        ],
        correctAnswer: 1,
        explanation: "JSX supports expressions; ternary or && is common."
    },
    {
        id: 173,
        question: "What is a render prop?",
        options: [
            "Prop whose value is a function returning UI",
            "Prop that renders HTML",
            "Prop for styling",
            "Prop for refs"
        ],
        correctAnswer: 0,
        explanation: "Render props share logic by passing functions."
    },
    {
        id: 174,
        question: "Why avoid inline object/array props to memoized children?",
        options: [
            "They’re slow to type",
            "They create new references each render",
            "They break CSS",
            "They disable effects"
        ],
        correctAnswer: 1,
        explanation: "New identities cause unnecessary re-renders."
    },
    {
        id: 175,
        question: "How to update state based on previous array state?",
        options: [
            "setItems([...items, x])",
            "items.push(x)",
            "items.add(x)",
            "setItems(items)"
        ],
        correctAnswer: 0,
        explanation: "Never mutate; create a new array with spread."
    },
    {
        id: 176,
        question: "How to handle checkbox controlled input?",
        options: [
            "value prop only",
            "checked prop with onChange",
            "selected prop",
            "innerHTML"
        ],
        correctAnswer: 1,
        explanation: "Use checked and onChange for booleans."
    },
    {
        id: 177,
        question: "What is hydration?",
        options: [
            "Attaching listeners to server-rendered markup",
            "Re-rendering from scratch",
            "Compressing HTML",
            "Lazy loading styles"
        ],
        correctAnswer: 0,
        explanation: "Hydration makes SSR markup interactive on the client."
    },
    {
        id: 178,
        question: "How to avoid stale state inside setInterval in a component?",
        options: [
            "Use ref to hold latest value or include state in deps",
            "Use CSS",
            "Use index keys",
            "Call setState directly"
        ],
        correctAnswer: 0,
        explanation: "Refs or proper dependencies prevent stale closures."
    },
    {
        id: 179,
        question: "Which improves first load bundle size?",
        options: [
            "Code splitting and lazy",
            "Inline all code",
            "Disable cache",
            "Use bigger images"
        ],
        correctAnswer: 0,
        explanation: "Split code and lazy load non-critical parts."
    },
    {
        id: 180,
        question: "Which hook is best to store an interval id without re-renders?",
        options: ["useState", "useMemo", "useRef", "useCallback"],
        correctAnswer: 2,
        explanation: "Store mutable ids in refs."
    },
    {
        id: 181,
        question: "How to pass data from child to parent?",
        options: [
            "Direct parent state access",
            "Call a callback passed from parent",
            "Use props backwards",
            "Use key"
        ],
        correctAnswer: 1,
        explanation: "Parent passes a function; child invokes it with data."
    },
    {
        id: 182,
        question: "What does ReactDOM.createRoot(container).render(<App />) do?",
        options: [
            "Creates legacy root",
            "Creates concurrent root and renders",
            "Performs SSR",
            "Creates portal"
        ],
        correctAnswer: 1,
        explanation: "React 18 concurrent root API."
    },
    {
        id: 183,
        question: "Which is true about propTypes?",
        options: [
            "Compile-time type checking",
            "Runtime prop type checking in dev",
            "Replaces TypeScript",
            "Required in production"
        ],
        correctAnswer: 1,
        explanation: "PropTypes validate at runtime mainly in development."
    },
    {
        id: 184,
        question: "How to set default props for a function component?",
        options: [
            "Component.defaultProps = { ... }",
            "Use defaults in destructuring",
            "Both are possible",
            "Not possible"
        ],
        correctAnswer: 2,
        explanation: "You can assign defaultProps or use parameter defaults."
    },
    {
        id: 185,
        question: "How do fragments help performance?",
        options: [
            "They skip reconciliation",
            "They avoid extra wrapper DOM nodes",
            "They memoize automatically",
            "They lazy-load children"
        ],
        correctAnswer: 1,
        explanation: "Fragments don’t add nodes, keeping DOM light."
    },
    {
        id: 186,
        question: "Why avoid mutating props?",
        options: [
            "Props are read-only inputs",
            "It speeds up renders",
            "It enables SSR",
            "It creates keys"
        ],
        correctAnswer: 0,
        explanation: "Props should never be changed by the receiving component."
    },
    {
        id: 187,
        question: "How to derive state from props in function components?",
        options: [
            "Directly in render",
            "Compute inside render or useMemo; avoid duplicating derived state",
            "Use constructor",
            "Use componentWillReceiveProps"
        ],
        correctAnswer: 1,
        explanation: "Prefer computing from props; don’t duplicate unless necessary."
    },
    {
        id: 188,
        question: "What is the main cause of infinite re-render with useEffect?",
        options: [
            "Setting state inside effect without proper deps",
            "Using fragments",
            "Using keys",
            "Using CSS modules"
        ],
        correctAnswer: 0,
        explanation: "If effect sets state and depends on that state, it loops."
    },
    {
        id: 189,
        question: "How to avoid re-render when state didn’t change?",
        options: [
            "Return same state object/value",
            "Always set new object",
            "Call forceUpdate",
            "Use keys"
        ],
        correctAnswer: 0,
        explanation: "React batches and skips updates if the next state is strictly equal."
    },
    {
        id: 190,
        question: "What is the correct way to update nested state immutably?",
        options: [
            "Mutate nested object",
            "Use spread/structured cloning to create new objects",
            "Push into array",
            "Assign to this.state"
        ],
        correctAnswer: 1,
        explanation: "Create new copies for each changed level."
    },
    {
        id: 191,
        question: "What’s a good practice for expensive lists rendering?",
        options: [
            "React.memo rows + useCallback handlers",
            "Inline new handlers each render",
            "Use index keys",
            "Use innerHTML"
        ],
        correctAnswer: 0,
        explanation: "Memoized rows and stable handler identities reduce re-renders."
    },
    {
        id: 192,
        question: "What is an effect cleanup used for?",
        options: [
            "Resetting props",
            "Cancel timers/subscriptions and remove listeners",
            "Recomputing memo",
            "Changing keys"
        ],
        correctAnswer: 1,
        explanation: "Cleanup prevents leaks when dependencies change or component unmounts."
    },
    {
        id: 193,
        question: "How to pass multiple children without wrapper div?",
        options: ["Portals", "Fragments", "Refs", "Context"],
        correctAnswer: 1,
        explanation: "Fragments group children without extra DOM."
    },
    {
        id: 194,
        question: "Which statement about context is true?",
        options: [
            "It replaces all props",
            "It’s global state for everything",
            "It’s for passing values without prop drilling",
            "It’s only for themes"
        ],
        correctAnswer: 2,
        explanation: "Context is a targeted tool to avoid drilling."
    },
    {
        id: 195,
        question: "How to test a component that uses hooks?",
        options: [
            "Using React Testing Library or Enzyme",
            "Hooks can’t be tested",
            "Only snapshot tests",
            "Only E2E tests"
        ],
        correctAnswer: 0,
        explanation: "Use RTL/Enzyme with act and fireEvent/user interactions."
    },
    {
        id: 196,
        question: "How to optimize re-renders of a list with checkboxes?",
        options: [
            "Memoize row components and callbacks",
            "Use inline objects for props",
            "Remove keys",
            "Use index keys"
        ],
        correctAnswer: 0,
        explanation: "Memo + stable props keeps unaffected rows from re-rendering."
    },
    {
        id: 197,
        question: "Why should you avoid deriving state that can be computed from props?",
        options: [
            "It’s slower",
            "It can get out of sync and cause bugs",
            "It breaks JSX",
            "It disables effects"
        ],
        correctAnswer: 1,
        explanation: "Keep a single source of truth; compute when needed."
    },
    {
        id: 198,
        question: "How to ensure a child component only re-renders when needed?",
        options: [
            "Wrap in React.memo and pass stable props",
            "Always use context",
            "Use index keys",
            "Use innerHTML"
        ],
        correctAnswer: 0,
        explanation: "Memo + stable identities reduces unnecessary updates."
    },
    {
        id: 199,
        question: "What’s the best way to handle debounced input searching?",
        options: [
            "Block render until fetch completes",
            "useEffect with debounce logic or a debounced callback",
            "setInterval every 10ms",
            "Mutate DOM directly"
        ],
        correctAnswer: 1,
        explanation: "Debounce user input (via timer/ref) before firing fetch to limit calls."
    },

    {
        id: 200,
        question: "What is the main purpose of React.memo?",
        options: [
            "To create stateful components",
            "To memoize functional components and prevent re-renders",
            "To fetch APIs automatically",
            "To manage Redux state"
        ],
        correctAnswer: 1,
        explanation: "React.memo is a higher-order component that memoizes functional components."
    },
    {
        id: 201,
        question: "Which hook lets you reference the previous value of a prop or state?",
        options: ["usePrevious", "useRef", "useHistory", "useSnapshot"],
        correctAnswer: 1,
        explanation: "useRef can be used to store the previous value across renders."
    },
    {
        id: 202,
        question: "What is the purpose of useDebugValue?",
        options: ["Show custom labels in React DevTools", "Log to console", "Trace Redux actions", "Change state"],
        correctAnswer: 0,
        explanation: "useDebugValue lets custom hooks display a label in React DevTools for debugging."
    },
    {
        id: 203,
        question: "Which operator is commonly used to conditionally render JSX when a value might be falsy?",
        options: ["&&", "??", "||", "?: (ternary)"],
        correctAnswer: 0,
        explanation: "Using condition && <Component /> renders Component only if condition is truthy."
    },
    {
        id: 204,
        question: "What does React.memo do when provided a second argument (areEqual)?",
        options: ["Forces re-render", "Uses custom comparison of props to skip re-render", "Removes component", "Creates a new context"],
        correctAnswer: 1,
        explanation: "The second argument lets you provide a custom comparison function to control re-renders."
    },
    {
        id: 205,
        question: "Which hook would you use to read and write layout measurements synchronously?",
        options: ["useEffect", "useLayoutEffect", "useMemo", "useRef"],
        correctAnswer: 1,
        explanation: "useLayoutEffect runs before the browser paints, making it suitable for layout measurements."
    },
    {
        id: 206,
        question: "In React, what is meant by 'declarative' UI?",
        options: ["You describe what the UI should look like for a given state", "You imperatively manipulate the DOM", "You write SQL queries", "You use CSS only"],
        correctAnswer: 0,
        explanation: "Declarative UI means describing the intended UI for a given state; React handles updates."
    },
    {
        id: 207,
        question: "Which hook can help avoid expensive recalculations when dependencies haven't changed?",
        options: ["useEffect", "useCallback", "useMemo", "useRef"],
        correctAnswer: 2,
        explanation: "useMemo returns a memoized value and avoids recalculation when deps are unchanged."
    },
    {
        id: 208,
        question: "What tool is commonly used to create a new React project quickly?",
        options: ["create-react-app", "react-new", "npm create app", "react-cli-old"],
        correctAnswer: 0,
        explanation: "create-react-app (CRA) scaffolds a React project with sensible defaults."
    },
    {
        id: 209,
        question: "Which of the following improves perceived performance for images and assets?",
        options: ["Code splitting", "Lazy loading images", "Inlining all assets", "Using large images always"],
        correctAnswer: 1,
        explanation: "Lazy loading images defers loading offscreen images, improving perceived load time."
    },
    {
        id: 210,
        question: "What is the best practice for passing functions to deeply nested children?",
        options: ["Pass via props down multiple levels", "Use Context to provide the function", "Use refs extensively", "Use DOM events"],
        correctAnswer: 1,
        explanation: "Context avoids prop drilling by making values (including functions) available to descendants."
    },
    {
        id: 211,
        question: "Which command installs a package and saves it to package.json using npm?",
        options: ["npm install package --save", "npm add package", "npm get package", "npm make package"],
        correctAnswer: 0,
        explanation: "npm install <package> --save adds the package to dependencies in package.json (npm now saves by default)."
    },
    {
        id: 212,
        question: "Which tool often replaces Babel + Webpack for faster builds in modern React apps?",
        options: ["Parcel", "esbuild or Vite", "Grunt", "RequireJS"],
        correctAnswer: 1,
        explanation: "esbuild and Vite are newer tools focused on faster bundling and dev experience."
    },
    {
        id: 213,
        question: "What is the purpose of React DevTools?",
        options: ["Inspect component hierarchy and props/state", "Minify code", "Compile app", "Manage databases"],
        correctAnswer: 0,
        explanation: "React DevTools helps inspect React tree, props, state, hooks, and more in the browser."
    },
    {
        id: 214,
        question: "Which pattern reduces prop drilling and provides a single source of data for many components?",
        options: ["Context API", "Passing props deeper", "Fragments", "Refs"],
        correctAnswer: 0,
        explanation: "Context allows centralizing data and access without passing props through many layers."
    },
    {
        id: 215,
        question: "What does SSR (Server-Side Rendering) improve for web apps?",
        options: ["SEO and initial page load time", "Local caching only", "CSS rendering", "Client-only routing"],
        correctAnswer: 0,
        explanation: "SSR renders HTML on server which helps SEO and faster first paint for users."
    },
    {
        id: 216,
        question: "Which method should you use to cancel an in-flight async request inside useEffect cleanup?",
        options: ["AbortController", "window.cancel", "clearFetch()", "Use stopFetch()"],
        correctAnswer: 0,
        explanation: "AbortController can cancel fetch requests; call controller.abort() in cleanup."
    },
    {
        id: 217,
        question: "Which hook would you use to memoize event handlers so child components don’t re-render unnecessarily?",
        options: ["useMemo", "useCallback", "useRef", "useEffect"],
        correctAnswer: 1,
        explanation: "useCallback returns a memoized function reference dependent on specified dependencies."
    },
    {
        id: 218,
        question: "What is the main risk of using index as a key in lists that change order?",
        options: ["Loss of component state and incorrect DOM updates", "Better performance", "Simpler code", "More styles applied"],
        correctAnswer: 0,
        explanation: "Using index can cause mismatched element identities when items reorder, losing state."
    },
    {
        id: 219,
        question: "Which approach is recommended for styling React components in large apps?",
        options: ["Global CSS only", "CSS modules, styled-components, or utility CSS", "Inline styles everywhere", "No CSS required"],
        correctAnswer: 1,
        explanation: "Scoped approaches like CSS modules or CSS-in-JS work well to avoid naming collisions and improve maintainability."
    },
    {
        id: 220,
        question: "Which React feature helps split code so users only download what's needed?",
        options: ["Code splitting with React.lazy and dynamic import()", "Using larger bundles", "Server-only rendering", "Deep cloning"],
        correctAnswer: 0,
        explanation: "Code splitting isolates parts of the app so they can be loaded on demand."
    },
    {
        id: 221,
        question: "Which is the correct way to forward refs from a parent to a functional child component?",
        options: ["Use forwardRef", "Use React.cloneElement", "Use memo", "Use useReducer"],
        correctAnswer: 0,
        explanation: "forwardRef allows passing a ref through a component to one of its children."
    },
    {
        id: 222,
        question: "When should you use useLayoutEffect instead of useEffect?",
        options: ["When you need to measure DOM and synchronously apply changes before paint", "For network requests", "For logging only", "Never use it"],
        correctAnswer: 0,
        explanation: "useLayoutEffect runs earlier and is useful for reading layout and synchronously making DOM changes."
    },
    {
        id: 223,
        question: "What is a common sign of a memory leak in React components?",
        options: ["Timely cleanup of event listeners", "Uncleared timers or subscriptions after unmount", "Using context", "Using refs"],
        correctAnswer: 1,
        explanation: "Not removing listeners or timers on unmount leads to memory leaks when components are repeatedly mounted/unmounted."
    },
    {
        id: 224,
        question: "What does React's Concurrent Mode aim to improve?",
        options: ["Ability to interrupt and prioritize rendering", "Speed of CSS", "Networking only", "Database access"],
        correctAnswer: 0,
        explanation: "Concurrent features let React pause, resume and prioritize rendering for better responsiveness."
    },
    {
        id: 225,
        question: "Which library is commonly used for form handling in React with validation?",
        options: ["React Hook Form or Formik", "Redux Toolkit", "Express", "Axios"],
        correctAnswer: 0,
        explanation: "Libraries like React Hook Form and Formik simplify form state and validation handling."
    },
    {
        id: 226,
        question: "What should you do when an effect depends on props or state?",
        options: ["Include them in the dependency array", "Exclude to make it run once", "Put them in comments", "Use setTimeout only"],
        correctAnswer: 0,
        explanation: "List all dependencies so React can re-run the effect correctly when values change."
    },
    {
        id: 227,
        question: "Which testing library encourages testing behaviour over implementation detail in React?",
        options: ["React Testing Library", "Enzyme shallow only", "Mocha DOM", "JSDOM only"],
        correctAnswer: 0,
        explanation: "React Testing Library focuses on user interactions and visible output, not internals."
    },
    {
        id: 228,
        question: "How can you avoid unnecessary re-renders when passing objects as props?",
        options: ["Memoize objects with useMemo or define them outside render", "Recreate objects every render", "Use inline objects only", "Remove keys"],
        correctAnswer: 0,
        explanation: "Creating stable object references via useMemo avoids prop identity changes that trigger re-renders."
    },
    {
        id: 229,
        question: "Which of these is a benefit of server-side rendering (SSR)?",
        options: ["Better SEO and faster time-to-first-paint", "Auto-scaling servers", "No JavaScript needed on client", "No bundling required"],
        correctAnswer: 0,
        explanation: "SSR provides pre-rendered HTML, improving SEO and first load perception."
    },
    {
        id: 230,
        question: "When using useEffect, which pattern helps to avoid setting state on unmounted components?",
        options: ["Use a mounted flag and check before setting state", "Always set state", "Remove dependencies", "Use console.log only"],
        correctAnswer: 0,
        explanation: "Setting a flag or aborting async operations avoids calling setState after unmount."
    },
    {
        id: 231,
        question: "Which hook returns a stable id for accessibility attributes?",
        options: ["useId", "useRef", "useState", "useMemo"],
        correctAnswer: 0,
        explanation: "useId generates stable IDs that avoid hydration mismatches for SSR."
    },
    {
        id: 232,
        question: "Which technique reduces the number of components re-rendered when a large state object changes?",
        options: ["Split state into smaller pieces or use useReducer and localize state", "Keep all state in one object always", "Use global variables", "Use document.write"],
        correctAnswer: 0,
        explanation: "Localizing state to the smallest component scope prevents unnecessary re-renders."
    },
    {
        id: 233,
        question: "What does a custom hook return typically?",
        options: ["A React element", "Value(s) and/or functions related to shared behavior", "Only JSX", "Only Promises"],
        correctAnswer: 1,
        explanation: "Custom hooks encapsulate reusable logic and return values, state, or helper functions."
    },
    {
        id: 234,
        question: "Which API can be used to persist client-side data without server calls?",
        options: ["localStorage or IndexedDB", "express", "Redux only", "React Router"],
        correctAnswer: 0,
        explanation: "localStorage and IndexedDB provide client-side persistent storage options."
    },
    {
        id: 235,
        question: "Which is a good reason to choose useReducer over multiple useState calls?",
        options: ["When state transitions are complex and related", "When state is atomic", "When you want global styles", "When components are class-based"],
        correctAnswer: 0,
        explanation: "Reducers centralize state update logic when state relationships are complex."
    },
    {
        id: 236,
        question: "How can you lazy-load routes in a React app?",
        options: ["Use React.lazy and Suspense around route components", "Import all routes at startup", "Use inline script tags", "Use jQuery load"],
        correctAnswer: 0,
        explanation: "React.lazy combined with Suspense helps code-split routes for on-demand loading."
    },
    {
        id: 237,
        question: "Which approach avoids unnecessary renders when passing many props to deep children?",
        options: ["Use Context for selected values and memoize", "Pass everything via props", "Use global variables on window", "Use JSON.stringify for props"],
        correctAnswer: 0,
        explanation: "Context + memo reduces prop drilling while keeping prop identities stable."
    },
    {
        id: 238,
        question: "What is the main advantage of controlled components in forms?",
        options: ["Single source of truth in React state", "Faster DOM updates always", "No need for onChange", "They are server-only"],
        correctAnswer: 0,
        explanation: "Controlled inputs store values in state enabling validation and controlled updates."
    },
    {
        id: 239,
        question: "Which technique helps optimize rendering of very long lists?",
        options: ["Windowing/virtualization (e.g., react-window)", "Rendering all items at once", "Using more refs", "Disabling keys"],
        correctAnswer: 0,
        explanation: "Virtualization renders only visible items to reduce DOM node count and improve speed."
    },
    {
        id: 240,
        question: "What is the typical cause of a memory leak in a React app?",
        options: ["Not cleaning up subscriptions, timers, or listeners on unmount", "Using fragments", "Using keys", "Using useState"],
        correctAnswer: 0,
        explanation: "Uncleaned side-effects can hold references preventing garbage collection."
    },
    {
        id: 241,
        question: "Which tool helps visualize bundle size and find large dependencies?",
        options: ["webpack-bundle-analyzer", "React DevTools", "npm audit", "eslint"],
        correctAnswer: 0,
        explanation: "Bundle analyzers inspect the build output to spot large modules for optimization."
    },
    {
        id: 242,
        question: "Which hook would you use to keep a value stable across renders without triggering re-renders?",
        options: ["useState", "useRef", "useEffect", "useMemo"],
        correctAnswer: 1,
        explanation: "useRef stores mutable values (ref.current) that don't cause re-renders."
    },
    {
        id: 243,
        question: "What is the best way to debounce a search input in React?",
        options: ["Use a debounced callback (via lodash or custom timer) in useEffect", "Call API on every keystroke", "Use synchronous loops", "Use CSS animations"],
        correctAnswer: 0,
        explanation: "Debouncing delays the API call until input stabilizes, reducing requests."
    },
    {
        id: 244,
        question: "Which statement about React keys is correct?",
        options: ["Keys should be stable, predictable, and unique among siblings", "Keys must be global UUIDs", "Keys are available via props.key", "Keys always improve performance drastically"],
        correctAnswer: 0,
        explanation: "Stable keys help React match elements between renders; key is not passed as a prop."
    },
    {
        id: 245,
        question: "Which of these helps avoid hydration mismatch errors with SSR?",
        options: ["Ensure deterministic render output and stable ids (useId)", "Use random values in render", "Use Math.random() for keys", "Render client-only content during SSR"],
        correctAnswer: 0,
        explanation: "Stable markup and ids ensure server- and client-side render match to avoid mismatches."
    },
    {
        id: 246,
        question: "What pattern lets parent imperatively call methods on a child component?",
        options: ["useImperativeHandle with forwardRef", "useContext only", "useMemo", "useLayoutEffect"],
        correctAnswer: 0,
        explanation: "useImperativeHandle customizes the instance value exposed to parent refs."
    },
    {
        id: 247,
        question: "Which hook is ideal for subscribing to external stores or events and cleaning up?",
        options: ["useEffect with cleanup", "useMemo", "useRef", "useContext"],
        correctAnswer: 0,
        explanation: "useEffect's cleanup function is designed for subscribing/unsubscribing logic."
    },
    {
        id: 248,
        question: "What is a good strategy for code-splitting components used rarely?",
        options: ["Lazy-load them with React.lazy", "Bundle them in main chunk", "Inline them in index.html", "Load them via eval()"],
        correctAnswer: 0,
        explanation: "Lazy-loading reduces initial bundle size by loading rarely used components on demand."
    },
    {
        id: 249,
        question: "Which of these can cause useEffect to run infinitely?",
        options: ["Adding a changing state setter without proper dependencies", "Empty dependency array", "Using useRef only", "Using memo"],
        correctAnswer: 0,
        explanation: "If the effect updates a dependency that’s listed, it can trigger repeatedly unless handled carefully."
    },
    {
        id: 250,
        question: "Which React API helps build custom forms with complex validation easily?",
        options: ["React Hook Form or Formik", "React Router", "useMemo", "ReactDOM.hydrate"],
        correctAnswer: 0,
        explanation: "Form libraries offer abstractions for form state, validation, and performance."
    },
    {
        id: 251,
        question: "Which method in a class component is suitable for performance optimizations?",
        options: ["shouldComponentUpdate", "componentDidMount", "render", "componentWillUnmount"],
        correctAnswer: 0,
        explanation: "shouldComponentUpdate can prevent unnecessary re-renders based on props/state changes."
    },
    {
        id: 252,
        question: "Which hook is commonly used with useReducer to avoid re-creating reducer functions?",
        options: ["useCallback", "useState", "useRef", "useEffect"],
        correctAnswer: 0,
        explanation: "Memoizing action creators or handlers with useCallback can help keep references stable."
    },
    {
        id: 253,
        question: "What is the advantage of using TypeScript with React?",
        options: ["Static type-checking for props and state", "Slower builds", "No need for tests", "Automatic styling"],
        correctAnswer: 0,
        explanation: "TypeScript adds compile-time checks improving reliability and developer experience."
    },
    {
        id: 254,
        question: "Which approach helps avoid prop drilling for theme/colors across an app?",
        options: ["Use Context API for theme values", "Put theme values in every component", "Use global variables on window", "Use refs"],
        correctAnswer: 0,
        explanation: "Context provides theme values to any descendant component without prop passing."
    },
    {
        id: 255,
        question: "How do you measure performance of a particular React component render?",
        options: ["Use React Profiler in DevTools", "Use alerts", "console.log only", "Use CSS counters"],
        correctAnswer: 0,
        explanation: "React Profiler collects render timings to help identify slow components."
    },
    {
        id: 256,
        question: "Which of these is true about useEffect's dependency array?",
        options: ["It should include all values referenced inside the effect", "It can include arbitrary expressions", "It is optional but meaningless", "It must be empty"],
        correctAnswer: 0,
        explanation: "Including all referenced values ensures effects run predictably when dependencies change."
    },
    {
        id: 257,
        question: "Which hook can help persist state between reloads if combined with localStorage?",
        options: ["useState with effect to sync to localStorage", "useRef only", "useCallback", "useId"],
        correctAnswer: 0,
        explanation: "Save state to localStorage in an effect and initialize from it to persist across reloads."
    },
    {
        id: 258,
        question: "Which React API would you use to render content into a DOM node outside the parent?",
        options: ["createPortal", "hydrate", "createRoot", "cloneElement"],
        correctAnswer: 0,
        explanation: "createPortal renders children into any DOM node, useful for modals and overlays."
    },
    {
        id: 259,
        question: "Which practice helps reduce bundle size when using large libraries?",
        options: ["Use tree-shaking and import only needed modules", "Import entire library always", "Use inline scripts", "Avoid code splitting"],
        correctAnswer: 0,
        explanation: "Tree-shaking and selective imports help exclude unused code from bundles."
    },
    {
        id: 260,
        question: "Why use keys when mapping arrays to JSX elements?",
        options: ["So React can track order and identity of elements", "To style elements", "To store state", "To attach events"],
        correctAnswer: 0,
        explanation: "Keys enable efficient reconciliation by identifying which items changed."
    },
    {
        id: 261,
        question: "Which approach handles optimistic UI updates (showing changes before server confirms)?",
        options: ["Update local state immediately, then revert if server fails", "Always wait for server", "Use setTimeout only", "Use CSS transitions"],
        correctAnswer: 0,
        explanation: "Optimistic updates improve responsiveness by reflecting user changes instantly and handling failures."
    },
    {
        id: 262,
        question: "Which hook returns a tuple [state, dispatch] similar to Redux?",
        options: ["useReducer", "useState", "useRef", "useMemo"],
        correctAnswer: 0,
        explanation: "useReducer returns state and a dispatch function for reducer-driven updates."
    },
    {
        id: 263,
        question: "How can you make a component render only once and never update?",
        options: ["Wrap it in React.memo and ensure props never change", "Use useState with empty deps", "Return false in render", "Use setInterval"],
        correctAnswer: 0,
        explanation: "Memoizing plus stable props prevents re-renders; truly static render is rare but achievable this way."
    },
    {
        id: 264,
        question: "Which pattern helps you test components without relying on implementation details?",
        options: ["Test user-facing behavior with React Testing Library", "Test internals only", "Test private methods directly", "Use snapshot only"],
        correctAnswer: 0,
        explanation: "Behavioral tests emulate user interactions and verify outputs rather than internal implementation."
    },
    {
        id: 265,
        question: "How do you ensure accessibility for form inputs?",
        options: ["Use label elements tied to inputs with htmlFor and ids", "Rely on placeholder text", "Use random ids", "Avoid labels"],
        correctAnswer: 0,
        explanation: "Proper labels and IDs improve accessibility for screen readers and keyboard navigation."
    },
    {
        id: 266,
        question: "Which method prevents a synthetic event’s default action in React?",
        options: ["e.preventDefault()", "return false", "e.block()", "prevent()"],
        correctAnswer: 0,
        explanation: "Call e.preventDefault() in event handlers to stop default browser behavior."
    },
    {
        id: 267,
        question: "What is a recommended way to handle global app state?",
        options: ["Use Context or a state management library (Redux/MobX/RTK) depending on complexity", "Always use only useState", "Use localStorage for all state", "Use fragments"],
        correctAnswer: 0,
        explanation: "Context or dedicated libraries provide predictable patterns for global state."
    },
    {
        id: 268,
        question: "Which attribute prevents React from escaping HTML when inserting raw HTML?",
        options: ["dangerouslySetInnerHTML", "rawHTML", "unsafeHTML", "setInnerHTML"],
        correctAnswer: 0,
        explanation: "dangerouslySetInnerHTML injects raw HTML; it must be used carefully to avoid XSS."
    },
    {
        id: 269,
        question: "Which approach is best for handling large forms efficiently?",
        options: ["Use form libraries (e.g., React Hook Form) that minimize re-renders", "Create many controlled inputs with useState each", "Use global variables", "Use inline styles"],
        correctAnswer: 0,
        explanation: "Form libraries optimize rendering and validation for large forms."
    },
    {
        id: 270,
        question: "What is the advantage of bundlers supporting tree shaking?",
        options: ["Removes unused code to reduce bundle size", "Increases runtime errors", "Removes CSS", "Disables source maps"],
        correctAnswer: 0,
        explanation: "Tree shaking eliminates dead code resulting in smaller production bundles."
    },
    {
        id: 271,
        question: "Which design pattern helps separate data fetching logic from UI?",
        options: ["Container-presentational/components or hooks for data fetching", "Inline fetching in render", "Static HTML only", "Using global variables"],
        correctAnswer: 0,
        explanation: "Separating data logic (containers/hooks) from presentational components improves reuse and testing."
    },
    {
        id: 272,
        question: "Which hook is suitable to create a stable event listener that always references latest state?",
        options: ["useRef to hold latest value + effect to attach listener", "useMemo only", "useReducer", "useId"],
        correctAnswer: 0,
        explanation: "Ref holds latest values while the listener reads ref.current to avoid stale closures."
    },
    {
        id: 273,
        question: "Which statement about controlled vs uncontrolled components is true?",
        options: ["Controlled components are driven by React state; uncontrolled rely on DOM", "Uncontrolled are always better", "Controlled never need onChange", "Uncontrolled are identical to controlled"],
        correctAnswer: 0,
        explanation: "Controlled components keep input state in React, enabling validation and control."
    },
    {
        id: 274,
        question: "Which practice helps secure a React app from XSS when rendering user content?",
        options: ["Sanitize user HTML before using dangerouslySetInnerHTML", "Use dangerouslySetInnerHTML without checks", "Disable CORS", "Use inline scripts"],
        correctAnswer: 0,
        explanation: "Sanitizing input prevents malicious scripts from being injected into DOM."
    },
    {
        id: 275,
        question: "Which approach is best for making reusable UI components?",
        options: ["Keep them small, focused, and accept props for configuration", "Make them large with many responsibilities", "Hard-code values inside components", "Use global variables"],
        correctAnswer: 0,
        explanation: "Small, configurable components are easier to reuse and test."
    },
    {
        id: 276,
        question: "Which hook helps you avoid creating functions inside render that change identity each time?",
        options: ["useCallback", "useMemo", "useRef", "useState"],
        correctAnswer: 0,
        explanation: "useCallback memoizes functions so their identity is stable across renders."
    },
    {
        id: 277,
        question: "Which approach improves accessibility for dynamic content updates?",
        options: ["Use ARIA live regions for announcements", "Hide content with CSS", "Use keyboard-only events", "Use random IDs"],
        correctAnswer: 0,
        explanation: "ARIA live regions notify assistive tech of content changes for dynamic UIs."
    },
    {
        id: 278,
        question: "What is an effective strategy for handling API errors in React?",
        options: ["Show error UI and allow retry, keep stable state", "Ignore errors silently", "Crash the app", "Reload the whole page always"],
        correctAnswer: 0,
        explanation: "User-friendly error handling with retry options improves UX."
    },
    {
        id: 279,
        question: "Which technique helps keep component props stable when passing config objects?",
        options: ["Memoize config with useMemo", "Create new object inline each render", "Use index keys", "Use random values"],
        correctAnswer: 0,
        explanation: "useMemo ensures object references stay stable unless dependencies change."
    },
    {
        id: 280,
        question: "Which of these is a sign that you might need to split a component into smaller ones?",
        options: ["Component handles many responsibilities and has complex render logic", "Component is small and focused", "It uses only one prop", "It has no styles"],
        correctAnswer: 0,
        explanation: "Splitting helps readability, testing, and reusability when components grow complex."
    },
    {
        id: 281,
        question: "What does it mean when React batches updates?",
        options: ["Multiple state updates are grouped to reduce re-renders", "Updates are never applied", "DOM is rebuilt each time", "State is not updated"],
        correctAnswer: 0,
        explanation: "Batching aggregates updates to improve performance by reducing intermediate renders."
    },
    {
        id: 282,
        question: "Which pattern helps avoid re-creating functions passed as props to pure children?",
        options: ["useCallback", "useEffect cleanup", "useId", "useRef only"],
        correctAnswer: 0,
        explanation: "useCallback returns a memoized function so child props identity stays stable."
    },
    {
        id: 283,
        question: "How can you measure the real user experience (RUM) in a React app?",
        options: ["Use performance APIs and analytics tooling to track metrics like LCP/TTI", "Use console.time only", "Use alert boxes", "Use CSS counters"],
        correctAnswer: 0,
        explanation: "RUM uses browser performance APIs and analytics to measure real-world load and responsiveness."
    },
    {
        id: 284,
        question: "What’s the correct way to set multiple properties of an object in state immutably?",
        options: ["Use spread: setState(prev => ({...prev, prop: newVal}))", "Mutate prev and setState(prev)", "Use push", "Assign directly to this.state"],
        correctAnswer: 0,
        explanation: "Use object spread to create a new object with updated properties; don't mutate original state."
    },
    {
        id: 285,
        question: "Which statement about propTypes is true?",
        options: ["They provide runtime type checking for props in development", "They are enforced at compile time", "They are identical to TypeScript", "They prevent runtime errors always"],
        correctAnswer: 0,
        explanation: "propTypes warn during runtime in development about incorrect prop types."
    },
    {
        id: 286,
        question: "What is hydration mismatch?",
        options: ["When server-rendered HTML differs from client render causing warnings", "When CSS fails", "When state is undefined", "When events don't fire"],
        correctAnswer: 0,
        explanation: "Hydration mismatch occurs if server HTML and client render produce different DOM structures."
    },
    {
        id: 287,
        question: "How can you avoid unnecessary context provider re-renders?",
        options: ["Memoize the provided value with useMemo", "Always recreate value inline", "Use more providers", "Use index as key"],
        correctAnswer: 0,
        explanation: "Providing a memoized value prevents consumers from re-rendering when the value identity hasn't changed."
    },
    {
        id: 288,
        question: "Which approach is recommended for asynchronous side effects that return values?",
        options: ["Use async functions inside useEffect and handle cleanup", "Make render async", "Use setTimeout only", "Use window.fetch directly in render"],
        correctAnswer: 0,
        explanation: "Handle async actions inside effects and clean up or abort when necessary."
    },
    {
        id: 289,
        question: "Which hook can help avoid recreating objects passed as props when only some fields change?",
        options: ["useMemo", "useRef", "useEffect", "useState"],
        correctAnswer: 0,
        explanation: "useMemo returns a stable object reference unless dependencies change."
    },
    {
        id: 290,
        question: "Why avoid heavy computation directly in render?",
        options: ["It blocks UI and slows rendering; use useMemo or offload work", "It is always fine", "It crashes the browser", "It forces SSR"],
        correctAnswer: 0,
        explanation: "Expensive calculations should be memoized or moved off the main thread to keep UI responsive."
    },
    {
        id: 291,
        question: "Which hook is useful for subscribing to an external store and updating local state accordingly?",
        options: ["useEffect with dispatch or subscription logic", "useRef", "useState only", "useMemo"],
        correctAnswer: 0,
        explanation: "Subscribe inside useEffect and update local state; cleanup to unsubscribe on unmount."
    },
    {
        id: 292,
        question: "Which technique reduces re-renders when rendering many identical small components?",
        options: ["Use React.memo for the small components and provide stable props", "Use inline functions always", "Use global variables", "Use Math.random for keys"],
        correctAnswer: 0,
        explanation: "Memoized components with stable props avoid re-rendering unchanged items."
    },
    {
        id: 293,
        question: "What should you do when receiving a new prop that requires recomputing derived state?",
        options: ["Compute derived value on render or memoize with useMemo based on prop", "Mutate props", "Ignore it", "Store it in global window"],
        correctAnswer: 0,
        explanation: "Derive values from props each render or memoize to avoid extra computations while keeping source of truth single."
    },
    {
        id: 294,
        question: "Which API should be used to render the root of a React 18 app?",
        options: ["ReactDOM.createRoot(container).render(<App />)", "ReactDOM.render(<App />, container)", "React.render(<App />)", "create-react-root()"],
        correctAnswer: 0,
        explanation: "React 18 uses createRoot to enable concurrent features and new root API."
    },
    {
        id: 295,
        question: "What is the effect of calling setState with the same value as current state?",
        options: ["React may bail out and skip re-render if value is strictly equal", "Always re-renders", "Throws an error", "Resets state"],
        correctAnswer: 0,
        explanation: "React optimizes by skipping updates if the new state is strictly equal to current state."
    },
    {
        id: 296,
        question: "Which practice helps make code easier to maintain and reuse in a React app?",
        options: ["Use small single-responsibility components and hooks", "Put everything in App.js", "Use global variables for all data", "Avoid separation of concerns"],
        correctAnswer: 0,
        explanation: "Small, focused components and reusable hooks improve maintainability and testability."
    },
    {
        id: 297,
        question: "Which of these is a feature of React's hook rules?",
        options: ["Hooks must be called at the top level and only from React functions", "Hooks can be called conditionally", "Hooks are methods on classes", "Hooks auto-run only once"],
        correctAnswer: 0,
        explanation: "Hook rules ensure consistent behavior: call at the top level and only in React function components or custom hooks."
    },
    {
        id: 298,
        question: "What is the main benefit of using memoized selectors (e.g., in Redux)?",
        options: ["Avoid recomputing derived data unless inputs change", "Increase bundle size", "Disable caching", "Remove Redux"],
        correctAnswer: 0,
        explanation: "Memoized selectors compute expensive derived data only when inputs change, improving performance."
    },
    {
        id: 299,
        question: "Which hook can be used to ensure a value is only computed once for the component lifecycle?",
        options: ["useMemo with empty deps or compute outside component", "useEffect only", "useRef only", "useState always"],
        correctAnswer: 0,
        explanation: "useMemo with [] runs the computation once for the component lifecycle (or compute outside component)."
    },
    {
        id: 300,
        question: "Which approach helps improve accessibility for keyboard navigation?",
        options: ["Ensure focusable elements have logical tab order and use aria attributes", "Use only mouse events", "Hide focus outlines always with CSS", "Use random ids"],
        correctAnswer: 0,
        explanation: "Proper focus management and ARIA attributes are key for keyboard accessibility and screen readers."
    },
    {
        id: 301,
        question: "What does the useTransition hook in React 18 provide?",
        options: [
            "A way to suspend rendering",
            "A way to mark updates as non-urgent (low priority)",
            "A way to replace useEffect",
            "A new event system"
        ],
        correctAnswer: 1,
        explanation: "useTransition lets you mark updates as non-urgent so React can prioritize rendering."
    },
    {
        id: 302,
        question: "Which hook lets you subscribe to external store updates in React 18?",
        options: ["useStore", "useSubscription", "useSyncExternalStore", "useContext"],
        correctAnswer: 2,
        explanation: "useSyncExternalStore is the new standard API for subscribing to external stores safely."
    },
    {
        id: 303,
        question: "What problem does useDeferredValue solve?",
        options: [
            "Avoids hydration mismatch",
            "Lets you show stale UI until expensive update finishes",
            "Prevents batching",
            "Enables error boundaries"
        ],
        correctAnswer: 1,
        explanation: "useDeferredValue allows React to defer updating a value for smoother rendering."
    },
    {
        id: 304,
        question: "What is the difference between useMemo and useDeferredValue?",
        options: [
            "useMemo memoizes a calculation, useDeferredValue defers rendering of a value",
            "They are identical",
            "useDeferredValue is only for refs",
            "useMemo is async"
        ],
        correctAnswer: 0,
        explanation: "useMemo caches expensive computations; useDeferredValue delays updates for responsiveness."
    },
    {
        id: 305,
        question: "What is React Server Components (RSC)?",
        options: [
            "A new way to build React entirely server-only",
            "Components rendered on the server that stream UI to the client",
            "An alternative to Next.js",
            "A React hook"
        ],
        correctAnswer: 1,
        explanation: "RSC lets you render components on the server and stream them incrementally to the client."
    },
    {
        id: 306,
        question: "What does Suspense for Data Fetching enable?",
        options: [
            "Suspending rendering until data is ready",
            "Blocking state updates",
            "Replacing propTypes",
            "Using refs instead of state"
        ],
        correctAnswer: 0,
        explanation: "Suspense allows you to show fallbacks while waiting for async data."
    },
    {
        id: 307,
        question: "Which React feature helps split bundles by route?",
        options: ["React.lazy + Suspense", "Redux", "React.StrictMode", "PropTypes"],
        correctAnswer: 0,
        explanation: "React.lazy with Suspense enables code-splitting and lazy loading."
    },
    {
        id: 308,
        question: "What is the difference between client-side routing and server-side routing?",
        options: [
            "Client routing loads new HTML pages",
            "Server routing never refreshes page",
            "Client routing swaps components without reload, server routing reloads pages",
            "They are identical"
        ],
        correctAnswer: 2,
        explanation: "Client-side routing changes UI without full reloads, unlike server-side."
    },
    {
        id: 309,
        question: "What does hydrateRoot in React 18 do?",
        options: [
            "Hydrates SSR markup into interactive components",
            "Creates legacy root",
            "Runs reducer",
            "Creates portal"
        ],
        correctAnswer: 0,
        explanation: "hydrateRoot attaches event listeners to SSR markup and makes it interactive."
    },
    {
        id: 310,
        question: "Which hook provides concurrent rendering benefits?",
        options: ["useEffect", "useTransition", "useReducer", "useLayoutEffect"],
        correctAnswer: 1,
        explanation: "useTransition allows smoother concurrent rendering of UI updates."
    },
    {
        id: 311,
        question: "What are concurrent features in React 18?",
        options: [
            "Automatic batching, transitions, Suspense improvements",
            "Legacy lifecycle methods",
            "Only ReactDOM.render",
            "Redux integration"
        ],
        correctAnswer: 0,
        explanation: "React 18 introduced concurrent rendering with batching, transitions, and improved Suspense."
    },
    {
        id: 312,
        question: "What does ReactDOM.flushSync do?",
        options: [
            "Forces all pending state updates to flush immediately",
            "Resets React tree",
            "Suspends rendering",
            "Creates portal"
        ],
        correctAnswer: 0,
        explanation: "flushSync ensures updates are flushed synchronously."
    },
    {
        id: 313,
        question: "What is the default behavior of React 18 with multiple setState calls?",
        options: [
            "They are batched automatically",
            "They run synchronously",
            "They overwrite each other",
            "They are ignored"
        ],
        correctAnswer: 0,
        explanation: "React 18 batches multiple updates automatically, even in promises and timeouts."
    },
    {
        id: 314,
        question: "What does strict mode double-invoke in development help with?",
        options: [
            "Finding side effect bugs",
            "Speeding up rendering",
            "Preventing re-renders",
            "Blocking async"
        ],
        correctAnswer: 0,
        explanation: "It simulates mount/unmount to catch unsafe side effects."
    },
    {
        id: 315,
        question: "Which is NOT a React 18 feature?",
        options: [
            "Automatic batching",
            "Transitions",
            "Server Components",
            "Two-way data binding by default"
        ],
        correctAnswer: 3,
        explanation: "React 18 didn’t introduce two-way binding as default."
    },
    {
        id: 316,
        question: "What is streaming SSR in React 18?",
        options: [
            "Streaming JS files",
            "Streaming HTML chunks to client progressively",
            "Streaming CSS files",
            "Streaming props"
        ],
        correctAnswer: 1,
        explanation: "Streaming SSR sends HTML in chunks as components resolve."
    },
    {
        id: 317,
        question: "What is selective hydration?",
        options: [
            "Hydrating only visible or urgent parts of UI",
            "Hydrating all components",
            "Hydrating Redux only",
            "Hydrating CSS"
        ],
        correctAnswer: 0,
        explanation: "Selective hydration prioritizes parts of UI to hydrate first."
    },
    {
        id: 318,
        question: "What is progressive hydration?",
        options: [
            "Hydrate entire page instantly",
            "Hydrate progressively as user interacts or data loads",
            "Hydrate CSS",
            "Hydrate only context"
        ],
        correctAnswer: 1,
        explanation: "Progressive hydration loads interactivity in stages for performance."
    },
    {
        id: 319,
        question: "What is React’s priority scheduler?",
        options: [
            "Part of concurrent rendering to schedule tasks with priorities",
            "A lifecycle hook",
            "A Redux middleware",
            "A CSS feature"
        ],
        correctAnswer: 0,
        explanation: "The scheduler determines which updates to prioritize in concurrent mode."
    },
    {
        id: 320,
        question: "What are transitions used for?",
        options: [
            "Mark state updates that are not urgent",
            "Replace useEffect",
            "Generate ids",
            "Style animations"
        ],
        correctAnswer: 0,
        explanation: "Transitions distinguish urgent vs. non-urgent updates."
    },
    {
        id: 321,
        question: "What hook helps with external state libraries like Redux in React 18?",
        options: ["useContext", "useSyncExternalStore", "useEffect", "useReducer"],
        correctAnswer: 1,
        explanation: "useSyncExternalStore ensures consistent store subscriptions."
    },
    {
        id: 322,
        question: "What is the purpose of startTransition?",
        options: [
            "Mark updates as transitions (non-urgent)",
            "Begin hydration",
            "Force update",
            "Trigger animation"
        ],
        correctAnswer: 0,
        explanation: "startTransition wraps state updates to lower their priority."
    },
    {
        id: 323,
        question: "What does createRoot replace?",
        options: [
            "ReactDOM.render",
            "hydrateRoot",
            "createPortal",
            "renderToNodeStream"
        ],
        correctAnswer: 0,
        explanation: "In React 18, ReactDOM.createRoot replaces ReactDOM.render for new apps."
    },
    {
        id: 324,
        question: "What does suspense fallback show?",
        options: [
            "Nothing",
            "Fallback UI while data/code is loading",
            "Only console logs",
            "Redux store"
        ],
        correctAnswer: 1,
        explanation: "Suspense shows a fallback while waiting for lazy components or async data."
    },
    {
        id: 325,
        question: "What does ReactDOM.preload do?",
        options: [
            "Preloads resources for SSR",
            "Preloads Redux state",
            "Preloads refs",
            "Preloads JSX"
        ],
        correctAnswer: 0,
        explanation: "preload/preinit help React optimize loading resources in SSR."
    },
    {
        id: 326,
        question: "What does ReactDOM.preinit do?",
        options: [
            "Initiates stylesheets/scripts before hydration",
            "Prepares reducers",
            "Initializes refs",
            "Initializes context"
        ],
        correctAnswer: 0,
        explanation: "preinit lets you preload CSS/JS before hydration begins."
    },
    {
        id: 327,
        question: "What does flushSync help debug?",
        options: [
            "Timing of batched updates",
            "Keys",
            "Props validation",
            "Refs"
        ],
        correctAnswer: 0,
        explanation: "flushSync lets you force sync updates for debugging timing issues."
    },
    {
        id: 328,
        question: "What does React experimental useEvent aim to solve?",
        options: [
            "Stable event callbacks across renders without re-creating",
            "New DOM API",
            "Replace useEffect",
            "Provide Redux"
        ],
        correctAnswer: 0,
        explanation: "useEvent provides stable callbacks avoiding stale closures."
    },
    {
        id: 329,
        question: "What is a common use case for Suspense boundaries?",
        options: [
            "Show spinners or skeletons while loading data/components",
            "Handle Redux",
            "Handle refs",
            "Handle prop drilling"
        ],
        correctAnswer: 0,
        explanation: "Suspense boundaries improve UX by showing fallbacks for async content."
    },
    {
        id: 330,
        question: "What is React Flight?",
        options: [
            "Protocol for streaming server components",
            "A hook",
            "A testing library",
            "A build tool"
        ],
        correctAnswer: 0,
        explanation: "React Flight is the protocol used to send server component payloads."
    },
    {
        id: 331,
        question: "What is hydration mismatch?",
        options: [
            "When server-rendered HTML differs from client render",
            "When Redux mismatch occurs",
            "When CSS differs",
            "When keys mismatch"
        ],
        correctAnswer: 0,
        explanation: "If server and client output differ, React throws hydration warnings."
    },
    {
        id: 332,
        question: "What does ReactDOMServer.renderToPipeableStream return?",
        options: [
            "A stream for SSR HTML",
            "A portal",
            "A promise",
            "A reducer"
        ],
        correctAnswer: 0,
        explanation: "It streams HTML to client for SSR with Suspense support."
    },
    {
        id: 333,
        question: "Which concurrent feature improves user input responsiveness?",
        options: ["Transitions", "Suspense", "flushSync", "Redux"],
        correctAnswer: 0,
        explanation: "Transitions let urgent updates like typing remain responsive."
    },
    {
        id: 334,
        question: "What is React’s scheduler priority for urgent tasks?",
        options: [
            "Immediate priority",
            "Low priority",
            "Idle",
            "Transition"
        ],
        correctAnswer: 0,
        explanation: "Urgent tasks are marked Immediate priority by the scheduler."
    },
    {
        id: 335,
        question: "What does renderToReadableStream support?",
        options: [
            "Streaming SSR for modern browsers",
            "Streaming CSS",
            "Streaming events",
            "Streaming Redux"
        ],
        correctAnswer: 0,
        explanation: "renderToReadableStream streams React SSR in browsers supporting Web Streams."
    },
    {
        id: 336,
        question: "Which hook can help debounce input updates?",
        options: ["useDeferredValue", "useTransition", "useMemo", "useId"],
        correctAnswer: 0,
        explanation: "useDeferredValue can throttle/debounce updates for responsiveness."
    },
    {
        id: 337,
        question: "What is an offscreen component (experimental)?",
        options: [
            "A component kept mounted but hidden for performance",
            "A portal",
            "A reducer",
            "A context"
        ],
        correctAnswer: 0,
        explanation: "Offscreen lets you hide components but keep them mounted in memory."
    },
    {
        id: 338,
        question: "What does startTransition help avoid?",
        options: [
            "UI blocking during expensive updates",
            "Hydration mismatch",
            "Infinite loops",
            "CSS bugs"
        ],
        correctAnswer: 0,
        explanation: "Non-urgent updates run in background, preventing UI blocking."
    },
    {
        id: 339,
        question: "Which React API helps with SSR streaming?",
        options: [
            "renderToPipeableStream",
            "renderToStaticMarkup",
            "hydrateRoot",
            "createRoot"
        ],
        correctAnswer: 0,
        explanation: "renderToPipeableStream streams SSR HTML incrementally."
    },
    {
        id: 340,
        question: "What does ReactDOMServer.renderToStaticMarkup do?",
        options: [
            "Renders static HTML without React data attributes",
            "Renders to pipeable stream",
            "Renders with hydration",
            "Renders with Suspense"
        ],
        correctAnswer: 0,
        explanation: "renderToStaticMarkup creates plain HTML without React IDs, useful for emails."
    },
    {
        id: 341,
        question: "What is the difference between renderToString and renderToStaticMarkup?",
        options: [
            "renderToString adds React attributes for hydration, renderToStaticMarkup does not",
            "They are identical",
            "StaticMarkup runs faster always",
            "renderToString doesn’t support SSR"
        ],
        correctAnswer: 0,
        explanation: "renderToString enables hydration; static markup is plain HTML."
    },
    {
        id: 342,
        question: "What is a boundary in React concurrent rendering?",
        options: [
            "A point where React can pause, abort, or resume rendering",
            "A prop",
            "A reducer",
            "A context"
        ],
        correctAnswer: 0,
        explanation: "Boundaries give React flexibility to prioritize rendering."
    },
    {
        id: 343,
        question: "What is partial hydration?",
        options: [
            "Hydrating only parts of the tree initially",
            "Hydrating CSS only",
            "Hydrating Redux",
            "Hydrating only context"
        ],
        correctAnswer: 0,
        explanation: "Partial hydration improves performance by deferring some hydration."
    },
    {
        id: 344,
        question: "What is resumable hydration?",
        options: [
            "Pause hydration and resume later without restarting",
            "Hydrate Redux only",
            "Hydrate static markup",
            "Hydrate CSS"
        ],
        correctAnswer: 0,
        explanation: "Resumable hydration lets React pause and continue hydration later."
    },
    {
        id: 345,
        question: "What is selective suspense?",
        options: [
            "Suspending only some components while others render",
            "Suspending entire app",
            "Suspending Redux",
            "Suspending refs"
        ],
        correctAnswer: 0,
        explanation: "Selective suspense boundaries give granular async fallbacks."
    },
    {
        id: 346,
        question: "What does React experimental use hook RFC propose?",
        options: [
            "Hooks for async resource loading with Suspense",
            "Replacing all hooks",
            "New lifecycle methods",
            "Global state"
        ],
        correctAnswer: 0,
        explanation: "The `use` hook handles async resources directly in components."
    },
    {
        id: 347,
        question: "What is the main purpose of concurrent rendering?",
        options: [
            "Make React apps more responsive by splitting rendering into chunks",
            "SSR only",
            "Replacing Redux",
            "Styling"
        ],
        correctAnswer: 0,
        explanation: "Concurrent rendering allows React to interrupt and prioritize updates."
    },
    {
        id: 348,
        question: "Which React 18 feature batches updates inside async handlers?",
        options: ["Automatic batching", "Suspense", "Transitions", "hydrateRoot"],
        correctAnswer: 0,
        explanation: "React 18 batches updates even inside promises, timeouts, and native events."
    },
    {
        id: 349,
        question: "What is streaming SSR better at than traditional SSR?",
        options: [
            "Showing content faster by sending HTML in chunks",
            "Reducing CSS size",
            "Improving Redux",
            "Blocking hydration"
        ],
        correctAnswer: 0,
        explanation: "Streaming sends partial HTML so users see something sooner."
    },
    {
        id: 350,
        question: "What is incremental hydration?",
        options: [
            "Hydrating different parts of app gradually",
            "Hydrating everything instantly",
            "Hydrating Redux only",
            "Hydrating static markup"
        ],
        correctAnswer: 0,
        explanation: "Incremental hydration hydrates UI progressively instead of all at once."
    },
    {
        id: 351,
        question: "What is the purpose of SuspenseList?",
        options: [
            "Coordinate multiple Suspense boundaries",
            "Handle Redux",
            "Group reducers",
            "Render fragments"
        ],
        correctAnswer: 0,
        explanation: "SuspenseList orchestrates how multiple boundaries reveal."
    },
    {
        id: 352,
        question: "Which library is React concurrent rendering scheduler inspired by?",
        options: ["Fiber architecture", "Web Workers", "Node Streams", "RxJS"],
        correctAnswer: 0,
        explanation: "Fiber reconciler is the basis of React concurrent scheduling."
    },
    {
        id: 353,
        question: "What is the key benefit of concurrent rendering?",
        options: [
            "Interruptible rendering for better responsiveness",
            "Faster Redux setup",
            "Automatic animations",
            "Static HTML output"
        ],
        correctAnswer: 0,
        explanation: "Concurrent mode keeps UI responsive by splitting rendering into chunks."
    },
    {
        id: 354,
        question: "What does ReactDOMServer.renderToString support?",
        options: [
            "Hydration",
            "Streaming",
            "Redux",
            "Async Suspense"
        ],
        correctAnswer: 0,
        explanation: "renderToString supports hydration, unlike renderToStaticMarkup."
    },
    {
        id: 355,
        question: "What does React experimental offscreen API enable?",
        options: [
            "Keep hidden components mounted for quick re-show",
            "Render portals",
            "Handle keys",
            "Handle Redux"
        ],
        correctAnswer: 0,
        explanation: "Offscreen lets React mount hidden UI for fast toggling."
    },
    {
        id: 356,
        question: "What is time slicing in React?",
        options: [
            "Splitting rendering work into small chunks",
            "Splitting CSS",
            "Splitting Redux reducers",
            "Splitting props"
        ],
        correctAnswer: 0,
        explanation: "Time slicing breaks rendering into chunks to keep UI responsive."
    },
    {
        id: 357,
        question: "What is the purpose of idle priority in scheduler?",
        options: [
            "Run non-urgent background tasks",
            "Block hydration",
            "Hydrate SSR only",
            "Render Redux"
        ],
        correctAnswer: 0,
        explanation: "Idle priority is for low-priority background updates."
    },
    {
        id: 358,
        question: "What is React Fiber?",
        options: [
            "The new reconciliation engine introduced in React 16",
            "A CSS framework",
            "A Redux tool",
            "A hook"
        ],
        correctAnswer: 0,
        explanation: "Fiber is React’s reimplementation of reconciliation algorithm."
    },
    {
        id: 359,
        question: "What is React’s reconciliation?",
        options: [
            "Algorithm to diff virtual DOM trees",
            "A state hook",
            "A context provider",
            "A lifecycle"
        ],
        correctAnswer: 0,
        explanation: "Reconciliation compares new vs. old virtual DOM to update UI efficiently."
    },
    {
        id: 360,
        question: "What does priority lane model do in React?",
        options: [
            "Assigns updates to priority lanes for scheduling",
            "Splits reducers",
            "Splits bundles",
            "Splits JSX"
        ],
        correctAnswer: 0,
        explanation: "Lanes categorize updates by urgency."
    },
    {
        id: 361,
        question: "What does React concurrent rendering abort mechanism allow?",
        options: [
            "Stop rendering work if new urgent updates come in",
            "Stop Redux reducers",
            "Stop JSX",
            "Stop hydration forever"
        ],
        correctAnswer: 0,
        explanation: "It aborts non-urgent rendering to prioritize urgent ones."
    },
    {
        id: 362,
        question: "What is React’s lane model replacing?",
        options: [
            "Legacy expiration times",
            "Context API",
            "Hooks",
            "JSX"
        ],
        correctAnswer: 0,
        explanation: "React 18 moved from expiration times to lanes for scheduling."
    },
    {
        id: 363,
        question: "What is render phase vs commit phase in React?",
        options: [
            "Render builds virtual DOM, commit applies changes to real DOM",
            "Render modifies real DOM directly",
            "Commit calculates diff",
            "They are identical"
        ],
        correctAnswer: 0,
        explanation: "React separates work into render (calculate) and commit (apply)."
    },
    {
        id: 364,
        question: "Which is an example of urgent update?",
        options: [
            "Typing in input",
            "Fetching data",
            "Rendering sidebar",
            "Loading CSS"
        ],
        correctAnswer: 0,
        explanation: "User input is urgent and prioritized."
    },
    {
        id: 365,
        question: "Which is an example of non-urgent update?",
        options: ["Filtering list", "Typing in form", "Button click", "Form submit"],
        correctAnswer: 0,
        explanation: "Filtering or sorting can be deferred as non-urgent."
    },
    {
        id: 366,
        question: "What is the purpose of Suspense boundaries in concurrent rendering?",
        options: [
            "To isolate async fallbacks",
            "To replace Redux",
            "To render refs",
            "To handle context"
        ],
        correctAnswer: 0,
        explanation: "Suspense boundaries improve UX during async loading."
    },
    {
        id: 367,
        question: "What does renderToPipeableStream allow when using Suspense?",
        options: [
            "Stream HTML while waiting for components to load",
            "Stream Redux state",
            "Stream CSS",
            "Stream refs"
        ],
        correctAnswer: 0,
        explanation: "It supports Suspense boundaries in SSR streaming."
    },
    {
        id: 368,
        question: "What are concurrent React boundaries often combined with?",
        options: ["Suspense", "Refs", "Redux", "Context"],
        correctAnswer: 0,
        explanation: "Suspense is the main mechanism for boundaries in concurrent rendering."
    },
    {
        id: 369,
        question: "What is hydration priority?",
        options: [
            "React prioritizes which components to hydrate first",
            "Redux priority",
            "Props priority",
            "CSS priority"
        ],
        correctAnswer: 0,
        explanation: "Hydration priority lets React hydrate important parts of UI earlier."
    },
    {
        id: 370,
        question: "What does React concurrent rendering improve most?",
        options: [
            "Responsiveness of user interactions",
            "Size of bundle",
            "Redux debugging",
            "JSX parsing"
        ],
        correctAnswer: 0,
        explanation: "The goal is responsiveness."
    },
    {
        id: 371,
        question: "What is partial rendering?",
        options: [
            "Rendering only parts of UI tree as needed",
            "Rendering CSS only",
            "Rendering Redux",
            "Rendering refs"
        ],
        correctAnswer: 0,
        explanation: "Partial rendering optimizes performance."
    },
    {
        id: 372,
        question: "What does React profiler measure?",
        options: [
            "Render timings and commits",
            "Redux state size",
            "CSS rules",
            "JS heap"
        ],
        correctAnswer: 0,
        explanation: "Profiler records how often components render and cost."
    },
    {
        id: 373,
        question: "What is React DevTools timeline for?",
        options: [
            "Inspecting render timings",
            "CSS debugging",
            "Redux logs",
            "Hydration priority"
        ],
        correctAnswer: 0,
        explanation: "It shows render timings and commits."
    },
    {
        id: 374,
        question: "What is tree shaking important for React apps?",
        options: [
            "Remove unused code",
            "Remove refs",
            "Remove context",
            "Remove hydration"
        ],
        correctAnswer: 0,
        explanation: "Tree shaking removes unused exports and reduces bundle size."
    },
    {
        id: 375,
        question: "What is code splitting in React?",
        options: [
            "Breaking bundles into smaller chunks loaded on demand",
            "Breaking CSS",
            "Breaking Redux",
            "Breaking refs"
        ],
        correctAnswer: 0,
        explanation: "Code splitting reduces initial load."
    },
    {
        id: 376,
        question: "What is lazy loading?",
        options: [
            "Loading components/resources only when needed",
            "Loading CSS early",
            "Loading Redux",
            "Loading refs"
        ],
        correctAnswer: 0,
        explanation: "Lazy loading optimizes performance."
    },
    {
        id: 377,
        question: "Which API is used for lazy loading React components?",
        options: ["React.lazy", "useLazy", "SuspenseList", "useTransition"],
        correctAnswer: 0,
        explanation: "React.lazy dynamically imports components."
    },
    {
        id: 378,
        question: "What is the fallback in Suspense?",
        options: [
            "UI shown while component loads",
            "Redux store",
            "Refs",
            "Context"
        ],
        correctAnswer: 0,
        explanation: "Fallback provides loading UI."
    },
    {
        id: 379,
        question: "What are concurrent hooks?",
        options: [
            "Hooks like useTransition, useDeferredValue introduced in React 18",
            "Legacy hooks",
            "Redux hooks",
            "Context hooks"
        ],
        correctAnswer: 0,
        explanation: "Concurrent hooks improve responsiveness."
    },
    {
        id: 380,
        question: "What is Suspense’s primary limitation before React 18?",
        options: [
            "It only supported code splitting, not data fetching",
            "It replaced Redux",
            "It blocked hydration",
            "It replaced refs"
        ],
        correctAnswer: 0,
        explanation: "Earlier Suspense worked only for code splitting."
    },
    {
        id: 381,
        question: "What is React.lazy used with?",
        options: [
            "Suspense",
            "useEffect",
            "Redux",
            "Refs"
        ],
        correctAnswer: 0,
        explanation: "React.lazy must be wrapped in Suspense."
    },
    {
        id: 382,
        question: "What is the purpose of Error Boundaries?",
        options: [
            "Catch JavaScript errors in component tree",
            "Catch CSS bugs",
            "Catch Redux mismatches",
            "Catch hydration mismatch"
        ],
        correctAnswer: 0,
        explanation: "Error boundaries prevent UI crashes by catching errors in render phase."
    },
    {
        id: 383,
        question: "What lifecycle is used in error boundaries?",
        options: [
            "componentDidCatch",
            "componentDidMount",
            "render",
            "componentWillUnmount"
        ],
        correctAnswer: 0,
        explanation: "componentDidCatch handles errors in class-based error boundaries."
    },
    {
        id: 384,
        question: "What static method do error boundaries implement?",
        options: [
            "getDerivedStateFromError",
            "getSnapshotBeforeUpdate",
            "getDerivedStateFromProps",
            "shouldComponentUpdate"
        ],
        correctAnswer: 0,
        explanation: "getDerivedStateFromError updates state when error occurs."
    },
    {
        id: 385,
        question: "What cannot be caught by error boundaries?",
        options: [
            "Errors in event handlers",
            "Errors in render phase",
            "Errors in lifecycle methods",
            "Errors in constructors"
        ],
        correctAnswer: 0,
        explanation: "Error boundaries can’t catch errors in event handlers."
    },
    {
        id: 386,
        question: "What is hydration error usually caused by?",
        options: [
            "Mismatch between server and client rendered markup",
            "Redux mismatch",
            "CSS bug",
            "Props mismatch only"
        ],
        correctAnswer: 0,
        explanation: "Hydration mismatch errors occur when server HTML differs from client."
    },
    {
        id: 387,
        question: "What React API helps debug hydration mismatches?",
        options: ["StrictMode", "Profiler", "flushSync", "hydrateRoot"],
        correctAnswer: 1,
        explanation: "Profiler and console warnings help catch mismatches."
    },
    {
        id: 388,
        question: "What does useId hook solve?",
        options: [
            "Generate unique IDs for accessibility and hydration",
            "Generate Redux keys",
            "Generate refs",
            "Generate CSS IDs"
        ],
        correctAnswer: 0,
        explanation: "useId creates stable unique IDs across server and client."
    },
    {
        id: 389,
        question: "What does React DevTools hook inspector show?",
        options: [
            "State and props of hooks",
            "Redux reducers",
            "CSS rules",
            "Hydration mismatches"
        ],
        correctAnswer: 0,
        explanation: "It shows values of hooks like useState, useEffect."
    },
    {
        id: 390,
        question: "What does StrictMode warn about?",
        options: [
            "Deprecated lifecycle methods",
            "Unsafe effects",
            "Unexpected side effects",
            "All of the above"
        ],
        correctAnswer: 3,
        explanation: "StrictMode helps identify multiple issues in development."
    },
    {
        id: 391,
        question: "What is the main benefit of React concurrent rendering?",
        options: [
            "Prioritizing urgent updates",
            "Reducing bundle size",
            "Simplifying Redux",
            "Improving CSS"
        ],
        correctAnswer: 0,
        explanation: "Concurrent rendering prioritizes urgent updates like input typing."
    },
    {
        id: 392,
        question: "What does ReactDOM.unstable_batchedUpdates do?",
        options: [
            "Batch multiple state updates manually",
            "Abort rendering",
            "Hydrate SSR",
            "Flush refs"
        ],
        correctAnswer: 0,
        explanation: "unstable_batchedUpdates batches updates manually in legacy code."
    },
    {
        id: 393,
        question: "What does React experimental cache API do?",
        options: [
            "Cache async resources for Suspense",
            "Cache Redux state",
            "Cache refs",
            "Cache CSS"
        ],
        correctAnswer: 0,
        explanation: "Cache API helps with async resource caching."
    },
    {
        id: 394,
        question: "What is resource preloading important for in React 18?",
        options: [
            "Improves SSR hydration performance",
            "Improves Redux",
            "Improves refs",
            "Improves CSS debugging"
        ],
        correctAnswer: 0,
        explanation: "Preloading improves hydration by ensuring resources are ready."
    },
    {
        id: 395,
        question: "What is the purpose of React’s use hook (proposal)?",
        options: [
            "Let components directly await async resources",
            "Replace useEffect",
            "Replace Redux",
            "Replace refs"
        ],
        correctAnswer: 0,
        explanation: "The `use` hook proposal allows awaiting promises inside components."
    },
    {
        id: 396,
        question: "What does React’s SuspenseList revealOrder prop control?",
        options: [
            "Order in which Suspense boundaries reveal",
            "Order of Redux reducers",
            "Order of refs",
            "Order of hydration"
        ],
        correctAnswer: 0,
        explanation: "SuspenseList orchestrates reveal order of multiple boundaries."
    },
    {
        id: 397,
        question: "What is the difference between Suspense fallback and ErrorBoundary?",
        options: [
            "Fallback handles loading states, ErrorBoundary handles runtime errors",
            "Both are identical",
            "ErrorBoundary is for hydration",
            "Fallback is for CSS"
        ],
        correctAnswer: 0,
        explanation: "They serve different purposes: loading vs runtime errors."
    },
    {
        id: 398,
        question: "What is the main advantage of automatic batching?",
        options: [
            "Less renders and better performance",
            "Smaller bundles",
            "No hydration mismatch",
            "Easier CSS"
        ],
        correctAnswer: 0,
        explanation: "Batching combines multiple updates to reduce re-renders."
    },
    {
        id: 399,
        question: "What is React’s fiber tree?",
        options: [
            "Internal representation of component tree",
            "Redux store",
            "DOM tree",
            "CSSOM"
        ],
        correctAnswer: 0,
        explanation: "Fiber tree is React’s internal data structure for components."
    },
    {
        id: 400,
        question: "What is the main reason React introduced Fiber?",
        options: [
            "To support interruptible rendering and concurrency",
            "To replace Redux",
            "To simplify JSX",
            "To remove refs"
        ],
        correctAnswer: 0,
        explanation: "Fiber enables features like concurrent rendering and prioritization."
    },
    {
        id: 401,
        question: "What is React’s Server Components feature designed for?",
        options: [
            "To let components render on the server without sending JS to client",
            "To replace Redux",
            "To style components",
            "To hydrate refs"
        ],
        correctAnswer: 0,
        explanation: "React Server Components reduce bundle size by rendering logic on the server."
    },
    {
        id: 402,
        question: "What is hydration in React?",
        options: [
            "Attaching React’s event listeners to pre-rendered HTML",
            "Re-rendering entire DOM",
            "Clearing browser cache",
            "Syncing Redux store"
        ],
        correctAnswer: 0,
        explanation: "Hydration connects React to existing server-rendered HTML."
    },
    {
        id: 403,
        question: "Which method hydrates an app in React 18?",
        options: ["hydrateRoot", "ReactDOM.render", "hydrate", "createRoot"],
        correctAnswer: 0,
        explanation: "React 18 introduced hydrateRoot for hydration."
    },
    {
        id: 404,
        question: "What is streaming SSR?",
        options: [
            "Sending HTML chunks to client before rendering finishes",
            "Sending Redux state",
            "Sending CSS early",
            "Streaming hooks"
        ],
        correctAnswer: 0,
        explanation: "Streaming SSR improves perceived performance by progressively sending HTML."
    },
    {
        id: 405,
        question: "Which API supports React 18 streaming SSR?",
        options: ["renderToPipeableStream", "renderToString", "hydrateRoot", "createRoot"],
        correctAnswer: 0,
        explanation: "renderToPipeableStream supports streaming server rendering."
    },
    {
        id: 406,
        question: "What is selective hydration?",
        options: [
            "Hydrating only parts of the UI when needed",
            "Hydrating Redux state only",
            "Hydrating CSS",
            "Hydrating refs"
        ],
        correctAnswer: 0,
        explanation: "Selective hydration hydrates urgent parts of the UI first."
    },
    {
        id: 407,
        question: "What does React’s Suspense help with in SSR?",
        options: [
            "Handling async components during streaming",
            "Handling CSS",
            "Handling Redux",
            "Handling refs"
        ],
        correctAnswer: 0,
        explanation: "Suspense coordinates async loading with SSR streaming."
    },
    {
        id: 408,
        question: "What is the primary advantage of React Server Components?",
        options: [
            "Reduced JavaScript bundle size",
            "Automatic animations",
            "Redux integration",
            "Improved CSS modules"
        ],
        correctAnswer: 0,
        explanation: "Server Components keep heavy logic on server, reducing JS sent to client."
    },
    {
        id: 409,
        question: "Which transport is commonly used for Server Components?",
        options: ["JSON over HTTP", "Webpack streams", "Binary over HTTP", "GraphQL"],
        correctAnswer: 2,
        explanation: "React Server Components use a custom binary transport."
    },
    {
        id: 410,
        question: "What is a limitation of Server Components?",
        options: [
            "They cannot use browser-only APIs",
            "They cannot fetch data",
            "They cannot render HTML",
            "They cannot use CSS modules"
        ],
        correctAnswer: 0,
        explanation: "Server Components can’t access browser APIs like localStorage."
    },
    {
        id: 411,
        question: "What is client/server component boundary in React?",
        options: [
            "A division between server-rendered and client-rendered components",
            "Boundary between Redux and Context",
            "Boundary between JSX and CSS",
            "Boundary between DOM and Virtual DOM"
        ],
        correctAnswer: 0,
        explanation: "Boundaries define which components run on server vs client."
    },
    {
        id: 412,
        question: "What is React Flight?",
        options: [
            "Experimental protocol for Server Components",
            "React DevTools mode",
            "A new Fiber mode",
            "A hook"
        ],
        correctAnswer: 0,
        explanation: "React Flight is the transport protocol for Server Components."
    },
    {
        id: 413,
        question: "What is the purpose of React.lazy in client/server apps?",
        options: [
            "Lazy-load client components",
            "Lazy-load server components",
            "Lazy-load Redux state",
            "Lazy-load CSS"
        ],
        correctAnswer: 0,
        explanation: "React.lazy helps code-split client components."
    },
    {
        id: 414,
        question: "Which hook is NOT allowed in Server Components?",
        options: ["useState", "useEffect", "useContext", "All of the above"],
        correctAnswer: 3,
        explanation: "Server Components cannot use stateful or effectful hooks."
    },
    {
        id: 415,
        question: "What is hydration mismatch?",
        options: [
            "Difference between server and client HTML",
            "Difference between Redux states",
            "Difference between CSS modules",
            "Difference between refs"
        ],
        correctAnswer: 0,
        explanation: "Hydration mismatch occurs when client and server DOM differ."
    },
    {
        id: 416,
        question: "What command builds a React app for production in CRA?",
        options: ["npm run start", "npm run build", "npm run prod", "npm build"],
        correctAnswer: 1,
        explanation: "`npm run build` generates a production build in CRA."
    },
    {
        id: 417,
        question: "What is the default output folder of CRA build?",
        options: ["dist", "public", "build", "out"],
        correctAnswer: 2,
        explanation: "CRA outputs the build into the `build` folder."
    },
    {
        id: 418,
        question: "What is React’s main benefit compared to jQuery?",
        options: [
            "Declarative UI and virtual DOM",
            "Faster AJAX",
            "More CSS features",
            "More HTML templates"
        ],
        correctAnswer: 0,
        explanation: "React provides declarative, component-based UI unlike imperative jQuery."
    },
    {
        id: 419,
        question: "Which React API helps reduce bundle size?",
        options: ["React.lazy", "React.StrictMode", "ReactDOM.createRoot", "Profiler"],
        correctAnswer: 0,
        explanation: "React.lazy enables code splitting and smaller bundles."
    },
    {
        id: 420,
        question: "Which React hook can help prevent expensive recalculations?",
        options: ["useState", "useMemo", "useEffect", "useRef"],
        correctAnswer: 1,
        explanation: "useMemo memoizes expensive computations."
    },
    {
        id: 421,
        question: "What is the benefit of React keys in lists?",
        options: [
            "Helps React identify which items changed",
            "Helps React add styles",
            "Helps React reduce bundle size",
            "Helps React manage context"
        ],
        correctAnswer: 0,
        explanation: "Keys help React track items during reconciliation for efficient updates."
    },
    {
        id: 422,
        question: "What happens if you use array index as a key?",
        options: [
            "May cause rendering issues if list order changes",
            "Always optimizes rendering",
            "Breaks component state",
            "Has no effect"
        ],
        correctAnswer: 0,
        explanation: "Array indexes as keys can cause state mismatches when list order changes."
    },
    {
        id: 423,
        question: "Which React hook is most suitable for debouncing input?",
        options: ["useEffect", "useMemo", "useState", "useReducer"],
        correctAnswer: 0,
        explanation: "useEffect can be combined with setTimeout for debouncing input changes."
    },
    {
        id: 424,
        question: "What is JSX transformed into?",
        options: ["React.createElement calls", "Plain HTML", "CSS objects", "DOM APIs"],
        correctAnswer: 0,
        explanation: "JSX compiles into React.createElement which creates virtual DOM nodes."
    },
    {
        id: 425,
        question: "Which toolchain uses Vite for React apps?",
        options: ["Next.js", "CRA", "Remix", "Vite-React"],
        correctAnswer: 3,
        explanation: "Vite-React template bootstraps React apps with Vite bundler."
    },
    {
        id: 426,
        question: "What does ReactDOM.flushSync do?",
        options: [
            "Flush state updates synchronously",
            "Reset Redux state",
            "Hydrate SSR immediately",
            "Render CSS"
        ],
        correctAnswer: 0,
        explanation: "flushSync ensures updates are processed synchronously."
    },
    {
        id: 427,
        question: "What is the use of React.StrictMode?",
        options: [
            "Highlight potential problems in development",
            "Enable production optimizations",
            "Improve CSS modules",
            "Optimize bundle size"
        ],
        correctAnswer: 0,
        explanation: "StrictMode activates checks and warnings for dev builds."
    },
    {
        id: 428,
        question: "What is ReactDOM.createPortal used for?",
        options: [
            "Render children into a DOM node outside parent hierarchy",
            "Create new context",
            "Create virtual DOM",
            "Create fiber nodes"
        ],
        correctAnswer: 0,
        explanation: "Portals allow rendering outside parent DOM hierarchy."
    },
    {
        id: 429,
        question: "What is the difference between state and props?",
        options: [
            "Props are passed from parent, state is managed internally",
            "Props are mutable, state is immutable",
            "State is read-only, props are write-only",
            "They are the same"
        ],
        correctAnswer: 0,
        explanation: "Props are external inputs, state is local to component."
    },
    {
        id: 430,
        question: "What hook replaces componentDidMount?",
        options: ["useEffect with []", "useMemo", "useLayoutEffect", "useState"],
        correctAnswer: 0,
        explanation: "useEffect with empty deps runs once after mount, like componentDidMount."
    },
    {
        id: 431,
        question: "What is a controlled input in React?",
        options: [
            "Input whose value is controlled by React state",
            "Input styled with CSS",
            "Input using refs",
            "Input bound to Redux"
        ],
        correctAnswer: 0,
        explanation: "Controlled inputs use React state as the single source of truth."
    },
    {
        id: 432,
        question: "What is uncontrolled input?",
        options: [
            "Input value managed by DOM itself",
            "Input with Redux only",
            "Input with CSS only",
            "Input without JSX"
        ],
        correctAnswer: 0,
        explanation: "Uncontrolled inputs rely on DOM values, often accessed with refs."
    },
    {
        id: 433,
        question: "Which lifecycle is used for cleanup in class components?",
        options: [
            "componentWillUnmount",
            "componentDidMount",
            "componentDidUpdate",
            "shouldComponentUpdate"
        ],
        correctAnswer: 0,
        explanation: "componentWillUnmount handles cleanup when component is removed."
    },
    {
        id: 434,
        question: "Which hook handles cleanup in function components?",
        options: ["useEffect return function", "useState", "useMemo", "useReducer"],
        correctAnswer: 0,
        explanation: "The return function from useEffect is used for cleanup."
    },
    {
        id: 435,
        question: "What is the default behavior of setState in class components?",
        options: [
            "Merges partial state updates",
            "Replaces entire state",
            "Does nothing",
            "Throws error"
        ],
        correctAnswer: 0,
        explanation: "setState merges the new state into existing state."
    },
    {
        id: 436,
        question: "What is shallow rendering?",
        options: [
            "Rendering only the component itself, not its children",
            "Rendering CSS shallowly",
            "Rendering Redux store",
            "Rendering DOM partially"
        ],
        correctAnswer: 0,
        explanation: "Shallow rendering tests components in isolation."
    },
    {
        id: 437,
        question: "Which testing library is commonly used with React?",
        options: ["Jest", "Mocha", "Karma", "AVA"],
        correctAnswer: 0,
        explanation: "Jest is the most commonly used testing framework with React."
    },
    {
        id: 438,
        question: "What is React Testing Library’s philosophy?",
        options: [
            "Test components like users interact with them",
            "Test only state",
            "Test Redux only",
            "Test CSS only"
        ],
        correctAnswer: 0,
        explanation: "React Testing Library encourages testing UI behavior, not internals."
    },
    {
        id: 439,
        question: "What is enzyme in React testing?",
        options: [
            "A testing utility for React components",
            "A Redux library",
            "A hydration library",
            "A profiler"
        ],
        correctAnswer: 0,
        explanation: "Enzyme was a popular React testing utility (now less used)."
    },
    {
        id: 440,
        question: "What is snapshot testing?",
        options: [
            "Comparing component output with stored snapshot",
            "Taking a screenshot",
            "Logging Redux state",
            "Recording CSS"
        ],
        correctAnswer: 0,
        explanation: "Snapshot tests compare output with previous stored version."
    },
    {
        id: 441,
        question: "What is a React Fragment?",
        options: [
            "A wrapper that does not add extra DOM nodes",
            "A context provider",
            "A hook",
            "A lifecycle method"
        ],
        correctAnswer: 0,
        explanation: "Fragments let you group children without extra DOM elements."
    },
    {
        id: 442,
        question: "What is React.memo used for?",
        options: [
            "Memoize functional components to avoid unnecessary re-renders",
            "Memoize Redux store",
            "Memoize refs",
            "Memoize CSS"
        ],
        correctAnswer: 0,
        explanation: "React.memo is a HOC that prevents re-rendering if props don’t change."
    },
    {
        id: 443,
        question: "What is the key benefit of useCallback?",
        options: [
            "Prevents function re-creation on re-renders",
            "Stores numbers",
            "Caches CSS",
            "Cleans up refs"
        ],
        correctAnswer: 0,
        explanation: "useCallback returns a memoized function reference."
    },
    {
        id: 444,
        question: "What hook is used for reading context?",
        options: ["useContext", "useMemo", "useReducer", "useLayoutEffect"],
        correctAnswer: 0,
        explanation: "useContext reads values from a context provider."
    },
    {
        id: 445,
        question: "What are higher-order components (HOC)?",
        options: [
            "Functions that take a component and return a new component",
            "Components inside hooks",
            "Hooks inside components",
            "CSS-in-JS patterns"
        ],
        correctAnswer: 0,
        explanation: "HOCs are functions that enhance components with extra behavior."
    },
    {
        id: 446,
        question: "What is render props pattern?",
        options: [
            "Passing a function as a prop to control rendering",
            "Passing JSX directly",
            "Passing refs",
            "Passing CSS"
        ],
        correctAnswer: 0,
        explanation: "Render props use a function prop to determine what to render."
    },
    {
        id: 447,
        question: "What is the benefit of React.lazy with Suspense?",
        options: [
            "Code splitting and fallback UI while component loads",
            "Faster Redux",
            "Faster refs",
            "Better CSS"
        ],
        correctAnswer: 0,
        explanation: "React.lazy + Suspense allow dynamic imports with fallback loading UI."
    },
    {
        id: 448,
        question: "What does Suspense fallback accept?",
        options: ["Any React element", "Only string", "Only loader", "Only null"],
        correctAnswer: 0,
        explanation: "Suspense fallback can be any React element to show while loading."
    },
    {
        id: 449,
        question: "What is the difference between controlled and uncontrolled components?",
        options: [
            "Controlled use React state, uncontrolled rely on DOM",
            "Controlled use Redux, uncontrolled use Context",
            "Controlled use CSS, uncontrolled use JS",
            "No difference"
        ],
        correctAnswer: 0,
        explanation: "Controlled components rely on React state, uncontrolled rely on DOM refs."
    },
    {
        id: 450,
        question: "What is useImperativeHandle used for?",
        options: [
            "Customize ref handling",
            "Customize props",
            "Customize context",
            "Customize JSX"
        ],
        correctAnswer: 0,
        explanation: "useImperativeHandle lets you customize ref values for parent components."
    },
    {
        id: 451,
        question: "What is forwardRef?",
        options: [
            "Pass refs to child components",
            "Pass props",
            "Pass state",
            "Pass context"
        ],
        correctAnswer: 0,
        explanation: "forwardRef passes a ref through to child components."
    },
    {
        id: 452,
        question: "What is the difference between useLayoutEffect and useEffect?",
        options: [
            "useLayoutEffect runs synchronously after DOM mutations",
            "useEffect runs before DOM mutations",
            "useEffect blocks rendering",
            "No difference"
        ],
        correctAnswer: 0,
        explanation: "useLayoutEffect runs before browser paints, useEffect after."
    },
    {
        id: 453,
        question: "What is reconciliation in React?",
        options: [
            "Diffing virtual DOM to update UI efficiently",
            "Syncing Redux state",
            "Syncing CSS",
            "Syncing refs"
        ],
        correctAnswer: 0,
        explanation: "Reconciliation is the algorithm React uses to update the DOM."
    },
    {
        id: 454,
        question: "What is the virtual DOM?",
        options: [
            "A lightweight copy of the real DOM",
            "A CSS engine",
            "A Redux store",
            "A testing tool"
        ],
        correctAnswer: 0,
        explanation: "Virtual DOM is an in-memory representation of the real DOM."
    },
    {
        id: 455,
        question: "What is React Fiber?",
        options: [
            "The new reconciliation engine",
            "A Redux pattern",
            "A CSS library",
            "A devtool"
        ],
        correctAnswer: 0,
        explanation: "React Fiber is the internal architecture introduced in React 16."
    },
    {
        id: 456,
        question: "What is the commit phase in React?",
        options: [
            "Where changes are applied to the DOM",
            "Where state updates are batched",
            "Where CSS is parsed",
            "Where Redux state is updated"
        ],
        correctAnswer: 0,
        explanation: "Commit phase applies computed changes to the DOM."
    },
    {
        id: 457,
        question: "What is ReactDOMServer.renderToStaticMarkup?",
        options: [
            "Render HTML without React IDs",
            "Render with hydration",
            "Render Redux only",
            "Render CSS only"
        ],
        correctAnswer: 0,
        explanation: "renderToStaticMarkup renders without extra React attributes."
    },
    {
        id: 458,
        question: "What is useTransition useful for?",
        options: [
            "Marking updates as non-urgent",
            "Marking updates as urgent",
            "Managing refs",
            "Managing Redux"
        ],
        correctAnswer: 0,
        explanation: "useTransition allows deferring non-urgent updates."
    },
    {
        id: 459,
        question: "What is the purpose of SuspenseList?",
        options: [
            "Control reveal order of multiple Suspense boundaries",
            "Control Redux",
            "Control refs",
            "Control JSX"
        ],
        correctAnswer: 0,
        explanation: "SuspenseList manages order of fallback UI reveals."
    },
    {
        id: 460,
        question: "What is the function of Profiler API?",
        options: [
            "Measure rendering performance",
            "Measure CSS size",
            "Measure Redux state",
            "Measure hydration"
        ],
        correctAnswer: 0,
        explanation: "Profiler API tracks rendering performance."
    },
    {
        id: 461,
        question: "What are concurrent features in React 18?",
        options: [
            "useTransition, useDeferredValue, selective hydration",
            "Redux, Context, Fiber",
            "JSX, CSS, SSR",
            "Refs, Props, State"
        ],
        correctAnswer: 0,
        explanation: "React 18 adds concurrent rendering and hooks like useTransition."
    },
    {
        id: 462,
        question: "What does automatic batching improve?",
        options: [
            "Performance by reducing re-renders",
            "Bundle size",
            "Redux debugging",
            "CSS performance"
        ],
        correctAnswer: 0,
        explanation: "Automatic batching combines multiple updates for efficiency."
    },
    {
        id: 463,
        question: "What is the difference between client-side rendering and SSR?",
        options: [
            "CSR renders in browser, SSR renders HTML on server",
            "CSR renders on server, SSR on client",
            "No difference",
            "CSR is faster always"
        ],
        correctAnswer: 0,
        explanation: "CSR runs in browser, SSR pre-renders on server."
    },
    {
        id: 464,
        question: "What is hydration in SSR?",
        options: [
            "Attaching React to pre-rendered HTML",
            "Re-rendering HTML completely",
            "Attaching Redux",
            "Attaching CSS"
        ],
        correctAnswer: 0,
        explanation: "Hydration attaches React event listeners to server HTML."
    },
    {
        id: 465,
        question: "What is useDeferredValue?",
        options: [
            "Defer re-rendering of non-urgent values",
            "Defer CSS",
            "Defer Redux",
            "Defer refs"
        ],
        correctAnswer: 0,
        explanation: "useDeferredValue lets you defer updating non-urgent values."
    },
    {
        id: 466,
        question: "What is tree shaking in React apps?",
        options: [
            "Eliminating unused code",
            "Eliminating refs",
            "Eliminating CSS",
            "Eliminating Redux"
        ],
        correctAnswer: 0,
        explanation: "Tree shaking removes unused exports during bundling."
    },
    {
        id: 467,
        question: "What is code splitting?",
        options: [
            "Breaking bundles into smaller chunks",
            "Breaking CSS",
            "Breaking Redux",
            "Breaking refs"
        ],
        correctAnswer: 0,
        explanation: "Code splitting improves loading by splitting bundles."
    },
    {
        id: 468,
        question: "What is lazy loading?",
        options: [
            "Loading resources only when needed",
            "Loading all at once",
            "Loading Redux only",
            "Loading refs only"
        ],
        correctAnswer: 0,
        explanation: "Lazy loading improves performance by deferring loads."
    },
    {
        id: 469,
        question: "What does webpack do for React apps?",
        options: [
            "Bundles modules and assets",
            "Manages Redux",
            "Manages refs",
            "Manages hydration"
        ],
        correctAnswer: 0,
        explanation: "Webpack bundles React app assets."
    },
    {
        id: 470,
        question: "What is Babel’s role in React?",
        options: [
            "Transpile JSX and modern JS to compatible JS",
            "Compile CSS",
            "Compile Redux",
            "Compile refs"
        ],
        correctAnswer: 0,
        explanation: "Babel compiles JSX and ES6+ to browser-compatible JS."
    },
    {
        id: 471,
        question: "What is hot module replacement?",
        options: [
            "Update modules without full reload",
            "Update Redux only",
            "Update CSS only",
            "Update refs only"
        ],
        correctAnswer: 0,
        explanation: "HMR lets React apps update without page refresh."
    },
    {
        id: 472,
        question: "What is the main benefit of Vite?",
        options: [
            "Fast dev server with ES modules",
            "Better Redux",
            "Better CSS",
            "Better refs"
        ],
        correctAnswer: 0,
        explanation: "Vite is faster because it uses native ES modules in dev."
    },
    {
        id: 473,
        question: "What does React DOM diffing algorithm optimize?",
        options: [
            "Minimizes DOM mutations",
            "Minimizes Redux actions",
            "Minimizes CSS",
            "Minimizes hydration"
        ],
        correctAnswer: 0,
        explanation: "Diffing minimizes DOM updates for better performance."
    },
    {
        id: 474,
        question: "What is key difference between Angular and React?",
        options: [
            "React is library, Angular is framework",
            "React uses TypeScript, Angular does not",
            "Angular uses JSX, React does not",
            "No difference"
        ],
        correctAnswer: 0,
        explanation: "React is a UI library, Angular is a full framework."
    },
    {
        id: 475,
        question: "What is React Native?",
        options: [
            "Framework for building native mobile apps with React",
            "Framework for SSR",
            "Framework for Redux",
            "Framework for hydration"
        ],
        correctAnswer: 0,
        explanation: "React Native builds iOS/Android apps with React concepts."
    },
    {
        id: 476,
        question: "What language is used in React Native?",
        options: ["JavaScript", "Java", "Swift", "Kotlin"],
        correctAnswer: 0,
        explanation: "React Native apps are written in JavaScript and compiled to native."
    },
    {
        id: 477,
        question: "What is JSX transformed into in React Native?",
        options: ["Native UI elements", "HTML", "CSS", "DOM"],
        correctAnswer: 0,
        explanation: "JSX in React Native maps to native UI widgets."
    },
    {
        id: 478,
        question: "What is Expo in React Native?",
        options: [
            "A toolkit for developing React Native apps",
            "A Redux library",
            "A hydration library",
            "A CSS framework"
        ],
        correctAnswer: 0,
        explanation: "Expo simplifies React Native development with tooling and APIs."
    },
    {
        id: 479,
        question: "What is the main advantage of React Native over hybrid apps?",
        options: [
            "Closer to native performance",
            "Smaller bundle size",
            "Easier Redux",
            "Better CSS"
        ],
        correctAnswer: 0,
        explanation: "React Native compiles to native code for better performance than web views."
    },
    {
        id: 480,
        question: "What is Fast Refresh in React Native?",
        options: [
            "Live reloading of components during dev",
            "Redux reload",
            "CSS reload",
            "Ref reload"
        ],
        correctAnswer: 0,
        explanation: "Fast Refresh updates RN components without losing state."
    },
    {
        id: 481,
        question: "What is React Navigation used for?",
        options: [
            "Routing and navigation in React Native apps",
            "Routing for web apps",
            "Redux store",
            "Refs"
        ],
        correctAnswer: 0,
        explanation: "React Navigation handles screens and navigation in RN."
    },
    {
        id: 482,
        question: "What is gesture handler in RN?",
        options: [
            "Library for handling touch gestures",
            "Redux tool",
            "Hydration library",
            "CSS tool"
        ],
        correctAnswer: 0,
        explanation: "React Native Gesture Handler provides robust touch handling."
    },
    {
        id: 483,
        question: "What is AsyncStorage in RN?",
        options: [
            "Storage system for persisting key-value pairs",
            "Redux state",
            "Hydration store",
            "CSS store"
        ],
        correctAnswer: 0,
        explanation: "AsyncStorage is a persistent, async key-value store in RN."
    },
    {
        id: 484,
        question: "What is Metro bundler?",
        options: [
            "Bundler for React Native apps",
            "Bundler for Next.js",
            "Bundler for CRA",
            "Bundler for Angular"
        ],
        correctAnswer: 0,
        explanation: "Metro is the JavaScript bundler used by React Native."
    },
    {
        id: 485,
        question: "What is Hermes?",
        options: [
            "A JavaScript engine optimized for React Native",
            "A Redux library",
            "A CSS library",
            "A hydration engine"
        ],
        correctAnswer: 0,
        explanation: "Hermes is a JS engine optimized for RN apps."
    },
    {
        id: 486,
        question: "What is the difference between Expo managed and bare workflow?",
        options: [
            "Managed abstracts native code, bare gives full control",
            "Managed is for Redux, bare is for CSS",
            "Managed is for web, bare for mobile",
            "No difference"
        ],
        correctAnswer: 0,
        explanation: "Expo managed workflow hides native code, bare exposes it."
    },
    {
        id: 487,
        question: "What is RN bridge?",
        options: [
            "Mechanism for communication between JS and native code",
            "Bridge between React and Redux",
            "Bridge between CSS and HTML",
            "Bridge between JSX and DOM"
        ],
        correctAnswer: 0,
        explanation: "The bridge enables JS code to call native APIs in RN."
    },
    {
        id: 488,
        question: "What is the drawback of React Native?",
        options: [
            "Performance overhead due to JS-native bridge",
            "Too small bundle size",
            "Too few libraries",
            "Too strict typing"
        ],
        correctAnswer: 0,
        explanation: "JS-native bridge can introduce performance issues in RN."
    },
    {
        id: 489,
        question: "What is Fabric in RN?",
        options: [
            "New rendering engine for React Native",
            "New Redux store",
            "New hydration library",
            "New CSS framework"
        ],
        correctAnswer: 0,
        explanation: "Fabric is the upcoming rendering system for RN."
    },
    {
        id: 490,
        question: "What is TurboModules in RN?",
        options: [
            "Improved way of accessing native modules",
            "Redux modules",
            "Hydration modules",
            "CSS modules"
        ],
        correctAnswer: 0,
        explanation: "TurboModules improve RN’s native module system."
    },
    {
        id: 491,
        question: "What is the use of FlatList in RN?",
        options: [
            "Efficiently render long lists",
            "Render Redux state",
            "Render refs",
            "Render hydration"
        ],
        correctAnswer: 0,
        explanation: "FlatList is optimized for rendering large scrollable lists."
    },
    {
        id: 492,
        question: "What is SectionList in RN?",
        options: [
            "List with grouped sections",
            "List with CSS",
            "List with Redux",
            "List with refs"
        ],
        correctAnswer: 0,
        explanation: "SectionList displays lists with grouped headers."
    },
    {
        id: 493,
        question: "What is the benefit of VirtualizedList?",
        options: [
            "Base for FlatList and SectionList to handle big data",
            "Redux optimization",
            "CSS optimization",
            "Hydration optimization"
        ],
        correctAnswer: 0,
        explanation: "VirtualizedList renders only visible items for performance."
    },
    {
        id: 494,
        question: "What is PanResponder in RN?",
        options: [
            "Gesture system for handling complex touches",
            "Redux system",
            "CSS system",
            "Hydration system"
        ],
        correctAnswer: 0,
        explanation: "PanResponder coordinates multiple gesture interactions."
    },
    {
        id: 495,
        question: "What is React Native Reanimated?",
        options: [
            "Animation library for RN",
            "Redux library",
            "Hydration library",
            "CSS library"
        ],
        correctAnswer: 0,
        explanation: "Reanimated provides smooth, native-driven animations."
    },
    {
        id: 496,
        question: "What is the main goal of React Native Skia?",
        options: [
            "Render high-performance 2D graphics in RN",
            "Render Redux",
            "Render CSS",
            "Render hydration"
        ],
        correctAnswer: 0,
        explanation: "Skia enables fast, custom graphics in RN apps."
    },
    {
        id: 497,
        question: "What is the purpose of useWindowDimensions in RN?",
        options: [
            "Get current window’s width/height",
            "Get Redux state",
            "Get CSS values",
            "Get hydration state"
        ],
        correctAnswer: 0,
        explanation: "useWindowDimensions returns screen width/height for responsive layouts."
    },
    {
        id: 498,
        question: "What is SafeAreaView in RN?",
        options: [
            "A component that renders content within safe bounds of devices",
            "A Redux provider",
            "A CSS container",
            "A hydration wrapper"
        ],
        correctAnswer: 0,
        explanation: "SafeAreaView ensures UI isn’t hidden by notches/status bars."
    },

    {
        id: 499,
        question: "What does React 18’s concurrent rendering improve most?",
        options: [
            "User-perceived responsiveness",
            "Bundle size",
            "Redux setup",
            "JSX parsing"
        ],
        correctAnswer: 0,
        explanation: "Concurrent rendering prioritizes urgent updates to keep apps responsive."
    },
    {
        id: 500,
        question: "What is the main philosophy of React?",
        options: [
            "UI is a function of state",
            "UI is a function of DOM",
            "UI is a function of CSS",
            "UI is a function of Redux"
        ],
        correctAnswer: 0,
        explanation: "React is based on the principle: UI = f(state)."
    }

];
