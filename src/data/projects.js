// To add a project: copy one object below. status: 'Completed' | 'In Development' | 'Proposed'.
// github / live: add real URLs only when they exist (buttons stay hidden while null).
// image: e.g. '/images/projects/expense-tracker.png' (file placed in public/images/projects/).
export const PROJECTS = [
  { id: 'evam-sms', title: 'Evam Academy Student Management System', category: 'Desktop Application', status: 'Completed',
    description: 'A desktop-based student management application developed to support the management of student information and administrative operations in an educational institution.',
    features: ['Student registration', 'Student information management', 'Database integration', 'Administrative operations', 'Student record management'],
    tech: ['Java', 'NetBeans', 'MySQL'], image: null,
    github: 'https://github.com/Wamathai-hub/evam-student-management-system', live: null },
  { id: 'evam-website', title: 'Evam Academy Website', category: 'Web Development', status: 'Completed',
    description: 'A responsive school website designed to establish an online presence for an educational institution and provide visitors with information about the school.',
    features: ['Homepage', 'About section', 'School information', 'Responsive navigation', 'Contact information', 'Responsive layout'],
    tech: ['HTML', 'CSS', 'JavaScript'], image: null,
    github: 'https://github.com/Wamathai-hub/evam-junior-school', live: null },
  { id: 'expense-tracker', title: 'Personal Expense Tracker', category: 'Personal Finance Application', status: 'In Development', // TODO: set the real status
    description: 'A personal finance management application designed to help users record expenses, monitor spending habits, manage budgets and understand their financial activity.',
    features: ['Record income and expenses', 'Categorize transactions', 'Track daily, weekly and monthly spending', 'Set budgets', 'View financial summaries', 'Visualize expenses using charts', 'Dashboard with spending insights'],
    tech: ['React', 'JavaScript', 'CSS'], image: null,
    github: 'https://github.com/Wamathai-hub/personal-expense-tracker', live: null },
  { id: 'study-planner', title: 'Student Study Planner', category: 'Productivity Application', status: 'In Development', // TODO: set the real status
    description: 'A student productivity application designed to help learners organize academic activities, manage deadlines, track tasks and monitor their study progress.',
    features: ['Add, edit and delete tasks', 'Set assignment deadlines', 'Manage examination schedules', 'Track task completion', 'Monitor study progress', 'View upcoming deadlines', 'Dashboard with task summaries'],
    tech: ['React', 'JavaScript', 'Node.js'], image: null, github: null, live: null },
  { id: 'disciplinary-cms', title: 'University Student Disciplinary Case Management and Tracking System', category: 'Academic Information System', status: 'Proposed',
    description: 'A proposed web-based system designed to support the recording, tracking and management of university disciplinary cases through different administrative stages.',
    features: ['Case registration', 'Reference number generation', 'Case assignment', 'Investigation tracking', 'Hearing scheduling', 'Document management', 'Notifications', 'Case status tracking', 'Administrative reports', 'Audit trail'],
    tech: ['React', 'Node.js', 'Express.js', 'MySQL'], image: null, github: null, live: null },
  { id: 'portfolio', title: 'Personal Portfolio Website', category: 'Personal Branding and Web Development', status: 'In Development',
    description: 'My personal professional portfolio website designed to showcase my background, technical abilities, projects, interests and professional identity.',
    features: ['Professional introduction', 'About Me', 'Featured projects', 'Technical skills', 'Contact section', 'GitHub and LinkedIn integration', 'Responsive design'],
    tech: ['React', 'JavaScript', 'HTML', 'CSS'], image: null, github: 'https://github.com/Wamathai-hub/mary-wamathai-portfolio', live: null },
]