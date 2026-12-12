// ICONS: we use react-icons/si (Simple Icons) with an explicit brand colour for each one.
// Some brand colours are black/near-black (Express, Next.js, Vercel, shadcn...) and would
// vanish on a dark background, so those are set to soft white below.
import {
  Layers,
  Monitor,
  Network,
  Rocket,
  Server,
  Database,
  Upload,
} from "lucide-react";
import {
  SiAngular, SiAxios, SiCloudinary, SiCss, SiDjango, SiExpress, SiGit, SiGithub,
  SiHtml5, SiJavascript, SiJsonwebtokens, SiLaravel, SiLucide, SiMongodb, SiMongoose,
  SiNetlify, SiNextdotjs, SiNodedotjs, SiNodemon, SiNpm, SiPostman, SiRender, SiReact,
  SiReactrouter, SiRubyonrails, SiShadcnui, SiTailwindcss, SiVercel, SiVite, SiVuedotjs,
} from "react-icons/si";

const SOFT = "#E2E8F0"; // for brands whose official colour is black
const BLUE = "#60A5FA"; // for concepts without a brand logo

export const TECH = {
  html: { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  css: { name: "CSS3", icon: SiCss, color: "#8A5CD6" },
  js: { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  react: { name: "React", icon: SiReact, color: "#61DAFB" },
  vite: { name: "Vite", icon: SiVite, color: "#A855F7" },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  shadcn: { name: "shadcn/ui", icon: SiShadcnui, color: SOFT },
  lucide: { name: "Lucide", icon: SiLucide, color: "#F56565" },
  router: { name: "React Router", icon: SiReactrouter, color: "#F44250" },
  axios: { name: "Axios", icon: SiAxios, color: "#7C5CFF" },

  node: { name: "Node.js", icon: SiNodedotjs, color: "#6CC24A" },
  express: { name: "Express", icon: SiExpress, color: SOFT },
  rest: { name: "REST APIs", icon: Network, color: BLUE },
  jwt: { name: "JWT Auth", icon: SiJsonwebtokens, color: "#D63AFF" },
  middleware: { name: "Middleware", icon: Layers, color: BLUE },
  multer: { name: "File Uploads", icon: Upload, color: BLUE },
  nodemon: { name: "Nodemon", icon: SiNodemon, color: "#76D04B" },

  mongodb: { name: "MongoDB", icon: SiMongodb, color: "#4DB33D" },
  mongoose: { name: "Mongoose", icon: SiMongoose, color: "#E0524D" },
  cloudinary: { name: "Cloudinary", icon: SiCloudinary, color: "#4F6BFF" },

  git: { name: "Git", icon: SiGit, color: "#F05032" },
  github: { name: "GitHub", icon: SiGithub, color: SOFT },
  postman: { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  render: { name: "Render", icon: SiRender, color: SOFT },
  vercel: { name: "Vercel", icon: SiVercel, color: SOFT },
  netlify: { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
  npm: { name: "npm", icon: SiNpm, color: "#E0443E" },

  next: { name: "Next.js", icon: SiNextdotjs, color: SOFT },
  angular: { name: "Angular", icon: SiAngular, color: "#DD0031" },
  vue: { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D" },
  django: { name: "Django", icon: SiDjango, color: "#44B78B" },
  laravel: { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  rails: { name: "Ruby on Rails", icon: SiRubyonrails, color: "#E0393E" },
};

export const SKILL_AREAS = [
  {
    title: "Frontend Development",
    icon: Monitor,
    text: "Responsive, accessible interfaces built with React, Tailwind CSS and shadcn/ui.",
    techs: ["react", "tailwind", "shadcn", "vite"],
  },
  {
    title: "Backend Development",
    icon: Server,
    text: "REST APIs with Node and Express: authentication, authorization, middleware and file handling.",
    techs: ["node", "express", "jwt", "rest"],
  },
  {
    title: "Database Design",
    icon: Database,
    text: "NoSQL data modelling with MongoDB and Mongoose, built to stay clean as products grow.",
    techs: ["mongodb", "mongoose", "cloudinary"],
  },
  {
    title: "Deployment & Tooling",
    icon: Rocket,
    text: "Shipping to production, testing APIs and fixing the real-world issues that appear after launch.",
    techs: ["git", "postman", "render", "github"],
  },
];

export const TECH_GROUPS = [
  { title: "Frontend", items: ["html", "css", "js", "react", "vite", "tailwind", "shadcn", "lucide", "router", "axios"] },
  { title: "Backend", items: ["node", "express", "rest", "jwt", "middleware", "multer", "nodemon"] },
  { title: "Database & Media", items: ["mongodb", "mongoose", "cloudinary"] },
  { title: "Tools & Deployment", items: ["git", "github", "postman", "render", "vercel", "netlify", "npm"] },
];

export const EXPLORED = ["next", "angular", "vue", "django", "laravel", "rails"];