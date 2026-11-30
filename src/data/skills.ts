import type {SkillCategory} from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Component architecture, state management, and responsive UI',
    items: [
      {name: 'React', detail: 'Hooks & SPA architecture'},
      {name: 'Angular', detail: 'Enterprise SPAs & routing'},
      {name: 'TypeScript', detail: 'Strict static typing'},
      {name: 'JavaScript', detail: 'ES2022+ & async patterns'},
      {name: 'Mantine', detail: 'Design systems & theming'},
      {name: 'Ionic', detail: 'Cross-platform mobile UI'},
      {name: 'HTML', detail: 'Semantic accessible markup'},
      {name: 'CSS', detail: 'SCSS & CSS Modules'},
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'RESTful APIs, server frameworks, and authentication',
    items: [
      {name: 'Node.js', detail: 'Server runtime'},
      {name: 'Express.js', detail: 'REST APIs & middleware'},
      {name: 'NestJS', detail: 'Modular TypeScript APIs'},
      {name: 'REST APIs', detail: 'Integration & OpenAPI specs'},
      {name: 'Authentication', detail: 'JWT & Argon2 flows'},
      {name: 'OAuth 2.0', detail: 'Token & identity flows'},
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational schema design, querying, and ORMs',
    items: [
      {name: 'PostgreSQL', detail: 'Relational schemas'},
      {name: 'MySQL', detail: 'Structured business data'},
      {name: 'Prisma', detail: 'Type-safe ORM'},
      {name: 'SQL', detail: 'Joins, aggregations & CTEs'},
    ],
  },
  {
    id: 'enterprise',
    title: 'Enterprise',
    subtitle: 'ERP systems and business workflow customization',
    items: [
      {name: 'Frappe', detail: 'Custom apps & DocTypes'},
      {name: 'ERPNext', detail: 'Module customization'},
      {name: 'HRMS', detail: 'Employee & HR workflows'},
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'Data preprocessing, predictive modeling, and forecasting',
    items: [
      {name: 'Python', detail: 'Data & ML scripting'},
      {name: 'NumPy', detail: 'Numerical arrays'},
      {name: 'Pandas', detail: 'Dataframes & wrangling'},
      {name: 'Matplotlib', detail: 'Exploratory charts'},
      {name: 'Scikit-learn', detail: 'Classification & clustering'},
      {name: 'XGBoost', detail: 'Gradient boosting'},
      {name: 'ARIMA', detail: 'Time-series forecasting'},
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, API verification, and developer IDE',
    items: [
      {name: 'Git', detail: 'Version control'},
      {name: 'GitHub', detail: 'Repositories & collaboration'},
      {name: 'Postman', detail: 'API testing'},
      {name: 'Swagger', detail: 'OpenAPI docs'},
      {name: 'VS Code', detail: 'Primary IDE'},
    ],
  },
];
