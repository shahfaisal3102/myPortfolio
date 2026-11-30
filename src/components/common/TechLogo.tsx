import {
  IconApi,
  IconBrandAngular,
  IconBrandCss3,
  IconBrandGit,
  IconBrandGithub,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandNodejs,
  IconBrandPython,
  IconBrandReact,
  IconBrandTypescript,
  IconBrandVscode,
  IconChartAreaLine,
  IconChartBar,
  IconChartLine,
  IconDatabase,
  IconKey,
  IconLayersIntersect,
  IconLock,
  IconSql,
  IconUsersGroup,
} from '@tabler/icons-react';

interface TechLogoProps {
  name: string;
  size?: number;
}

export function TechLogo({name, size = 18}: TechLogoProps) {
  switch (name) {
    case 'React':
      return <IconBrandReact size={size} stroke={1.75} color="#61DAFB" />;
    case 'Angular':
      return <IconBrandAngular size={size} stroke={1.75} color="#DD0031" />;
    case 'TypeScript':
      return <IconBrandTypescript size={size} stroke={1.75} color="#3178C6" />;
    case 'JavaScript':
      return <IconBrandJavascript size={size} stroke={1.75} color="#F7DF1E" />;
    case 'HTML':
      return <IconBrandHtml5 size={size} stroke={1.75} color="#E34F26" />;
    case 'CSS':
      return <IconBrandCss3 size={size} stroke={1.75} color="#264DE4" />;
    case 'Mantine':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#339AF0" strokeWidth="1.7" />
          <path d="M7.5 15.5V9.5L12 13L16.5 9.5V15.5" stroke="#339AF0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Ionic':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#3880FF" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.8" fill="#3880FF" />
          <circle cx="18.2" cy="5.8" r="1.6" fill="#3880FF" />
        </svg>
      );
    case 'Node.js':
      return <IconBrandNodejs size={size} stroke={1.75} color="#5FA04E" />;
    case 'Express.js':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <text x="5.8" y="15" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            ex
          </text>
        </svg>
      );
    case 'NestJS':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3C7.5 3 4 6.6 4 11.2C4 16.4 8.3 20.5 13.5 20.5C17.2 20.5 20 17.8 20 14.3C20 11 17.4 8.7 14.2 8.7C11.4 8.7 9.4 10.6 9.4 13.1C9.4 15.1 10.8 16.5 12.6 16.5"
            stroke="#E0234E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'REST APIs':
      return <IconApi size={size} stroke={1.75} color="#CF9A1E" />;
    case 'Authentication':
      return <IconLock size={size} stroke={1.75} color="#3FB950" />;
    case 'OAuth 2.0':
      return <IconKey size={size} stroke={1.75} color="#58A6FF" />;
    case 'PostgreSQL':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="7" rx="7" ry="3.2" stroke="#4169E1" strokeWidth="1.65" />
          <path d="M5 7V16.5C5 18.3 8.1 19.7 12 19.7C15.9 19.7 19 18.3 19 16.5V7" stroke="#4169E1" strokeWidth="1.65" />
          <path d="M5 11.8C5 13.6 8.1 15 12 15C15.9 15 19 13.6 19 11.8" stroke="#4169E1" strokeWidth="1.4" />
        </svg>
      );
    case 'MySQL':
      return <IconDatabase size={size} stroke={1.75} color="#00758F" />;
    case 'SQL':
      return <IconSql size={size} stroke={1.75} color="#58A6FF" />;
    case 'Prisma':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M11.6 3.2L4.6 16.6C4.3 17.2 4.6 17.9 5.2 18.2L12.6 21C13.1 21.2 13.7 21 14 20.5L19.4 12.1C19.7 11.6 19.7 11 19.4 10.5L13 3.1C12.6 2.7 11.9 2.7 11.6 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12.2 3.5L13.2 20.6" stroke="#CF9A1E" strokeWidth="1.4" />
        </svg>
      );
    case 'Frappe':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="#0089FF" strokeWidth="1.65" />
          <path d="M8.5 8H16M8.5 12H14M8.5 8V16.5" stroke="#0089FF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ERPNext':
      return <IconLayersIntersect size={size} stroke={1.75} color="#0089FF" />;
    case 'HRMS':
      return <IconUsersGroup size={size} stroke={1.75} color="#3FB950" />;
    case 'Python':
      return <IconBrandPython size={size} stroke={1.75} color="#3776AB" />;
    case 'Pandas':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="6" y="4" width="2.4" height="7" rx="1" fill="currentColor" />
          <rect x="6" y="13" width="2.4" height="7" rx="1" fill="#CF9A1E" />
          <rect x="10.8" y="7" width="2.4" height="10" rx="1" fill="currentColor" />
          <rect x="15.6" y="4" width="2.4" height="16" rx="1" fill="#3776AB" />
        </svg>
      );
    case 'NumPy':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#4DABCF" strokeWidth="1.6" />
          <path d="M12 12L20 7.5M12 12L4 7.5M12 12V21" stroke="#4DABCF" strokeWidth="1.4" />
        </svg>
      );
    case 'Matplotlib':
      return <IconChartAreaLine size={size} stroke={1.75} color="#58A6FF" />;
    case 'Scikit-learn':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="9.5" cy="12" r="5.5" stroke="#F7931E" strokeWidth="1.6" />
          <circle cx="15" cy="12" r="4.5" stroke="#3499CD" strokeWidth="1.6" />
        </svg>
      );
    case 'XGBoost':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="5.5" r="2.2" stroke="#CF9A1E" strokeWidth="1.5" />
          <circle cx="6.5" cy="17.5" r="2.2" stroke="#8B949E" strokeWidth="1.5" />
          <circle cx="17.5" cy="17.5" r="2.2" stroke="#CF9A1E" strokeWidth="1.5" />
          <path d="M11 7.6L7.4 15.4M13 7.6L16.6 15.4" stroke="#8B949E" strokeWidth="1.4" />
        </svg>
      );
    case 'ARIMA':
      return <IconChartLine size={size} stroke={1.75} color="#CF9A1E" />;
    case 'Power BI':
      return <IconChartBar size={size} stroke={1.75} color="#F2C811" />;
    case 'Git':
      return <IconBrandGit size={size} stroke={1.75} color="#F05032" />;
    case 'GitHub':
      return <IconBrandGithub size={size} stroke={1.75} color="currentColor" />;
    case 'VS Code':
      return <IconBrandVscode size={size} stroke={1.75} color="#007ACC" />;
    case 'Postman':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="#FF6C37" strokeWidth="1.65" />
          <path d="M9.5 14.5L15.5 8.5M15.5 8.5H11M15.5 8.5V13" stroke="#FF6C37" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Swagger':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="#85EA2D" strokeWidth="1.65" />
          <path d="M9.5 8.5C8.5 8.5 8.2 9.5 8.5 10.5C8.8 11.4 7.8 12 7.5 12C7.8 12 8.8 12.6 8.5 13.5C8.2 14.5 8.5 15.5 9.5 15.5M14.5 8.5C15.5 8.5 15.8 9.5 15.5 10.5C15.2 11.4 16.2 12 16.5 12C16.2 12 15.2 12.6 15.5 13.5C15.8 14.5 15.5 15.5 14.5 15.5" stroke="#85EA2D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return <IconApi size={size} stroke={1.75} color="#CF9A1E" />;
  }
}
