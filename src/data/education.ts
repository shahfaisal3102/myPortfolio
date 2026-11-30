import type {CertificationItem, EducationItem} from '../types/portfolio';

export const educationList: EducationItem[] = [
  {
    id: 'btech-ymca',
    degree: 'B.Tech Computer Science Engineering',
    institution:
      'J.C. Bose University of Science and Technology, YMCA, Faridabad',
    period: '2021–2025',
    score: 'CGPA: 7.0',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Software Engineering',
      'Computer Networks',
    ],
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: 'cisco-data',
    issuer: 'Cisco Networking Academy',
    title: 'Data Analysis Essentials',
    category: 'Data Analytics',
  },
  {
    id: 'udemy-mysql',
    issuer: 'Udemy',
    title: 'MySQL Beginner to Advanced',
    category: 'Database & SQL',
  },
  {
    id: 'inforact-python',
    issuer: 'Inforact Solutions',
    title: 'Data Analytics Using Python',
    category: 'Python & Machine Learning',
  },
];
