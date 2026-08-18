export const profile = {
  firstName: "aditya",
  fullName: "Aditya Suresh Gorde",
  role: "Full Stack Developer",
  tagline:
    "a full stack developer driven by building clean, scalable and user-focused web applications",
  location: "Sangamner, Maharashtra, India",
  phone: "7757968481",
  email: "adityagorde72@gmail.com",
  linkedin: "https://www.linkedin.com/in/aditya-gorde-1b002a34b",
  github: "https://github.com/Adityagorde124",
  objective:
    "To build a career in Software Development by applying my technical knowledge and practical experience in developing, integrating and improving software applications while continuously learning new technologies.",
};

export const marqueeSkills = [
  "React.js",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "Redux Toolkit",
  "Node.js",
  "Express.js",
  "REST APIs",
  "JWT",
  "Prisma ORM",
  "MySQL",
  "HTML5",
  "CSS3",
  "JSX",
  "Async Thunk",
  "Middleware",
  "SQL",
  "CRUD",
  "Git",
  "GitHub",
  "C / C++",
  "Python",
  "Java",
  "VS Code",
];

export const skillGroups: { name: string; items: string; note?: string }[] = [
  {
    name: "Frontend",
    items: "HTML5, CSS3, JavaScript, React.js, Next.js, JSX, Tailwind CSS",
  },
  {
    name: "State Management",
    items: "Redux Toolkit, createAsyncThunk, global store patterns, API state handling",
  },
  {
    name: "Backend",
    items: "Node.js, Express.js, REST APIs, Middleware, JWT authentication",
    note: "Practical knowledge",
  },
  {
    name: "Database",
    items: "MySQL, Prisma ORM, SQL, CRUD operations, relational schema design",
    note: "Practical knowledge",
  },
  {
    name: "Programming & Tools",
    items: "C, C++, Python, Java, Git, GitHub, VS Code, MySQL Workbench",
  },
];

export const projects = [
  {
    name: "Ultra-Smart-Abacus Platform",
    category: "Management Platform",
    stack:
      "React.js · Next.js · Tailwind CSS · Redux Toolkit · Node.js · Express.js · Prisma · MySQL",
    points: [
      "Developed dashboards for Admin, Franchise, Teacher and Student roles across Student, Teacher, Attendance, Fees, Salary, Inventory, Payment and Notification modules.",
      "Implemented forms, validation, search, filters, tables, modals, API integration and Redux Toolkit state management.",
      "Worked with authentication, role-based access, file uploads, payment ledger, salary calculations and CSV / Excel exports.",
      "Practiced Node.js, Express.js, Prisma and MySQL while resolving frontend, API and database integration issues.",
    ],
    images: [
      "/images/proj-code.png",
      "/images/proj-mobile.png",
      "/images/proj-dashboard.png",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Science",
    score: "73.86%",
    place: "Savitribai Phule Pune University",
    year: "2025",
  },
  {
    degree: "HSC — First Class",
    score: "69%",
    place: "Modern College, Akole",
    year: "2022",
  },
  {
    degree: "SSC — Distinction",
    score: "73.80%",
    place: "Chhatrapati Shivaji Vidyalaya, Ganore",
    year: "2020",
  },
];

export const personalDetails = [
  ["Date of Birth", "05-04-2004"],
  ["Nationality", "Indian"],
  ["Gender", "Male"],
  ["Languages", "English, Marathi, Hindi"],
  ["Hobbies", "Drawing, Cooking"],
  ["Traits", "Innovative, Open-minded, Honest"],
];

export const declaration =
  "I hereby solemnly affirm that all the details furnished are true to the best of my knowledge. I shall carry myself in a manner that lends dignity to the organization and worthy enough of the person.";
