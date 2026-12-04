// Course content.
// To add or change a course or lesson, edit this list only.
// Lesson IDs must stay unique and must never be renamed,
// because saved progress refers to them.

export const COURSES = [
  {
    id: "website",
    name: "Website Development",
    icon: "🌐",
    description: "Learning HTML, CSS and JavaScript.",
    lessons: [
      { id: "w1", title: "HTML Basics" },
      { id: "w2", title: "CSS Colors and Fonts" },
      { id: "w3", title: "CSS Layout with Flexbox" },
      { id: "w4", title: "JavaScript Basics" },
      { id: "w5", title: "Responsive Design for Phones" }
    ]
  },
  {
    id: "app",
    name: "App Development",
    icon: "📱",
    description: "Learning React and mobile applications.",
    lessons: [
      { id: "a1", title: "React Components" },
      { id: "a2", title: "React State and Props" },
      { id: "a3", title: "Mobile App Basics" },
      { id: "a4", title: "Publishing Your App" }
    ]
  },
  {
    id: "agent",
    name: "AI Agent Development",
    icon: "🤖",
    description: "Learning AI automation and agents.",
    lessons: [
      { id: "g1", title: "What Is an AI Agent?" },
      { id: "g2", title: "Calling AI Models with APIs" },
      { id: "g3", title: "Prompt Writing Basics" },
      { id: "g4", title: "Giving Agents Tools" },
      { id: "g5", title: "Agent Memory and Planning" },
      { id: "g6", title: "Building Your First Agent" }
    ]
  }
];
