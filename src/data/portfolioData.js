export const portfolioConfig = {
  name: 'Durgesh Tiwari',
  initials: 'DT',
  roleTitle: 'MCA Student | Full Stack Developer | AI/ML Enthusiast',
  heroHeading: "Hi, I'm Durgesh Tiwari",
  heroIntro:
    'I build modern web applications and intelligent solutions using software development and machine learning technologies. I enjoy solving problems, learning new technologies, and creating practical projects.',
  aboutDescription:
    'I am an MCA student at Birla Institute of Technology, Mesra, with a strong interest in software development, web technologies, and artificial intelligence. I enjoy building practical applications, solving programming problems, and exploring new technologies. My goal is to develop reliable and innovative software solutions while continuously improving my technical skills.',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Durgesh_Tiwari_Resume.pdf',
  images: {
    profile: {
      src: '/assets/profile.jpg',
      alt: 'Durgesh Tiwari — Professional Profile Photo',
      placeholderPath: 'public/assets/profile.jpg',
    },
    about: {
      src: '/assets/about.jpg',
      alt: 'Durgesh Tiwari — Software Development Workspace',
      placeholderPath: 'public/assets/about.jpg',
    },
  },
  contact: {
    email: 'durgeshtiwari1116@gmail.com',
    isEmailPlaceholder: false,
    github: 'https://github.com/durgesh1016',
    githubLabel: 'github.com/durgesh1016',
    linkedin: 'https://www.linkedin.com/in/durgesh-tiwari-1873b5330/',
    linkedinLabel: 'linkedin.com/in/durgesh-tiwari-1873b5330',
    isLinkedinPlaceholder: false,
    // Optional: Add a Formspree or Web3Forms endpoint URL (e.g., "https://formspree.io/f/xxxxxxx")
    // to make the contact form submit directly from the browser.
    formEndpoint: '',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'cyan',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Java', iconKey: 'java' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'C', iconKey: 'c' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'blue',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'purple',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'cyan',
    skills: [
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'blue',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Postman', iconKey: 'postman' },
    ],
  },
];

export const projects = [
  {
    id: 'inventory-management',
    title: 'Inventory Management System',
    category: 'MERN Stack',
    description:
      'A web-based inventory management application that helps manage products, track inventory, and perform CRUD operations through a user-friendly interface.',
    technologies: ['MERN Stack', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Add, edit, view, and delete products',
      'Product inventory tracking',
      'React-based user interface',
      'REST API integration',
      'MongoDB database',
    ],
    githubUrl: 'https://github.com/durgesh1016/inventory',
    liveUrl: '', // Add live demo URL when deployed
    image: '/assets/inventory.png',
    placeholderPath: 'public/assets/inventory.png',
    accent: 'cyan',
  },
  {
    id: 'vendor-recommendation',
    title: 'Intelligent Product Profiling and Vendor Recommendation System',
    category: 'AI / NLP Recommendation',
    description:
      'An intelligent procurement support system that analyzes product requirements, profiles vendors, filters vendors based on mandatory conditions, and ranks suitable vendors using weighted scoring and recommendation techniques.',
    technologies: ['Python', 'Machine Learning', 'NLP', 'TF-IDF', 'Cosine Similarity'],
    features: [
      'Product requirement profiling',
      'Vendor profile management',
      'Mandatory requirement filtering',
      'Vendor ranking and recommendation',
      'Explainable recommendation results',
    ],
    githubUrl: '', // Add repository link when available
    liveUrl: '', // Add live demo URL when deployed
    image: '/assets/vendor-system.png',
    placeholderPath: 'public/assets/vendor-system.png',
    accent: 'blue',
  },
  {
    id: 'ai-resume-screening',
    title: 'AI Resume Screening System',
    category: 'Machine Learning & Streamlit',
    description:
      'An AI-powered resume screening application that analyzes resumes, extracts relevant information, and matches candidate profiles with job requirements to support recruitment and candidate shortlisting.',
    technologies: ['Python', 'Machine Learning', 'Scikit-learn', 'NLP', 'Streamlit'],
    features: [
      'Resume text extraction and preprocessing',
      'Resume classification',
      'Job description matching',
      'Candidate screening',
      'Streamlit dashboard',
    ],
    githubUrl: '', // Add repository link when available
    liveUrl: '', // Add live demo URL when deployed
    image: '/assets/resume-screening.png',
    placeholderPath: 'public/assets/resume-screening.png',
    accent: 'purple',
  },
];

export const educationList = [
  {
    id: 'mca',
    degree: 'MCA – Master of Computer Applications',
    institution: 'Birla Institute of Technology, Mesra',
    level: 'Postgraduate Degree',
    // Optional editable fields — leave empty or update with your real details
    duration: '',
    highlights: 'Focus on Software Engineering, Full Stack Development, Data Structures, and AI/ML.',
  },
  {
    id: 'bca',
    degree: 'BCA – Bachelor of Computer Applications',
    institution: 'Mahatma Gandhi Kashi Vidyapith',
    level: 'Undergraduate Degree',
    // Optional editable fields — leave empty or update with your real details
    duration: '',
    highlights: 'Foundation in Computer Applications, Programming Languages, DBMS, and Core CS.',
  },
];

export const achievementsAndExperience = [
  {
    id: 'certifications',
    category: 'Technical Certifications',
    iconKey: 'award',
    isPlaceholder: false,
    items: [
      {
        title: 'Web Design & Development Certification',
        subtitle: 'NSDC – Skill India Digital Hub (SIDH) • February 1, 2026',
        description:
          'Completed the online skilling course offered by NSDC through Skill India Digital Hub covering website structure, frontend design principles, and web development concepts (3 Hours 39 Minutes).',
        credentialId: 'Authorized by Skill India Digital Hub',
        certificateUrl: '/certificates/nsdc-web-design.jpg',
      },
    ],
  },
  {
    id: 'academic',
    category: 'Academic Achievements',
    iconKey: 'graduation',
    isPlaceholder: false,
    items: [
      {
        title: 'DST Sponsored 5-Day Workshop: Smart Cities',
        subtitle: 'BIT Mesra, Off-Campus Jaipur • November 3–7, 2025',
        description:
          'Awarded Certificate of Participation for the Department of Science & Technology (Government of Rajasthan) sponsored workshop on "Smart Cities: Integration of Technology for Sustainable Urban Development".',
        credentialId: 'DST Rajasthan • IIC',
        certificateUrl: '/certificates/smart-cities-workshop.jpg',
      },
    ],
  },
  {
    id: 'internship',
    category: 'Internship Experience',
    iconKey: 'briefcase',
    isPlaceholder: false,
    items: [
      {
        title: 'Web Development Intern',
        subtitle: 'Corizo • 05 July 2024 – 05 August 2024',
        description:
          'Completed a Web Development internship building responsive, user-friendly web pages with HTML, CSS, and JavaScript, implementing dynamic forms and client-side validation, and debugging frontend code.',
        credentialId: 'Wipro DICE ID: CRZ63289',
        certificateUrl: '/certificates/corizo-internship.pdf',
      },
    ],
  },
];
