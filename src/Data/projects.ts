import { Project } from "../types";
export const projectsData: Project[] = [
  {
    id: "004",
    title: "KaviosPix",
    description:
      "A modern cloud-based photo sharing and album management platform with secure authentication and intuitive user experience.",
    longDescription:
      "KaviosPix is a full-stack photo sharing application that allows users to securely authenticate with Google OAuth, create and manage albums, upload images, organize collections, comment on photos, update profiles, and manage content through a responsive interface with ownership-based access control.",

    tags: [
      "React.js",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "Context API",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "Multer",
      "JWT",
      "Google OAuth",
    ],

    features: [
      "Google OAuth Authentication",
      "JWT Authentication with HTTP-only Cookies",
      "Album CRUD",
      "Image Upload & Management",
      "Cloudinary Integration",
      "Comments",
      "User Profile Management",
      "Ownership-based Authorization",
      "Responsive UI",
      "Redux Toolkit State Management",
      "REST API",
    ],

    //to be filled
    liveVideo: "",
    imageUrl:
      "https://res.cloudinary.com/dmmjwiuz7/image/upload/v1784533942/KaviosPix_gblw1p.png",
    // -----------------------------

    expVideo:
      "https://drive.google.com/file/d/1dSMd0EvYSIMBNOcHZknsLC4ShK01fr2k/view?usp=sharing",

    frontendRepo: "https://github.com/sourjyendu-barik/KaviosPix.git",
    backendRepo: "https://github.com/sourjyendu-barik/KavioPx_backend.git",
    demoUrl: "https://kavios-pix-nine.vercel.app",

    featured: true,
  },
  {
    id: "003",

    title: "Book.com",

    description:
      "A full-stack online bookstore that provides seamless product discovery, shopping cart management, wishlist functionality, and a complete checkout experience.",

    longDescription:
      "Book.com is a full-stack e-commerce application built for browsing and purchasing books online. Users can explore books by category, search for titles, filter and sort products, view detailed product information, manage their wishlist and shopping cart, maintain multiple delivery addresses, and place orders through a streamlined checkout process. The application also includes order history, user profile management, responsive design, and a smooth shopping experience enhanced with loading states and action alerts.",

    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Bootstrap"],

    imageUrl:
      "https://res.cloudinary.com/dmmjwiuz7/image/upload/v1784534324/Books.Com_hdpcen.png",
    liveVideo: "",

    expVideo:
      "https://drive.google.com/file/d/1PRRAZNZkE5t93Kf-DSt1iaFgtly_hJeG/view",

    features: [
      "Product Listing & Search",
      "Category, Rating & Price Filters",
      "Product Details",
      "Wishlist Management",
      "Shopping Cart Management",
      "Address Management",
      "Checkout & Order Placement",
      "Order History",
      "User Profile",
      "Loading States & Alerts",
      "RESTful APIs",
      "Responsive Design",
    ],

    demoUrl: "https://books-com.vercel.app",

    backendRepo: "https://github.com/sourjyendu-barik/books.com.backend.git",

    frontendRepo: "https://github.com/sourjyendu-barik/books.com.git",

    featured: true,
  },
  {
    id: "002",

    title: "TaskPilot",

    description:
      "A full-stack project management application for organizing tasks, teams, and projects with secure authentication, collaborative workflows, and productivity analytics.",

    longDescription:
      "TaskPilot is a full-stack task management platform designed to help teams plan, organize, and track work efficiently. The application enables authenticated users to create tasks, assign multiple owners, organize work by projects and teams, categorize tasks with tags, and monitor progress through predefined workflow stages. It features URL-based filtering for shareable task views, project and team-centric dashboards, detailed task management, and interactive reports powered by Chart.js to visualize productivity, pending work, and completed tasks. JWT-based authentication secures protected routes, ensuring only authorized users can manage projects and tasks.",

    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Chart.js"],

    imageUrl:
      "https://res.cloudinary.com/dmmjwiuz7/image/upload/v1784534111/TaskPilot_aizusl.png",

    liveVideo: "",

    expVideo:
      "https://drive.google.com/file/d/1VuepR7ttcGLNPsh3DH_715gWb0kWj5K1/view",

    features: [
      "JWT Authentication",
      "User Registration & Login",
      "Task Management",
      "Project & Team Management",
      "Multi-Owner Task Assignment",
      "Custom Tags",
      "Task Status Workflow",
      "URL-Based Filtering",
      "Task Details & Updates",
      "Reports & Analytics",
      "Interactive Charts with Chart.js",
      "RESTful APIs",
      "Responsive Design",
    ],

    demoUrl: "https://taskpilot-livid.vercel.app",

    frontendRepo: "https://github.com/sourjyendu-barik/taskpilot.git",

    backendRepo: "https://github.com/sourjyendu-barik/Task_pilot.git",

    featured: true,
  },

  {
    id: "001",

    title: "Anvaya CRM",

    description:
      "A full-stack CRM platform for managing sales leads through a structured lifecycle with sales agent assignment, progress tracking, comments, and analytics.",

    longDescription:
      "Anvaya CRM is a full-stack Customer Relationship Management (CRM) application built to streamline lead management for sales teams. The platform enables users to create and organize leads, assign them to sales agents, monitor their progress through predefined sales stages, and maintain a complete history of interactions using comments and updates. It also provides URL-based filtering for quick navigation, grouped views by lead status and sales agent, and interactive dashboards with charts to visualize pipeline health, lead distribution, and sales performance. Designed with a responsive interface, Anvaya CRM helps teams efficiently manage and track the entire lead lifecycle.",

    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js"],

    imageUrl:
      "https://res.cloudinary.com/dmmjwiuz7/image/upload/v1784533134/avanya_ickaiz.png",
    liveVideo: "",

    expVideo:
      "https://drive.google.com/file/d/1ZXWM8OHIaxB-tECrRf7T1BRYJPkdFPCY/view",

    features: [
      "Lead Management",
      "Sales Agent Assignment",
      "Lead Status Workflow",
      "Lead Comments & Updates",
      "URL-Based Filtering",
      "Dashboard Analytics",
      "Lead Status View",
      "Sales Agent View",
      "Interactive Charts with Chart.js",
      "RESTful APIs",
      "Responsive Design",
    ],

    demoUrl: "https://avanya-frontend.vercel.app",

    frontendRepo: "https://github.com/sourjyendu-barik/avanya-frontend.git",

    backendRepo: "https://github.com/sourjyendu-barik/avanya-backend.git",

    featured: true,
  },
];
