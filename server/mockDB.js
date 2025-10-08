const courses = [
  {
    id: 1,
    title: "JavaScript Basics",
    description: "Learn the fundamentals of JavaScript programming.",
    instructor: "Jane Doe",
    duration: "2h 30m",
    imageUrl: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
    lessons: [
      { id: 101, title: "Introduction", duration: "10m" },
      { id: 102, title: "Variables & Data Types", duration: "20m" },
      { id: 103, title: "Functions", duration: "25m" },
      { id: 104, title: "DOM Manipulation", duration: "30m" }
    ]
  },
  {
    id: 2,
    title: "HTML & CSS Essentials",
    description: "Build beautiful web pages with HTML and CSS.",
    instructor: "John Smith",
    duration: "1h 45m",
    imageUrl: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
    lessons: [
      { id: 201, title: "HTML Structure", duration: "15m" },
      { id: 202, title: "Styling with CSS", duration: "20m" },
      { id: 203, title: "Responsive Design", duration: "25m" }
    ]
  },
  {
    id: 3,
    title: "Python for Beginners",
    description: "Start coding in Python with easy-to-follow lessons.",
    instructor: "Alice Lee",
    duration: "3h 10m",
    imageUrl: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
    lessons: [
      { id: 301, title: "Getting Started", duration: "15m" },
      { id: 302, title: "Variables & Data Types", duration: "20m" },
      { id: 303, title: "Control Flow", duration: "25m" },
      { id: 304, title: "Functions", duration: "30m" },
      { id: 305, title: "Working with Files", duration: "20m" }
    ]
  },
  {
    id: 4,
    title: "React for Beginners",
    description: "Build dynamic and interactive user interfaces with React.",
    instructor: "Emily White",
    duration: "4h 15m",
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
    lessons: [
      { id: 401, title: "Introduction to React & JSX", duration: "25m" },
      { id: 402, title: "Components and Props", duration: "30m" },
      { id: 403, title: "State and Lifecycle", duration: "40m" },
      { id: 404, title: "Handling Events", duration: "20m" },
      { id: 405, title: "Building a Simple App", duration: "60m" }
    ]
  },
  {
    id: 5,
    title: "Node.js & Express",
    description: "Create powerful and scalable back-end APIs with Node.js and Express.",
    instructor: "Michael Brown",
    duration: "3h 50m",
    imageUrl: "https://images.unsplash.com/photo-1566837945700-30057527ade0?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
    lessons: [
      { id: 501, title: "Introduction to Node.js", duration: "20m" },
      { id: 502, title: "Setting up an Express Server", duration: "30m" },
      { id: 503, title: "Routing", duration: "45m" },
      { id: 504, title: "Middleware", duration: "35m" },
      { id: 505, title: "Connecting to a Database", duration: "50m" }
    ]
  },
  {
    id: 6,
    title: "Introduction to SQL",
    description: "Master the language of databases and learn to manage and query data.",
    instructor: "David Green",
    duration: "2h 0m",
    imageUrl: "https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
    lessons: [
      { id: 601, title: "What is a Database?", duration: "15m" },
      { id: 602, title: "SELECT and FROM", duration: "25m" },
      { id: 603, title: "Filtering with WHERE", duration: "30m" },
      { id: 604, title: "JOINing Tables", duration: "35m" },
      { id: 605, title: "Aggregate Functions", duration: "15m" }
    ]
  }
];

const users = [];
const user_progress = {}; // Using an object for easier lookup by userId

module.exports = { courses, users, user_progress };