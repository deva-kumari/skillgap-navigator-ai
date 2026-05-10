export const ROLES = [
  "Data Analyst",
  "Software Developer",
  "Web Developer",
  "Data Scientist",
  "Machine Learning Engineer",
  "Cybersecurity Analyst",
  "Cloud Engineer",
  "UI/UX Designer",
] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_SKILLS: Record<Role, string[]> = {
  "Data Analyst": ["SQL", "Excel", "Python", "Tableau", "Power BI", "Statistics", "Data Cleaning", "R", "ETL", "Data Visualization"],
  "Software Developer": ["Python", "Java", "C++", "Git", "REST APIs", "Data Structures", "Algorithms", "SQL", "Docker", "CI/CD"],
  "Web Developer": ["HTML", "CSS", "JavaScript", "React", "Node.js", "TypeScript", "REST APIs", "Git", "MongoDB", "Responsive Design"],
  "Data Scientist": ["Python", "R", "Machine Learning", "Statistics", "Deep Learning", "NLP", "TensorFlow", "SQL", "Data Visualization", "Feature Engineering"],
  "Machine Learning Engineer": ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Deep Learning", "MLOps", "Docker", "SQL", "Feature Engineering", "Model Deployment"],
  "Cybersecurity Analyst": ["Network Security", "SIEM", "Firewalls", "Penetration Testing", "Linux", "Cryptography", "Incident Response", "Python", "Risk Assessment", "Compliance"],
  "Cloud Engineer": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux", "Networking", "Serverless"],
  "UI/UX Designer": ["Figma", "Sketch", "Adobe XD", "User Research", "Wireframing", "Prototyping", "Design Systems", "HTML", "CSS", "Accessibility"],
};

export const ROLE_COURSES: Record<string, { skill: string; title: string; platform: string; duration: string; level: string; url: string }[]> = {
  "Data Analyst": [
    { skill: "SQL", title: "SQL for Data Science", platform: "Coursera", duration: "4 weeks", level: "Beginner", url: "https://coursera.org" },
    { skill: "Tableau", title: "Tableau 2024 A-Z", platform: "Udemy", duration: "8 hours", level: "Beginner", url: "https://udemy.com" },
    { skill: "Python", title: "Python for Data Analysis", platform: "YouTube", duration: "6 hours", level: "Intermediate", url: "https://youtube.com" },
    { skill: "Power BI", title: "Microsoft Power BI Desktop", platform: "Udemy", duration: "12 hours", level: "Beginner", url: "https://udemy.com" },
    { skill: "Statistics", title: "Statistics with Python", platform: "Coursera", duration: "5 weeks", level: "Intermediate", url: "https://coursera.org" },
  ],
  "Software Developer": [
    { skill: "Python", title: "Complete Python Bootcamp", platform: "Udemy", duration: "22 hours", level: "Beginner", url: "https://udemy.com" },
    { skill: "Data Structures", title: "Algorithms & Data Structures", platform: "Coursera", duration: "6 weeks", level: "Intermediate", url: "https://coursera.org" },
    { skill: "Docker", title: "Docker Mastery", platform: "Udemy", duration: "10 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "Git", title: "Git Complete Guide", platform: "YouTube", duration: "4 hours", level: "Beginner", url: "https://youtube.com" },
    { skill: "CI/CD", title: "GitHub Actions CI/CD", platform: "YouTube", duration: "3 hours", level: "Intermediate", url: "https://youtube.com" },
  ],
  "Web Developer": [
    { skill: "React", title: "React - The Complete Guide", platform: "Udemy", duration: "48 hours", level: "Beginner", url: "https://udemy.com" },
    { skill: "TypeScript", title: "Understanding TypeScript", platform: "Udemy", duration: "15 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "Node.js", title: "The Complete Node.js Developer", platform: "Udemy", duration: "35 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "MongoDB", title: "MongoDB University", platform: "Coursera", duration: "4 weeks", level: "Beginner", url: "https://coursera.org" },
    { skill: "CSS", title: "Advanced CSS and Sass", platform: "Udemy", duration: "28 hours", level: "Intermediate", url: "https://udemy.com" },
  ],
  "Data Scientist": [
    { skill: "Machine Learning", title: "Machine Learning by Andrew Ng", platform: "Coursera", duration: "11 weeks", level: "Intermediate", url: "https://coursera.org" },
    { skill: "Deep Learning", title: "Deep Learning Specialization", platform: "Coursera", duration: "16 weeks", level: "Advanced", url: "https://coursera.org" },
    { skill: "NLP", title: "NLP with Python", platform: "Udemy", duration: "12 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "TensorFlow", title: "TensorFlow Developer Certificate", platform: "Coursera", duration: "8 weeks", level: "Intermediate", url: "https://coursera.org" },
    { skill: "Feature Engineering", title: "Feature Engineering for ML", platform: "YouTube", duration: "5 hours", level: "Intermediate", url: "https://youtube.com" },
  ],
  "Machine Learning Engineer": [
    { skill: "PyTorch", title: "PyTorch for Deep Learning", platform: "Udemy", duration: "23 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "MLOps", title: "MLOps Fundamentals", platform: "Coursera", duration: "6 weeks", level: "Advanced", url: "https://coursera.org" },
    { skill: "Model Deployment", title: "Deploy ML Models with Flask", platform: "YouTube", duration: "4 hours", level: "Intermediate", url: "https://youtube.com" },
    { skill: "TensorFlow", title: "TensorFlow Advanced Techniques", platform: "Coursera", duration: "8 weeks", level: "Advanced", url: "https://coursera.org" },
    { skill: "Docker", title: "Docker for Data Science", platform: "Udemy", duration: "8 hours", level: "Intermediate", url: "https://udemy.com" },
  ],
  "Cybersecurity Analyst": [
    { skill: "Network Security", title: "CompTIA Security+", platform: "Coursera", duration: "8 weeks", level: "Beginner", url: "https://coursera.org" },
    { skill: "Penetration Testing", title: "Ethical Hacking Complete", platform: "Udemy", duration: "16 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "SIEM", title: "SIEM & SOC Fundamentals", platform: "YouTube", duration: "6 hours", level: "Beginner", url: "https://youtube.com" },
    { skill: "Cryptography", title: "Applied Cryptography", platform: "Coursera", duration: "5 weeks", level: "Advanced", url: "https://coursera.org" },
    { skill: "Incident Response", title: "Incident Response & Handling", platform: "Udemy", duration: "10 hours", level: "Intermediate", url: "https://udemy.com" },
  ],
  "Cloud Engineer": [
    { skill: "AWS", title: "AWS Solutions Architect", platform: "Udemy", duration: "27 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "Kubernetes", title: "Kubernetes for Beginners", platform: "YouTube", duration: "8 hours", level: "Beginner", url: "https://youtube.com" },
    { skill: "Terraform", title: "HashiCorp Terraform Associate", platform: "Coursera", duration: "5 weeks", level: "Intermediate", url: "https://coursera.org" },
    { skill: "Docker", title: "Docker & Kubernetes Complete", platform: "Udemy", duration: "22 hours", level: "Intermediate", url: "https://udemy.com" },
    { skill: "Serverless", title: "AWS Lambda & Serverless", platform: "Udemy", duration: "12 hours", level: "Intermediate", url: "https://udemy.com" },
  ],
  "UI/UX Designer": [
    { skill: "Figma", title: "Figma UI UX Design Essentials", platform: "Udemy", duration: "14 hours", level: "Beginner", url: "https://udemy.com" },
    { skill: "User Research", title: "UX Research & Strategy", platform: "Coursera", duration: "4 weeks", level: "Beginner", url: "https://coursera.org" },
    { skill: "Prototyping", title: "Rapid Prototyping", platform: "YouTube", duration: "3 hours", level: "Beginner", url: "https://youtube.com" },
    { skill: "Design Systems", title: "Building Design Systems", platform: "Coursera", duration: "4 weeks", level: "Intermediate", url: "https://coursera.org" },
    { skill: "Accessibility", title: "Web Accessibility Guidelines", platform: "Udemy", duration: "6 hours", level: "Intermediate", url: "https://udemy.com" },
  ],
};

export const ROLE_INTERVIEW_QUESTIONS: Record<string, Record<string, { question: string; type: string }[]>> = {
  "Data Analyst": {
    SQL: [
      { question: "Explain the difference between INNER JOIN and LEFT JOIN.", type: "Technical" },
      { question: "Write a query to find the top 5 highest salaries.", type: "Coding" },
      { question: "What is database normalization? Explain 1NF, 2NF, and 3NF.", type: "Technical" },
    ],
    Tableau: [
      { question: "Explain the difference between a dimension and a measure.", type: "Technical" },
      { question: "How would you create a calculated field in Tableau?", type: "Scenario" },
    ],
    Statistics: [
      { question: "Explain the Central Limit Theorem and its importance.", type: "Technical" },
      { question: "What is the difference between Type I and Type II errors?", type: "Technical" },
    ],
  },
  "Software Developer": {
    "Data Structures": [
      { question: "Explain the time complexity of common operations on a hash table.", type: "Technical" },
      { question: "Implement a binary search algorithm.", type: "Coding" },
    ],
    Docker: [
      { question: "What is the difference between a Docker image and a container?", type: "Technical" },
      { question: "Explain multi-stage builds and their benefits.", type: "Scenario" },
    ],
    "CI/CD": [
      { question: "Design a CI/CD pipeline for a microservices application.", type: "Scenario" },
      { question: "What is the difference between continuous delivery and continuous deployment?", type: "Technical" },
    ],
  },
  "Web Developer": {
    React: [
      { question: "Explain the virtual DOM and reconciliation process.", type: "Technical" },
      { question: "What are React hooks? Compare useState and useReducer.", type: "Technical" },
      { question: "Build a debounced search input component.", type: "Coding" },
    ],
    TypeScript: [
      { question: "Explain generics and when you would use them.", type: "Technical" },
      { question: "What is the difference between interface and type?", type: "Technical" },
    ],
  },
  "Data Scientist": {
    "Machine Learning": [
      { question: "Explain the bias-variance tradeoff.", type: "Technical" },
      { question: "How would you handle imbalanced datasets?", type: "Scenario" },
    ],
    "Deep Learning": [
      { question: "Explain backpropagation in neural networks.", type: "Technical" },
      { question: "Compare CNNs and RNNs with use cases.", type: "Technical" },
    ],
  },
  "Machine Learning Engineer": {
    MLOps: [
      { question: "Describe an end-to-end ML pipeline you would build.", type: "Scenario" },
      { question: "How do you monitor model drift in production?", type: "Technical" },
    ],
    PyTorch: [
      { question: "Explain autograd and computational graphs in PyTorch.", type: "Technical" },
      { question: "How would you implement a custom dataset and dataloader?", type: "Coding" },
    ],
  },
  "Cybersecurity Analyst": {
    "Network Security": [
      { question: "Explain the OSI model and common attacks at each layer.", type: "Technical" },
      { question: "How would you respond to a DDoS attack?", type: "Scenario" },
    ],
    "Penetration Testing": [
      { question: "Describe the phases of a penetration test.", type: "Technical" },
      { question: "What is the difference between black-box and white-box testing?", type: "Technical" },
    ],
  },
  "Cloud Engineer": {
    AWS: [
      { question: "Explain the shared responsibility model in AWS.", type: "Technical" },
      { question: "Design a highly available architecture on AWS.", type: "Scenario" },
    ],
    Kubernetes: [
      { question: "Explain Pods, Services, and Deployments.", type: "Technical" },
      { question: "How would you troubleshoot a CrashLoopBackOff error?", type: "Scenario" },
    ],
  },
  "UI/UX Designer": {
    Figma: [
      { question: "How do you create and manage design tokens in Figma?", type: "Technical" },
      { question: "Explain auto layout and its use cases.", type: "Technical" },
    ],
    "User Research": [
      { question: "Describe your user research process for a new feature.", type: "Scenario" },
      { question: "What is the difference between qualitative and quantitative research?", type: "Technical" },
    ],
  },
};

export const LEARNING_GRAPHS: Record<string, { nodes: string[]; edges: [string, string][] }> = {
  "Data Analyst": {
    nodes: ["Excel", "SQL", "Python", "Statistics", "Tableau", "Power BI", "Data Cleaning", "ETL", "Data Visualization", "R"],
    edges: [["Excel", "SQL"], ["SQL", "Python"], ["Python", "Statistics"], ["Statistics", "Data Visualization"], ["Data Visualization", "Tableau"], ["Data Visualization", "Power BI"], ["SQL", "ETL"], ["SQL", "Data Cleaning"], ["Python", "R"]],
  },
  "Software Developer": {
    nodes: ["Python", "Java", "C++", "Git", "Data Structures", "Algorithms", "SQL", "REST APIs", "Docker", "CI/CD"],
    edges: [["Python", "Data Structures"], ["Data Structures", "Algorithms"], ["Python", "SQL"], ["SQL", "REST APIs"], ["Git", "CI/CD"], ["REST APIs", "Docker"], ["Docker", "CI/CD"], ["Java", "Data Structures"], ["C++", "Algorithms"]],
  },
  "Web Developer": {
    nodes: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "REST APIs", "Git", "MongoDB", "Responsive Design"],
    edges: [["HTML", "CSS"], ["CSS", "JavaScript"], ["JavaScript", "TypeScript"], ["JavaScript", "React"], ["JavaScript", "Node.js"], ["Node.js", "REST APIs"], ["Node.js", "MongoDB"], ["CSS", "Responsive Design"], ["Git", "React"]],
  },
  "Data Scientist": {
    nodes: ["Python", "R", "Statistics", "Machine Learning", "Deep Learning", "NLP", "TensorFlow", "SQL", "Data Visualization", "Feature Engineering"],
    edges: [["Python", "Statistics"], ["Statistics", "Machine Learning"], ["Machine Learning", "Deep Learning"], ["Deep Learning", "NLP"], ["Machine Learning", "Feature Engineering"], ["Deep Learning", "TensorFlow"], ["Python", "SQL"], ["Python", "Data Visualization"], ["Python", "R"]],
  },
  "Machine Learning Engineer": {
    nodes: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Deep Learning", "MLOps", "Docker", "SQL", "Feature Engineering", "Model Deployment"],
    edges: [["Python", "Scikit-learn"], ["Scikit-learn", "Deep Learning"], ["Deep Learning", "TensorFlow"], ["Deep Learning", "PyTorch"], ["Python", "Feature Engineering"], ["TensorFlow", "Model Deployment"], ["Docker", "MLOps"], ["Model Deployment", "MLOps"], ["Python", "SQL"]],
  },
  "Cybersecurity Analyst": {
    nodes: ["Linux", "Network Security", "Firewalls", "SIEM", "Penetration Testing", "Cryptography", "Incident Response", "Python", "Risk Assessment", "Compliance"],
    edges: [["Linux", "Network Security"], ["Network Security", "Firewalls"], ["Network Security", "SIEM"], ["SIEM", "Incident Response"], ["Network Security", "Penetration Testing"], ["Penetration Testing", "Cryptography"], ["Incident Response", "Risk Assessment"], ["Risk Assessment", "Compliance"], ["Linux", "Python"]],
  },
  "Cloud Engineer": {
    nodes: ["Linux", "Networking", "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "Serverless"],
    edges: [["Linux", "Networking"], ["Networking", "AWS"], ["Networking", "Azure"], ["Networking", "GCP"], ["AWS", "Docker"], ["Docker", "Kubernetes"], ["Kubernetes", "Terraform"], ["Terraform", "CI/CD"], ["AWS", "Serverless"]],
  },
  "UI/UX Designer": {
    nodes: ["User Research", "Wireframing", "Prototyping", "Figma", "Sketch", "Adobe XD", "Design Systems", "HTML", "CSS", "Accessibility"],
    edges: [["User Research", "Wireframing"], ["Wireframing", "Prototyping"], ["Prototyping", "Figma"], ["Prototyping", "Sketch"], ["Prototyping", "Adobe XD"], ["Figma", "Design Systems"], ["HTML", "CSS"], ["CSS", "Accessibility"], ["Design Systems", "Accessibility"]],
  },
};
