import { ExperienceItem } from "../types/types";

export const experienceData: ExperienceItem[] = [
  {
    title: "Frontend Developer",
    company: "WPP Production",
    date: "Jan 2025 - Present",
    description: `Developing and maintaining high-impact web interfaces for global advertising and marketing campaigns. Building multilingual and cross-platform web applications that support diverse localization requirements and deliver consistent user experiences across different markets.
    My responsibilities include implementing frontend solutions, optimizing application performance, ensuring cross-browser and cross-device compatibility, and maintaining high standards of code quality. I collaborate with creative, production, and technical teams to deliver scalable digital experiences aligned with project requirements.`,
    technology: "JavaScript - CSS - HTML - SVN - Python - Docker - VS Code",
    logo: "/img/wpp.jpg",
  },
  {
    title: "Frontend Team Lead",
    company: "Ekspar",
    date: "Nov 2023 - Jul 2024",
    description: `Led frontend development initiatives and coordinated the delivery of scalable, high-performance web applications within an Agile environment. Guided frontend development practices, established coding standards, and contributed to architectural decisions to improve code quality, maintainability, and application performance.
    Worked closely with backend developers and cross-functional teams to integrate complex APIs and data models into intuitive user interfaces. Focused on improving development workflows, enhancing user experience, and delivering reliable solutions for insurance technology (InsurTech) and claims management systems.`,
    technology:
      "React - TypeScript - Next.js - Vite - React Router - Redux - SWR - Sass - Tailwind CSS - HTML - CSS - JavaScript - Node.js - npm - Swagger - Git - VS Code - Azure DevOps",
    logo: "/img/ekspar.jpg",
  },
  {
    title: "Frontend Developer",
    company: "Hogarth",
    date: "Aug 2022 - Oct 2023",
    description: `Developed interactive and responsive web interfaces for global advertising and marketing campaigns. Built multilingual web applications tailored to different markets, ensuring consistency across languages, cultures, and localization requirements.
    Collaborated with creative and technical teams to transform campaign concepts into functional digital experiences. Focused on frontend performance optimization, cross-browser compatibility, and delivering maintainable solutions that aligned with project requirements and user expectations.`,
    technology: "HTML - CSS - JavaScript - SVN - Python - Docker - VS Code",
    logo: "/img/hogarth.jpg",
  },
  {
    title: "Frontend Developer",
    company: "T-Soft",
    date: "May 2018 - Aug 2022",
    description: `Developed and maintained e-commerce web interfaces, focusing on usability, performance, and seamless shopping experiences. Worked on key e-commerce components, including product pages, shopping carts, checkout processes, and responsive storefronts across different devices.
    Collaborated with backend developers and cross-functional teams to integrate APIs and third-party services, implement new features, and improve existing functionalities. Focused on frontend performance optimization, responsive design, and user experience improvements to support business objectives and enhance the overall digital commerce experience.`,
    technology:
      "Vue.js - Angular - Vue Router - Vuex - Sass - Bootstrap - HTML - CSS - JavaScript - jQuery - PHP - MySQL - Node.js - npm - Figma - Sketch - Adobe XD - Zeplin - VS Code - Trello",
    logo: "/img/tsoft.jpg",
  },
  {
    title: "Software Project Manager",
    company: "T-Soft",
    date: "May 2018 - Oct 2020",
    description: `Managed the end-to-end lifecycle of e-commerce software projects, from requirements analysis and project planning to development coordination and delivery. Worked closely with clients, developers, and cross-functional teams to define project requirements, prioritize tasks, manage timelines, and ensure alignment with business objectives.
    Coordinated development processes, monitored project progress, and facilitated communication between stakeholders to support timely and successful project delivery. Focused on improving workflows, managing project expectations, and delivering scalable software solutions that addressed client needs.`,
    technology: "Jira - Trello - Azure DevOps",
    logo: "/img/tsoft.jpg",
  },
  {
    title: "E-Commerce & Technology Trainer",
    company: "T-Soft",
    date: "May 2018 - Aug 2020",
    description: `Delivered training and provided guidance to businesses on e-commerce platforms, digital commerce operations, and technology-driven business processes. Helped individuals and businesses understand and effectively use e-commerce solutions, covering areas such as store management, web design, e-export, SEO, and digital marketing.
    Supported businesses in improving their digital commerce capabilities by sharing practical knowledge, explaining platform features, and providing guidance on optimizing online operations and customer experiences.`,
    technology:
      "E-Commerce - Web Development - Digital Marketing - Search Engine Optimization (SEO) - Web Design",
    logo: "/img/tsoft.jpg",
  },
  {
    title: "Software Developer",
    company: "MODEL BİLGİ İŞLEM",
    date: "Jun 2015 - Aug 2015",
    description: `Contributed to the development of ERP software solutions, focusing on modular application design and database integration. Developed customized modules to support business processes, improve data management, and enhance operational efficiency.
    Worked on integrating data across different system components and ensuring reliable communication between modules to support business operations.`,
    technology: "C - MySQL",
    logo: "/img/model.jpg",
  },
  {
    title: "Intern",
    company: "T-Soft",
    date: "Jun 2014 - Sep 2014",
    description: `Supported frontend development activities by building and maintaining user-friendly web interfaces. Assisted with product pages, checkout components, and other e-commerce functionalities while gaining hands-on experience in HTML, CSS, PHP, and MySQL.
    Contributed to testing, debugging, and maintaining frontend components, gaining practical experience in web development and e-commerce systems.`,
    technology: "HTML - CSS - PHP - MySQL - Photoshop",
    logo: "/img/tsoft.jpg",
  },
];

export const technologyIconMapping: { [key: string]: string } = {
  React: "logos:react",
  "Vue.js": "logos:vue",
  Angular: "logos:angular-icon",
  TypeScript: "logos:typescript-icon",
  "Next.js": "logos:nextjs-icon",
  Vite: "logos:vitejs",
  "React Router": "logos:react-router",
  "Vue Router": "logos:vue",
  Redux: "logos:redux",
  Vuex: "logos:vue",
  SWR: "logos:swr",
  Sass: "logos:sass",
  Bootstrap: "logos:bootstrap",
  "Tailwind CSS": "logos:tailwindcss-icon",
  HTML: "logos:html-5",
  CSS: "logos:css-3",
  JavaScript: "logos:javascript",
  jQuery: "logos:jquery",
  "Node.js": "logos:nodejs-icon",
  Python: "logos:python",
  PHP: "logos:php",
  C: "logos:c",
  MySQL: "logos:mysql",
  npm: "logos:npm-icon",
  SVN: "logos:subversion",
  Git: "logos:git-icon",
  Docker: "logos:docker-icon",
  Swagger: "logos:swagger",
  "Azure DevOps": "cib:azure-devops",
  Trello: "logos:trello",
  Jira: "logos:jira",
  Figma: "logos:figma",
  Sketch: "logos:sketch",
  "Adobe XD": "logos:adobe-xd",
  Zeplin: "logos:zeplin",
  "VS Code": "logos:visual-studio-code",
  BBEdit: "logos:apple-app-store",
  Photoshop: "logos:adobe-photoshop",
  "E-Commerce": "mdi:cart-outline",
  "Web Development": "mdi:code-tags",
  "Digital Marketing": "mdi:bullhorn-outline",
  "Search Engine Optimization (SEO)": "mdi:search-web",
  "Web Design": "mdi:palette-outline",
};
