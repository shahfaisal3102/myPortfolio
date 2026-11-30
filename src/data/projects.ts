import type {EnrichedRepository, LocalRepoOverride} from '../types/portfolio';

/**
 * Editable local metadata & curated descriptions for repositories that do not
 * have a GitHub description set, plus pinned repository selections.
 */
export const localRepoOverrides: Record<string, LocalRepoOverride> = {
  'project-management': {
    repoName: 'project-management',
    description:
      'Full-stack project management monorepo built with React, TypeScript, Mantine UI, and TanStack Query on the frontend, backed by Express 5, Prisma ORM, PostgreSQL, Argon2, and Swagger API docs.',
    categories: ['Full Stack', 'Frontend', 'Backend'],
    technologies: ['React', 'TypeScript', 'Mantine', 'Node.js', 'PostgreSQL', 'Prisma'],
    pinned: true,
    highlights: [
      'Separate TypeScript workspaces for React frontend and Express 5 backend',
      'PostgreSQL persistence via Prisma ORM with Argon2 hashing and Jose JWT auth',
      'Swagger OpenAPI specification and Zod request validation',
    ],
    architectureNotes:
      'Verified from shahfaisal3102/project-management (/frontend and /backend package.json).',
  },
  'ems-frontend': {
    repoName: 'ems-frontend',
    description:
      'Responsive Employee Management System SPA built with Angular and PrimeNG featuring authentication, CRUD workflows, route guards, and JSON Server REST integration.',
    categories: ['Frontend'],
    technologies: ['Angular', 'TypeScript', 'PrimeNG', 'REST APIs'],
    pinned: true,
    highlights: [
      'Angular CLI application using PrimeNG tables and reactive form validation',
      'Authentication routing and complete employee directory CRUD operations',
    ],
  },
  Library_management_frappe_app: {
    repoName: 'Library_management_frappe_app',
    description:
      'Custom Frappe Framework application built with Python and Bench tooling to manage library books, members, and circulation workflows.',
    categories: ['Backend', 'Full Stack'],
    technologies: ['Python', 'Frappe', 'ERPNext', 'MySQL'],
    pinned: true,
    highlights: [
      'Custom DocTypes and Python server-side lifecycle hooks',
      'Installable via Frappe Bench CLI with pre-commit formatting',
    ],
  },
  'Credit-card-fraud-detection-using-machine-learning': {
    repoName: 'Credit-card-fraud-detection-using-machine-learning',
    description:
      'Machine learning fraud detection pipeline handling imbalanced financial transaction datasets with XGBoost and TensorFlow/Keras Autoencoder models.',
    categories: ['Machine Learning', 'Data Analytics'],
    technologies: ['Python', 'XGBoost', 'Autoencoder', 'Scikit-learn'],
    pinned: true,
    highlights: [
      'Combines supervised XGBoost classification with unsupervised Autoencoder anomaly detection',
      'Reproducible notebook workflow on imbalanced credit card logs',
    ],
  },
  'Time-series-analysis-with-cryptocurrency': {
    repoName: 'Time-series-analysis-with-cryptocurrency',
    description:
      'Ethereum cryptocurrency time-series analysis and forecasting app built with Python, statsmodels ARIMA, Random Forest regression, and Streamlit.',
    categories: ['Data Analytics', 'Machine Learning'],
    technologies: ['Python', 'ARIMA', 'Pandas', 'Scikit-learn', 'Streamlit'],
    pinned: true,
    highlights: [
      'ARIMA statistical forecasting paired with lag-engineered Random Forest regression',
      'Interactive Streamlit interface powered by coin_Ethereum.csv',
    ],
  },
  'Customer-Churn-Prediction': {
    repoName: 'Customer-Churn-Prediction',
    description:
      'Predictive churn analytics web app comparing Logistic Regression, Random Forest, and XGBoost classifiers with Scikit-learn preprocessing in Streamlit.',
    categories: ['Machine Learning', 'Data Analytics'],
    technologies: ['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'Streamlit'],
    pinned: true,
    highlights: [
      'Benchmarks Logistic Regression, Random Forest, and XGBoost models',
      'LabelEncoder and StandardScaler preprocessing deployed in Streamlit',
    ],
  },
  'Sales-dashboard-using-power-bi': {
    repoName: 'Sales-dashboard-using-power-bi',
    description:
      'Interactive Power BI sales analytics dashboard visualizing regional revenue, product mix, and executive business KPIs.',
    categories: ['Data Analytics'],
    technologies: ['Power BI', 'DAX', 'Data Visualization'],
  },
  'Disease-prediction-webapp-ML': {
    repoName: 'Disease-prediction-webapp-ML',
    description:
      'Multi-disease prediction Streamlit web application for Diabetes, Heart Disease, and Chronic Kidney Disease using Logistic Regression and Random Forest.',
    categories: ['Machine Learning'],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
  },
  'Book-recommendation-system-using-ML': {
    repoName: 'Book-recommendation-system-using-ML',
    description:
      'Collaborative filtering book recommendation engine built with K-Nearest Neighbors, pivot similarity matrices, and Streamlit.',
    categories: ['Machine Learning'],
    technologies: ['Python', 'KNN', 'Pandas', 'NumPy', 'Streamlit'],
  },
  'Netflix-data-analysis': {
    repoName: 'Netflix-data-analysis',
    description:
      'Exploratory data analysis of Netflix movie metadata using Python, Pandas, and Matplotlib to examine genre frequency, ratings, and release trends.',
    categories: ['Data Analytics'],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Jupyter Notebook'],
  },
  TimeNest: {
    repoName: 'TimeNest',
    description:
      'Cross-platform Ionic + Angular + Capacitor TypeScript mobile and web application.',
    categories: ['Frontend', 'Full Stack'],
    technologies: ['Ionic', 'Angular', 'TypeScript', 'Capacitor'],
  },
  'Auth-System': {
    repoName: 'Auth-System',
    description:
      'Angular TypeScript authentication system implementing structured user sign-in and route protection flows.',
    categories: ['Frontend'],
    technologies: ['Angular', 'TypeScript', 'Authentication'],
  },
  ecommerce: {
    repoName: 'ecommerce',
    description:
      'TypeScript e-commerce web storefront featuring modular product grids, collection filters, cart drawer, and product modal workflows.',
    categories: ['Frontend', 'Full Stack'],
    technologies: ['React', 'TypeScript', 'UI Architecture'],
  },
  'student-management': {
    repoName: 'student-management',
    description:
      'React and Vite frontend application for managing student records and academic workflows.',
    categories: ['Frontend'],
    technologies: ['React', 'JavaScript', 'Vite'],
  },
  'Weather-app': {
    repoName: 'Weather-app',
    description:
      'React and Vite weather application integrating forecast lookups with a responsive interface.',
    categories: ['Frontend'],
    technologies: ['React', 'JavaScript', 'REST APIs'],
  },
  'Tekton-Theme': {
    repoName: 'Tekton-Theme',
    description:
      'Custom Frappe application enhancing theme switching functionality with addon themes.',
    categories: ['Frontend', 'Backend'],
    technologies: ['Frappe', 'CSS', 'ERPNext'],
  },
  portfolio: {
    repoName: 'portfolio',
    description:
      'Previous Angular CLI personal portfolio website deployed at faisal-31.netlify.app.',
    categories: ['Frontend'],
    technologies: ['Angular', 'TypeScript', 'CSS'],
  },
  'Practice-web': {
    repoName: 'Practice-web',
    description:
      'JavaScript web engineering practice and component experimentation repository.',
    categories: ['Frontend'],
    technologies: ['JavaScript', 'HTML', 'CSS'],
  },
  shahfaisal3102: {
    repoName: 'shahfaisal3102',
    description:
      'GitHub profile README introducing skills across Angular, React, Frappe/ERPNext, Python, SQL, and Power BI.',
    categories: ['Full Stack'],
    technologies: ['Markdown', 'Profile README'],
  },
};

export const fallbackPinnedRepos: EnrichedRepository[] = [
  {
    id: 'fallback-project-management',
    name: 'project-management',
    fullName: 'shahfaisal3102/project-management',
    htmlUrl: 'https://github.com/shahfaisal3102/project-management',
    homepageUrl: null,
    description: localRepoOverrides['project-management'].description,
    descriptionSource: 'curated',
    language: 'TypeScript',
    topics: [],
    categories: ['Full Stack', 'Frontend', 'Backend'],
    technologies: localRepoOverrides['project-management'].technologies,
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-18T10:05:16Z',
    pushedAt: '2026-11-18T10:05:16Z',
    createdAt: '2026-11-18T10:05:10Z',
    pinned: true,
    highlights: localRepoOverrides['project-management'].highlights,
  },
  {
    id: 'fallback-ems',
    name: 'ems-frontend',
    fullName: 'shahfaisal3102/ems-frontend',
    htmlUrl: 'https://github.com/shahfaisal3102/ems-frontend',
    homepageUrl: null,
    description: localRepoOverrides['ems-frontend'].description,
    descriptionSource: 'curated',
    language: 'TypeScript',
    topics: [],
    categories: ['Frontend'],
    technologies: localRepoOverrides['ems-frontend'].technologies,
    stars: 0,
    forks: 0,
    updatedAt: '2026-05-15T11:26:39Z',
    pushedAt: '2026-05-15T11:26:39Z',
    createdAt: '2026-05-15T11:26:39Z',
    pinned: true,
  },
  {
    id: 'fallback-frappe',
    name: 'Library_management_frappe_app',
    fullName: 'shahfaisal3102/Library_management_frappe_app',
    htmlUrl: 'https://github.com/shahfaisal3102/Library_management_frappe_app',
    homepageUrl: null,
    description: localRepoOverrides['Library_management_frappe_app'].description,
    descriptionSource: 'curated',
    language: 'Python',
    topics: [],
    categories: ['Backend', 'Full Stack'],
    technologies: localRepoOverrides['Library_management_frappe_app'].technologies,
    stars: 0,
    forks: 0,
    updatedAt: '2025-12-18T10:53:14Z',
    pushedAt: '2025-12-18T10:53:14Z',
    createdAt: '2025-12-18T10:53:14Z',
    pinned: true,
  },
  {
    id: 'fallback-fraud',
    name: 'Credit-card-fraud-detection-using-machine-learning',
    fullName:
      'shahfaisal3102/Credit-card-fraud-detection-using-machine-learning',
    htmlUrl:
      'https://github.com/shahfaisal3102/Credit-card-fraud-detection-using-machine-learning',
    homepageUrl: null,
    description:
      localRepoOverrides['Credit-card-fraud-detection-using-machine-learning']
        .description,
    descriptionSource: 'curated',
    language: 'Jupyter Notebook',
    topics: [],
    categories: ['Machine Learning', 'Data Analytics'],
    technologies:
      localRepoOverrides['Credit-card-fraud-detection-using-machine-learning']
        .technologies,
    stars: 0,
    forks: 0,
    updatedAt: '2025-03-24T19:27:36Z',
    pushedAt: '2025-03-24T19:27:33Z',
    createdAt: '2025-03-24T16:46:09Z',
    pinned: true,
  },
  {
    id: 'fallback-crypto',
    name: 'Time-series-analysis-with-cryptocurrency',
    fullName: 'shahfaisal3102/Time-series-analysis-with-cryptocurrency',
    htmlUrl:
      'https://github.com/shahfaisal3102/Time-series-analysis-with-cryptocurrency',
    homepageUrl: null,
    description:
      localRepoOverrides['Time-series-analysis-with-cryptocurrency'].description,
    descriptionSource: 'curated',
    language: 'Python',
    topics: [],
    categories: ['Data Analytics', 'Machine Learning'],
    technologies:
      localRepoOverrides['Time-series-analysis-with-cryptocurrency'].technologies,
    stars: 0,
    forks: 0,
    updatedAt: '2025-04-27T11:09:38Z',
    pushedAt: '2025-04-27T11:09:38Z',
    createdAt: '2025-04-27T11:09:38Z',
    pinned: true,
  },
  {
    id: 'fallback-churn',
    name: 'Customer-Churn-Prediction',
    fullName: 'shahfaisal3102/Customer-Churn-Prediction',
    htmlUrl: 'https://github.com/shahfaisal3102/Customer-Churn-Prediction',
    homepageUrl: null,
    description: localRepoOverrides['Customer-Churn-Prediction'].description,
    descriptionSource: 'curated',
    language: 'Python',
    topics: [],
    categories: ['Machine Learning', 'Data Analytics'],
    technologies: localRepoOverrides['Customer-Churn-Prediction'].technologies,
    stars: 0,
    forks: 0,
    updatedAt: '2025-05-26T19:36:48Z',
    pushedAt: '2025-05-26T19:36:45Z',
    createdAt: '2025-05-26T19:31:21Z',
    pinned: true,
  },
];
