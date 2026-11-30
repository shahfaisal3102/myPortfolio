import profilePhoto from '../assets/profile.png';
import type {PersonalInfo} from '../types/portfolio';

export const personalInfo: PersonalInfo = {
  brandName: 'FAISAL.DEV',
  username: 'shahfaisal3102',
  fullName: 'Shah Faisal Khan',
  roleTitle: 'Software Development Engineer',
  shortBio:
    'Software Development Engineer building full-stack web apps, Frappe/ERPNext enterprise workflows, and data-driven solutions.',
  location: 'India',
  currentCompany: 'Leapsys Software and Consulting Pvt. Ltd.',
  currentDuration: 'January 2026 – Present',
  email: 'shahfaisal3102@gmail.com',
  githubUrl: 'https://github.com/shahfaisal3102',
  linkedinUrl: 'https://www.linkedin.com/in/shah-faisal-khan-882965235',
  existingPortfolioUrl: 'https://faisal-31.netlify.app/',
  avatarFallbackUrl: profilePhoto,
  // Set to a verified asset URL (e.g. "/resume.pdf") when resume PDF is added
  resumeUrl: null,
  // Configure a Formspree / Web3Forms / backend endpoint URL to enable direct submissions
  contactFormEndpoint: null,
  overviewHeading:
    'Building software, solving problems, and exploring technology.',
  overviewDescription:
    "I'm Shah Faisal Khan, a Software Development Engineer passionate about creating scalable applications, intuitive user interfaces, and reliable software systems.",
  technicalHighlights: [
    {
      title: 'Frontend Engineering',
      summary:
        'React, Angular, TypeScript, and Mantine UI interfaces built for clarity and responsiveness.',
    },
    {
      title: 'Backend Development',
      summary:
        'Node.js, Express.js, NestJS, REST APIs, JWT authentication, and relational database design.',
    },
    {
      title: 'Enterprise Applications',
      summary:
        'Frappe Framework, ERPNext, HRMS customization, and system-to-system API integration.',
    },
    {
      title: 'Data Analytics',
      summary:
        'Python, SQL, Pandas, Scikit-learn, XGBoost, ARIMA forecasting, and Power BI reporting.',
    },
  ],
  aboutIntro: [
    "I'm Shah Faisal Khan, a Computer Science Engineering graduate and Software Development Engineer currently working at Leapsys Software and Consulting Pvt. Ltd.",
    'My work spans full-stack web development with React, Angular, TypeScript, and Node.js, enterprise customization in Frappe and ERPNext, and applied data analytics using Python and SQL.',
    'I enjoy writing maintainable code, structuring clean APIs and database schemas, and building developer-friendly interfaces that balance usability with engineering rigor.',
  ],
  interests: [
    'Exploring new web technologies and runtime architectures',
    'Building full-stack side projects and developer tooling',
    'Analyzing datasets and designing visual dashboards',
    'Studying software architecture and modular system design',
    'Refining modern frontend engineering workflows',
  ],
  contactHeading: "Let's build something together.",
};
