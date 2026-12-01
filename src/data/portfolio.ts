export const profile = {
  name: 'Joharisoa Ratsirarson',
  title: 'Senior Software Engineer · CI/CD Engineer',
  location: 'Antananarivo, Analamanga, Madagascar',
  email: 'ratsirarsonj@gmail.com',
  intro: 'I build backend services and automate the path from code review to production at Baobab Banque Madagascar.',
  bio: 'My work connects software development and operations. I design APIs, automate tests in UAT, and help teams release services reliably. My interests also include blockchain, big data, and artificial intelligence.',
  linkedin: 'https://www.linkedin.com/in/joharisoa-ratsirarson/',
  github: 'https://github.com/Junx2001',
  phone: '+261349140702'
};

export const experiences = [
  { company: 'Baobab Banque Madagascar', role: 'Senior Software Engineer · CI/CD Engineer', period: 'February 2025 – Present',
    description: 'I design REST APIs for internal and external clients, build services in Node.js, TypeScript and Java, and maintain the pipelines that deliver them to staging and production.',
    details: ['Migrated legacy pipelines to Jenkins and Argo CD with automated rollback, reducing deployment time by 60%.', 'Led the refactoring of core Node.js services, improving API response times by 35%.', 'Led Kubernetes adoption for production workloads and worked with platform teams on monitoring and incident response.', 'Mentor junior engineers, lead architecture discussions, and review code and automated tests.'] },
  { company: 'NextHope', role: 'Software Engineer', period: 'December 2022 – February 2025',
    description: 'Developed web and mobile applications with AngularJS and Laravel. Built backend APIs and used Amazon S3 and CloudFront for storage and content delivery.',
    details: ['Optimized the Moozik backend, integrated Firebase notifications, and used Redis and CloudFront for caching.', 'Led work on payment platforms and data pipelines using AWS Glue, Amazon EMR, and PySpark to support artists.'] },
  { company: 'BluePix', role: 'Full Stack Developer', period: 'July 2022 – January 2023',
    description: 'Worked on a social network for young Malagasy users to explore their interests in video games, music, art, and humor.', details: [] },
  { company: 'NextHope', role: 'Software Engineer Intern', period: 'June 2022 – November 2022',
    description: 'Developed the Ticketplace point-of-sale application, improving the sales workflow, interface, ergonomics, and performance. Also developed a dashboard integrating modules for customers and internal users.',
    details: ['Used React 17, AJAX/XHR, Seats.io, Django 3.2, MySQL 8, and Symfony 3.'] }
];

export const stack = {
  'Backend & applications': ['TypeScript','JavaScript','Node.js','Java','Python','PHP','Laravel','AngularJS','React','Django','Symfony','REST','OpenAPI / Swagger'],
  'Delivery & infrastructure': ['Jenkins','Argo CD','SonarQube','Docker','Kubernetes','Helm','Kustomize','AWS','Ansible','Terraform','Git','Linux'],
  'Data & cloud services': ['Databases','Data analysis','MySQL','Redis','Firebase','Amazon S3','Amazon CloudFront','AWS Glue','Amazon EMR','PySpark']
};

export const education = [
  ["Université Côte d’Azur",'Master 2 · Mobiquité, Base de Données et Système (MBDS), Computer Science','November 2023 – October 2024'],
  ['IT University, Antananarivo','Master 1 · Computer Software Engineering','December 2022 – September 2023'],
  ['IT University, Antananarivo','Bachelor’s degree · Computer Programming','September 2019 – November 2022'],
  ['ESCA Antanimena, Antananarivo','Scientific Baccalaureate','2005 – 2019']
];

export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', mark: 'aws', date: 'February 2024', issued: '2024-02', description: 'Covers AWS cloud concepts, core services, security, and pricing.' },
  { name: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp', mark: 'fcc', date: 'October 2023', issued: '2023-10', description: 'Demonstrates JavaScript problem-solving through projects that use algorithms and data structures.' },
  { name: 'TOEFL English Proficiency Certificate', issuer: 'ETS', mark: 'ets', date: 'July 2024', issued: '2024-07', description: 'The TOEFL iBT assessed my reading, listening, speaking, and writing in academic English.' }
];
export const languages = [
  { name: 'Malagasy', proficiency: 'Native or bilingual' },
  { name: 'French', proficiency: 'Full professional proficiency' },
  { name: 'English', proficiency: 'Professional working proficiency (CEFR C1)' }
];
