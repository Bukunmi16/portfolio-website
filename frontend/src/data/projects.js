import { Church, Wallet, UtensilsCrossed, Scissors, Pill, Hotel, PartyPopper, School, Stethoscope, Building2, Truck } from "lucide-react";
// import 

// status: "completed" | "in-progress"
// Leave `image` empty to use the generated cover. Add live/repo URLs to show the buttons.
export const PROJECTS = [
  {
    slug: "church-management-platform",
    title: "Church Management Platform",
    tagline: "A full-stack platform for running a church's people, departments and communication.",
    summary:
      "My largest project: a complete management system with secure authentication, department-based access control, notifications and media management.",
    overview: [
      "The Church Management Platform brings a church's day-to-day administration into one place. Different people see and do different things, so access is controlled by role and department.",
      "On the backend it is a Node and Express API backed by MongoDB. The frontend is built with React and shadcn/ui for a consistent, accessible interface.",
    ],
    status: "completed",
    featured: true,
    icon: Church,
    image: "https://res.cloudinary.com/jkjwwa8p/image/upload/v1791862184/follow_up.jpg",
    role: "Fullstack developer (design, backend, frontend, deployment)",
    stack: ["react", "tailwind", "shadcn", "node", "express", "mongodb", "mongoose", "jwt", "cloudinary", "multer"],
    features: [
      "JWT authentication",
      "Role and department-based authorization",
      "Email and in-app notifications",
      "Cloudinary media management",
      "Guest minister records with duplicate detection",
      "shadcn/ui interface",
    ],
    challenges: [
      { title: "Multipart form data", text: "Configured multer middleware so forms with file uploads and regular fields reach the controllers correctly." },
      { title: "Mongoose errors", text: "Tracked down and fixed schema, casting and validation errors to keep the API predictable." },
      { title: "Guest minister deduplication", text: "Built matching logic so the same visiting minister isn't stored twice." },
    ],
    links: { live: "https://rhemaogbomoso.vercel.app/", repo: "https://github.com/Bukunmi16/church-app/" },
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    tagline: "A deployed full-stack app for tracking personal spending.",
    summary:
      "A React and Node app with authenticated users, deployed to Render, built end to end from API to interface.",
    overview: [
      "The Expense Tracker lets users sign in and keep track of their spending. The React and Vite frontend talks to a Node and Express API, and both are deployed to Render.",
      "Getting it into production taught me a lot about the gap between local and live environments, which is documented in the challenges below.",
    ],
    status: "completed",
    featured: false,
    icon: Wallet,
    image: "",
    role: "Fullstack developer (API, frontend, deployment)",
    stack: ["react", "vite", "axios", "node", "express", "mongodb", "jwt", "render"],
    features: [
      "User authentication with bearer tokens",
      "Protected API routes with middleware",
      "Single-page app deployed on Render",
      "Separate frontend and backend deployments",
    ],
    challenges: [
      { title: "Attaching auth tokens", text: "Added an Axios request interceptor so every request carries the bearer token automatically." },
      { title: "ERR_HTTP_HEADERS_SENT", text: "Fixed an auth middleware bug caused by a missing return after sending a response." },
      { title: "SPA routing on Render", text: "Configured rewrites so client-side routes still work on refresh." },
      { title: "Cross-origin cookies", text: "Worked through Set-Cookie being blocked across origins between the two deployments." },
      { title: "Production build failure", text: "Resolved a Vite build failure caused by dependencies being misplaced in devDependencies." },
    ],
    links: { live: "https://expense-tracker-is2h.onrender.com/dashboard", repo: "https://github.com/Bukunmi16/expense-tracker" },
  },
  {
    slug: "eatery-ordering-app",
    title: "Eatery Ordering & Delivery App",
    tagline: "The first product in my series of industry-ready MERN apps.",
    summary:
      "An ordering and delivery app designed so restaurants and eateries can take orders online.",
    overview: [
      "This is the first of nine products I'm building, each designed for a specific type of business. The eatery app covers online ordering and delivery.",
      "It's being built so it can be set up quickly for a real eatery, which keeps every product in the series practical and ready to use.",
    ],
    status: "in-progress",
    featured: false,
    icon: UtensilsCrossed,
    image: "",
    role: "Fullstack developer",
    stack: ["react", "tailwind", "node", "express", "mongodb", "mongoose"],
    features: ["Online ordering", "Delivery flow", "Built to be reused across eateries"],
    challenges: [],
    links: { live: "", repo: "" },
  },
];

// The rest of the 9-product series (eatery is already in PROJECTS above).
export const ROADMAP = [
  { name: "Salons", icon: Scissors },
  { name: "Pharmacies", icon: Pill },
  { name: "Hotels", icon: Hotel },
  { name: "Event Centers", icon: PartyPopper },
  { name: "Schools", icon: School },
  { name: "Clinics", icon: Stethoscope },
  { name: "Real Estate", icon: Building2 },
  { name: "Transport & Logistics", icon: Truck },
];