export const Intro =
{
  "name": "Josette Rivera",
  "firstName": "Josette",
  "lastName": "Rivera",
  "greeting": "Hi, my name is",
  "role":"Software Engineer",
  "yearsOfExperience":"5",
  "startWorkingDate":"2021",
  "desiredRole": "Full Stack Developer & AI Focused Software Developer",
  "tagline": "I 123 build modern web applications, intelligent systems, and practical AI-powered tools that solve real problems.",
  "shortTagline": "Building modern web experiences and AI-powered solutions.",
  
  "introImgPath":"assets/home/intro_bg.png",

  "email": "josetterivera17@gmail.com", 
}

export const About = 
{
  "aboutDescription":"supporting and developing enterprise-level applications in production environments. Strong background in Java-based systems, production support, and full-stack development, with hands-on experience monitoring critical financial platforms, troubleshooting incidents, and ensuring system stability. With a proven ability to collaborate across teams to resolve issues efficiently and improve operational reliability.",

  "aboutMeFeatures": [
    {
      title: 'Problem Solver',
      text: 'I love breaking complex problems down and finding elegant solutions.',
      icon: 'bi bi-bullseye'
    },
    {
      title: 'Detail Oriented',
      text: 'I focus on writing clean, maintainable, and efficient code.',
      icon: 'bi bi-ui-checks-grid'
    },
    {
      title: 'Always Learning',
      text: 'I’m always exploring new technologies and improving my skills.',
      icon: 'bi bi-lightbulb'
    },
    {
      title: 'Collaborative Leader',
      text: 'I enjoy supporting teammates, sharing knowledge, and helping groups move forward.',
      icon: 'bi bi-people'
    }
  ]
}

export const Metrics = 
[
    {
      title: 'Projects Completed',
      value: '5+',
      icon: 'bi bi-box'
    },
    {
     title: 'Years of Experience',
      value: '5',
      icon: 'bi bi-briefcase'
    },
    {
      title: 'Technology',
      value: '#+',
      icon: 'bi bi-code-square'
    },
    {
      title: 'Commitment',
      value: '100%',
      icon: 'bi bi-star'
    }
]

export const Skills = 
[
  {
    "categoryTitle": "Frontend Development",
    "categoryIcon": "bi bi-display",
    "skills": [
      "Angular",
      "TypeScript",
      "HTML5 / CSS3 / SCSS",
      "Bootstrap",
      "Responsive Design"
    ]
  },
  {
    "categoryTitle": "Backend Development",
    "categoryIcon": "bi bi-hdd-stack",
    "skills": [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "Maven / Gradle"
    ]
  },
  {
    "categoryTitle": "AI & Data Systems",
    "categoryIcon": "bi bi-cpu",
    "skills": [
      "Python",
      "RAG Systems",
      "Machine Learning",
      "LangChain",
      "Vector Databases",
      "PyTorch Geometric"
    ]
  },
  {
    "categoryTitle": "Production Support",
    "categoryIcon": "bi bi-headset",
    "skills": [
      "Splunk",
      "Unix",
      "Incident Management",
      "Batch Monitoring",
      "Cassandra"
    ]
  },
  {
    "categoryTitle": "Tools & Workflow",
    "categoryIcon": "bi bi-tools",
    "skills": [
      "Git / GitHub",
      "Agile / Scrum",
      "Waterfall",
      "Postman",
      "Docker basics",
      "CI/CD basics"
    ]
  }
]

//contains job Experience 
export const JobExperience = 
[
  {
    id: "je1",
    role: "Software Engineer",
    category: "Full Time",
    tagLine:"",
    company: "Tata Consultancy Services",
    start: "2021",
    end: "2026",
    shortDescription: "Investigated and evaluated root causes of production issues, collaborating with teams to restore services efficiently",
    companyDescription:"",
    fullRoleDescription:[],
    skills: [
      "Angular",
      "TypeScript",
      "HTML5 / CSS3 / SCSS",
      "Bootstrap",
      "Responsive Design"
    ],
    lessonLearned:[]
  },
  {
    id: "je2",
    role: "Production Support Engineer",
    category: "Full Time",
    tagLine: "Supported critical financial data applications by troubleshooting production issues, monitoring system health, analyzing logs, and collaborating across teams to restore services efficiently.",

    company: "Tata Consultancy Services",
    start: "2021",
    end: "2026",

    shortDescription: "Investigated and evaluated root causes of production issues, collaborating with teams to restore services efficiently.",

    companyDescription: "Tata Consultancy Services is a global IT services, consulting, and business solutions company that partners with organizations across industries to support technology, operations, digital transformation, and enterprise application services.",
    
    fullRoleDescription: 
    [
      "Supported MPX and MAX applications in a production support environment, working with critical financial and data-heavy systems.",
      "Monitored production alerts, application health, service routes, batch jobs, and system behavior to identify issues early and reduce service impact.",
      "Investigated mortgage, credit, wire, fee, and file-related issues by analyzing logs, Splunk alerts, service activity, and production data.",
      "Joined bridge calls during incidents and collaborated with cross-functional teams to troubleshoot issues, communicate updates, and support recovery steps.",
      "Performed server health checks, reviewed logs, validated service status, and helped restart services when needed to restore application functionality.",
      "Used Splunk to trace errors, review logs, and identify root causes during production incidents.",
      "Worked with Cassandra NoSQL queries to review and validate production data when investigating application issues.",
      "Supported batch processing by holding, triggering, monitoring, and validating batch jobs and generated output files.",
      "Assisted with deployment validation by confirming application behavior, monitoring post-deployment logs, and helping identify issues after releases.",
      "Trained and supported teammates by sharing production knowledge, troubleshooting steps, application context, and support processes."
    ],
    skills: 
    [
      "Production Support",
      "Incident Management",
      "Root Cause Analysis",
      "Splunk",
      "Unix / Linux",
      "Shell Commands",
      "Batch Monitoring",
      "Service Restarts",
      "Server Health Checks",
      "Cassandra",
      "NoSQL Queries",
      "Java",
      "Spring Boot Exposure",
      "REST API Exposure",
      "Microservices Exposure",
      "Maven",
      "Git",
      "Terraform Exposure",
      "Agile / Scrum",
      "Cross-Team Collaboration",
      "Bridge Calls",
      "Deployment Validation"
    ],
    lessonLearned: 
    [
      "Strengthened my ability to troubleshoot production issues under pressure while staying organized and calm.",
      "Learned how to investigate issues by combining logs, alerts, system behavior, data checks, and team communication.",
      "Built a stronger understanding of how enterprise applications behave in real production environments.",
      "Improved my ability to communicate clearly during incidents, especially when working with multiple teams on bridge calls.",
      "Learned the importance of monitoring, validation, documentation, and follow-through after production fixes.",
      "Gained practical exposure to backend systems, APIs, batch jobs, databases, deployments, and operational workflows.",
      "Developed confidence training teammates and sharing application knowledge across the team."
    ]
  }
]

//contains any course/bootcamp/cert training Experience 
export const learningExperience = 
[
  {
    id: "le1",
    "workFor": "Udemy - Self Development",
    "courseName": "The complete guide to angular 2",
    "courseDescription": "",
    "category": "Training",
    "skills": [
      "Angular",
      "TypeScript",
      "HTML5 / CSS3 / SCSS",
      "Responsive Design"
    ],
    "start": "2021",
    "end": "2026",
    "certPath":"",
  },
  {
    id: "le2",
    "workFor": "Self Development",
    "courseName": "Continuous Learning",
    "courseDescription": "",
    "category": "Training",
    "skills": [
      "Angular",
      "TypeScript",
      "HTML5 / CSS3 / SCSS",
      "Gen AI",
      "RAG Archit"
    ],
    "start": "Ongoing",
    "end": "",
    "certPath":"",
  },
]

// export const ProjectsInfo = [
//   {
//     projectCategory: 'AI Projects',
//     projects: [
//       {
//         id:"a1",
//         workFor: 'Self Learning',
//         projectName: 'PulseOps AI',
//         projectDescription: 'AI-powered operations assistant that helps teams query logs, metrics, and incident data using natural language.',
//         category: 'Project',
//         skills: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'LLM'],
//         start: '2025',
//         end: '2026',
//         imageUrl: 'assets/images/projects/pulseops-ai.png',
//         liveDemoUrl: '',
//         githubUrl: '',
//         caseStudyUrl: ''
//       },
//       {
//         id:"a2",
//         workFor: 'Self Learning',
//         projectName: 'MaaS Routing Assistant',
//         projectDescription: 'AI system that recommends optimal travel routes using real-time data and machine learning models.',
//         category: 'Project',
//         skills: ['Python', 'GAT', 'LangChain', 'Ollama'],
//         start: '2025',
//         end: '2026',
//         imageUrl: 'assets/images/projects/maas-routing.png',
//         liveDemoUrl: '',
//         githubUrl: '',
//         caseStudyUrl: ''
//       },
//       {
//         id:"a3",
//         workFor: 'Self Learning',
//         projectName: 'AI Document Intelligence',
//         projectDescription: 'RAG-based system for extracting answers from internal documents securely.',
//         category: 'Project',
//         skills: ['RAG', 'Vector DB', 'Python', 'LLM'],
//         start: '2025',
//         end: '2026',
//         imageUrl: 'assets/images/projects/document-ai.png',
//         liveDemoUrl: '',
//         githubUrl: '',
//         caseStudyUrl: ''
//       }
//     ]
//   },
//   {
//     projectCategory: 'Full Stack Apps',
//     projects: [
//       {
//         id:"f1",
//         workFor: 'Professional Development',
//         projectName: 'Digital Portfolio V1',
//         projectDescription: 'A modern full-stack digital portfolio built to showcase projects, skills, experience, and interactive demos.',
//         category: 'Project',
//         skills: ['Angular', 'TypeScript', 'SCSS', 'Spring Boot'],
//         start: '2026',
//         end: '2026',
//         imageUrl: 'assets/images/projects/digital-portfolio.png',
//         liveDemoUrl: '',
//         githubUrl: '',
//         caseStudyUrl: ''
//       },
//       {
//         id:"f2",
//         workFor: "Professional Development",
//         projectName: "Professional Website (Digital Portfolio V2)",
//         projectDescription: "",
//         category: "Project",
//         projectCategory: "Full Stack Apps",
//         skills: [
//           "Angular",
//           "TypeScript",
//           "HTML5 / CSS3 / SCSS",
//           "Bootstrap",
//           "Responsive Design"
//         ],
//         start: "2026",
//         end: "2026",
//         imageUrl: 'assets/images/projects/document-ai.png',
//         liveDemoUrl: '',
//         githubUrl: '',
//         caseStudyUrl: ''
//       },
//     ]
//   }
// ];


// export const Projects = 
// [
//   {
//     "projectCategory": "AI Projects",
//     "projects":
//      [
//       {
//         "workFor": "Self Learning",
//         "projectName": "PulseAI",
//         "projectDescription": "",
//         "category": "Project",
//         "skills": [
//           "Angular",
//           "TypeScript",
//           "HTML5 / CSS3 / SCSS",
//           "Bootstrap",
//           "Responsive Design"
//         ],
//         "start": "2021",
//         "end": "2026",
//         "githubURl":""
//       },
//       {
//         "workFor": "Self Learning",
//         "projectName": "test 2",
//         "projectDescription": "",
//         "category": "Project",
//         "skills": [
//           "Angular",
//           "TypeScript",
//           "HTML5 / CSS3 / SCSS",
//           "Bootstrap",
//           "Responsive Design"
//         ],
//         "start": "2021",
//         "end": "2026",
//         "githubURl":""
//       },
//       {
//         "workFor": "Self Learning",
//         "projectName": "test 3",
//         "projectDescription": "",
//         "category": "Project",
//         "skills": [
//           "Angular",
//           "TypeScript",
//           "HTML5 / CSS3 / SCSS",
//           "Bootstrap",
//           "Responsive Design"
//         ],
//         "start": "2021",
//         "end": "2026",
//         "githubURl":""
//       },
//     ],
//   },
//   {
//     "projectCategory": "Full Stack Apps",
//     "projects":
//      [
//       {
//         "workFor": "Professional Development",
//         "projectName": "Professional Website (Digital Portfolio V1)",
//         "projectDescription": "",
//         "category": "Project",
//         "projectCategory": "Full Stack Apps",
//         "skills": [
//           "Angular",
//           "TypeScript",
//           "HTML5 / CSS3 / SCSS",
//           "Bootstrap",
//           "Responsive Design"
//         ],
//         "start": "2022",
//         "end": "2026",
//         "githubURl":""
//       },
//       {
//         "workFor": "Professional Development",
//         "projectName": "Professional Website (Digital Portfolio V2)",
//         "projectDescription": "",
//         "category": "Project",
//         "projectCategory": "Full Stack Apps",
//         "skills": [
//           "Angular",
//           "TypeScript",
//           "HTML5 / CSS3 / SCSS",
//           "Bootstrap",
//           "Responsive Design"
//         ],
//         "start": "2026",
//         "end": "2026",
//         "githubURl":""
//       },
//      ], 
//   },
// ]

export const ProjectsInfo = [
  {
    projectCategory: 'AI Projects',
    projects:[
      {
        id: 'a1',
        workFor: 'Self Learning',
        category: 'AI Projects',
        name: 'PulseOps AI',
        role: 'Software Developer',
        start: '2025',
        end: '2026',

        shortDescription:
          'AI-powered operations assistant that helps teams query logs, metrics, and incident data using natural language.',

        longDescription:
          'PulseOps AI is an operational intelligence assistant designed to help teams analyze alerts, logs, staffing patterns, schedules, and operational data through natural language queries. The project combines forecasting, resource allocation, schedule support, retrieval-augmented generation, and AI reasoning to support production-style troubleshooting workflows.',

        problemStatment:
          'Production and operations teams often need to investigate alerts, logs, incidents, staffing constraints, and system behavior across multiple sources. This project explores how an AI assistant can reduce manual lookup time and help users reason through operational data more efficiently.',

        responsibilities: [
          'Designed the overall project concept and assistant workflow.',
          'Created structured datasets for alerts, log summaries, staffing history, and operational scenarios.',
          'Built intent classification and parameter extraction logic for Forecast, Resource Allocation, and Schedule Creation queries.',
          'Implemented retrieval-augmented generation using Chroma and embeddings.',
          'Designed CLI interaction flow, assistant prompts, and response formatting.',
          'Tested Qwen model variations for speed and response quality.'
        ],

        skills: [
          'Python',
          'Pandas',
          'NumPy',
          'PyTorch',
          'ChromaDB',
          'LangChain',
          'Ollama Embeddings',
          'Qwen2.5',
          'RAG',
          'Vector Databases'
        ],

        features: [
          'Natural language assistant for operational queries.',
          'Intent classification for forecast, resource allocation, and schedule-related questions.',
          'Parameter extraction from user queries.',
          'RAG-based retrieval from operational datasets.',
          'CLI assistant interface with formatted responses.',
          'Alert and incident context retrieval.'
        ],

        challenges: [
          'Balancing response quality with local model speed.',
          'Reducing long response times from smaller local LLMs.',
          'Structuring operational data so it could be retrieved meaningfully.',
          'Designing prompts that produced concise and useful answers.',
          'Connecting production-support-inspired use cases to an AI assistant workflow.'
        ],

        decisions: [
          'Used RAG to reduce hallucinations and ground responses in project data.',
          'Used ChromaDB for vector storage and retrieval.',
          'Tested Qwen2.5 3B and 1.5B models to compare performance.',
          'Shortened prompts to improve speed.',
          'Focused the assistant scope on Forecast, Resource Allocation, and Schedule Creation.'
        ],

        codeSnippets: [],

        logUpdates: [
          'Final project name selected: PulseOps AI.',
          'Assistant name selected: Nex.',
          'Tagline selected: The Next Move Starts Here.',
          'Scope finalized around Forecast, Resource Allocation, and Schedule Creation queries.',
          'Tested Qwen2.5 3B and 1.5B for local model performance.',
          'Assistant name selected: Nex.',
          'Tagline selected: The Next Move Starts Here.',
          'Scope finalized around Forecast, Resource Allocation, and Schedule Creation queries.',
          'Tested Qwen2.5 3B and 1.5B for local model performance.'
        ],

        futureUpdates: [
          'Add a web-based interactive chat demo.',
          'Connect the assistant to a deployed backend service.',
          'Improve model response time.',
          'Add visual dashboards for alerts, staffing, and forecast outputs.',
          'Create a full case study page with architecture diagrams and demo flow.'
        ],

        liveDemoPath: '',
        imageUrl: 'assets/images/projects/pulseops-ai.png',
        liveDemoUrl: '',
        githubUrl: 'https://github.com/jrivera98/ver1',
        videoURL: '',
        sysFlowDiagramPath: 'assets/projects/process.png'
      },

      {
        id: 'a2',
        workFor: 'AI Workshop',
        category: 'AI Projects',
        name: 'MaaS Routing Assistant',
        role: 'AI Developer',
        start: '2025',
        end: '2026',

        shortDescription:
          'AI system that recommends optimal travel routes using real-time data and machine learning models.',

        longDescription:
          'The MaaS Routing Assistant is a Mobility-as-a-Service project focused on Pune, India. The system explores first-mile and last-mile transportation support using metro data, station features, timetables, routing logic, graph modeling, and an LLM-powered assistant for user queries.',

        problemStatment:
          'Urban transportation users often need better support for multimodal route planning, transfers, congestion awareness, and first-mile or last-mile travel decisions. This project explores how graph-based modeling and an AI assistant can support smarter MaaS routing.',

        responsibilities: [
          'Worked as part of a team to design a MaaS solution for Pune, India.',
          'Helped structure metro edges, station features, swipe data, and timetable data.',
          'Contributed to routing logic and graph-based modeling.',
          'Worked with GAT/GATv2 concepts using PyTorch Geometric.',
          'Developed assistant logic for intent classification, parameter extraction, and routing-related Q&A.',
          'Tested local LLM models with Ollama and Qwen.'
        ],

        skills: [
          'Python',
          'Pandas',
          'NetworkX',
          'PyTorch',
          'PyTorch Geometric',
          'GAT',
          'GATv2',
          'LangChain',
          'ChromaDB',
          'Ollama',
          'Qwen2.5'
        ],

        features: [
          'Metro route modeling using graph data.',
          'Station and timetable-based routing support.',
          'First-mile and last-mile MaaS planning concept.',
          'GAT/GATv2 model for congestion and feeder-related prediction tasks.',
          'LLM assistant for routing and MaaS-related questions.',
          'Intent classification and parameter extraction for user queries.'
        ],

        challenges: [
          'Modeling real-world transit routes using synthetic or structured project data.',
          'Handling transfer stations and transfer penalties.',
          'Combining graph modeling with an LLM assistant.',
          'Balancing routing logic, ML modeling, and natural language interaction.',
          'Testing smaller local LLMs for usable response times.'
        ],

        decisions: [
          'Used graph-based data structures for metro routing.',
          'Created transfer hub station IDs to support cleaner route logic.',
          'Used GAT/GATv2 with edge attributes for graph learning.',
          'Used Qwen models locally through Ollama for assistant testing.',
          'Separated routing/modeling logic from LLM assistant behavior.'
        ],

        codeSnippets: 
        [
          {
            title: "project-detail.ts",
            language: "typescript",
            code: `ngOnInit() 
{
  console.log("detail page open!");

  // get id from url
  this.route.paramMap.subscribe(params => {
    this.projectCategory = params.get('Category');
    this.projectId = params.get('id');
  });

  console.log(this.projectCategory);
  console.log(this.projectId);

  this.setProjectDetailInfo();

  this.isArchitectureLandscape();
}`
          },
          {
            title: "project-detail.html",
            language: "html",
            code: `<!-- title section -->
<div class="project-detail-title-area">
    <p class="project-detail-category">
        {{getProjectDetailInfo.category}}
    </p>

    <h2 class="project-detail-title">
        {{getProjectDetailInfo.name}}
    </h2>

    <p class="project-detail-subtitle">
        {{getProjectDetailInfo.shortDescription}}
    </p>
</div>`
          }
        ],

        logUpdates: [
          'City selected: Pune, India.',
          'Metro lines included Purple, Aqua, and Pink lines.',
          'Created metro_edges.csv, station_features.csv, swipe.csv, and timetable data.',
          'Created master station list with transfer hub IDs.',
          'Tested Qwen2.5 7B initially, then explored 3B and 1.5B models.'
        ],

        futureUpdates: [
          'Add a live route-planning demo.',
          'Add an interactive map visualization.',
          'Improve routing UI for project visitors.',
          'Create a full architecture diagram.',
          'Connect the assistant to a backend API.'
        ],

        liveDemoPath: '',
        imageUrl: 'assets/images/projects/maas-routing.png',
        liveDemoUrl: '',
        githubUrl: '',
        videoURL: '',
        sysFlowDiagramPath: 'assets/projects/pro.png'
      },

      {
        id: 'a3',
        workFor: 'Self Learning',
        category: 'AI Projects',
        name: 'AI Document Intelligence',
        role: '',
        start: '2025',
        end: '2026',

        shortDescription:
          'RAG-based system for extracting answers from internal documents securely.',

        longDescription: '',
        problemStatment: '',

        responsibilities: [],

        skills: [
          'RAG',
          'Vector Database',
          'Python',
          'LLM'
        ],

        features: [
          'Document-based question answering.',
          'Retrieval-augmented generation workflow.',
          'Vector search over document content.'
        ],

        challenges: [],
        decisions: [],
        codeSnippets: [],
        logUpdates: [],
        futureUpdates: [],

        liveDemoPath: '',
        imageUrl: 'assets/images/projects/document-ai.png',
        liveDemoUrl: '',
        githubUrl: '',
        videoURL: '',
        sysFlowDiagramPath: ''
      }
    ]
  },

  {
    projectCategory: 'Full Stack Apps',
    projects: [
      {
        id: 'f1',
        workFor: 'Professional Development',
        category: 'Full Stack Apps',
        name: 'Digital Portfolio V1',
        role: 'Full Stack Developer',
        start: '2026',
        end: '2026',

        shortDescription:
          'A modern full-stack digital portfolio built to showcase projects, skills, experience, and interactive demos.',

        longDescription:
          'Digital Portfolio V1 is a professional portfolio website designed to showcase my work, technical skills, experience, project case studies, engineering process, and interactive elements. The site uses a dark Midnight Neon visual system with Angular, SCSS, Bootstrap, and planned Spring Boot backend support.',

        problemStatment:
          'I needed a polished, professional, and cohesive digital portfolio that could support my job search, highlight my full-stack and AI-focused skills, and give future employers a clear view of my projects and technical process.',

        responsibilities: [
          'Designed the full visual direction and layout system.',
          'Created the Midnight Neon design system and global CSS variables.',
          'Built reusable Angular components for the home page sections.',
          'Implemented responsive layouts for desktop, tablet, and mobile.',
          'Structured project data for dynamic rendering.',
          'Planned future project detail pages and interactive demos.'
        ],

        skills: [
          'Angular',
          'TypeScript',
          'HTML5',
          'CSS3',
          'SCSS',
          'Bootstrap',
          'Responsive Design',
          'Spring Boot'
        ],

        features: [
          'Responsive top navigation and mobile-friendly layout.',
          'Hero section with AI-inspired visual styling.',
          'About Me section with feature cards.',
          'Metrics section.',
          'Skills and technologies section.',
          'Experience timeline.',
          'Featured projects with category tabs.',
          'Engineering process section.',
          'Interactive terminal component.',
          'Contact form section.',
          'Footer with links and social icons.',
          'Projects gallery page with search, filters, sorting, and pagination concept.'
        ],

        challenges: [
          'Creating a consistent design system across many sections.',
          'Balancing visual style with professional readability.',
          'Avoiding Bootstrap conflicts with custom global CSS.',
          'Creating reusable styles without making the component CSS too generic.',
          'Planning a future admin system without slowing down the first release.'
        ],

        decisions: [
          'Used Angular because it matches my current frontend experience.',
          'Used SCSS/CSS instead of Tailwind for better custom styling control.',
          'Used Bootstrap for layout support and responsive utilities.',
          'Used prefixed global classes and CSS variables to avoid Bootstrap style conflicts.',
          'Kept admin editing functionality for a later version.',
          'Planned JSON-based content storage for easier updates.'
        ],

        codeSnippets: [],

        logUpdates: [
          'Finalized Midnight Neon color palette.',
          'Created global Bootstrap-safe styles.css using pf-prefixed variables and classes.',
          'Created navbar, hero, about, metrics, skills, experience, projects, process, terminal, contact, and footer styling.',
          'Created project gallery mockup and styling direction.',
          'Created project detail modal mockup concept.'
        ],

        futureUpdates: [
          'Add project detail modal pages.',
          'Add working search and filter behavior.',
          'Connect contact form to Spring Boot backend.',
          'Add live AI project demos.',
          'Add admin page for easier content updates.',
          'Deploy frontend and backend.'
        ],

        liveDemoPath: '',
        imageUrl: 'assets/images/projects/digital-portfolio.png',
        liveDemoUrl: '',
        githubUrl: '',
        videoURL: '',
        sysFlowDiagramPath: ''
      },

      {
        id: 'f2',
        workFor: 'Professional Development',
        category: 'Full Stack Apps',
        name: 'Digital Portfolio V2',
        role: 'Full Stack Developer',
        start: '2026',
        end: '2026',

        shortDescription:
          'Future version of the digital portfolio focused on easier content management, admin editing, and expanded project functionality.',

        longDescription:
          'Digital Portfolio V2 is planned as an enhanced version of the portfolio with an admin page that allows easier editing of projects, skills, experience, and site content without manually updating code files.',

        problemStatment:
          'As the portfolio grows, updating content directly in code may become time-consuming. A future admin workflow would make it easier to add projects, update skills, and maintain portfolio content.',

        responsibilities: [
          'Plan admin editing features.',
          'Design content management structure.',
          'Build protected admin routes.',
          'Connect frontend editing forms to backend APIs.'
        ],

        skills: [
          'Angular',
          'TypeScript',
          'HTML5',
          'CSS3',
          'SCSS',
          'Bootstrap',
          'Responsive Design',
          'Spring Boot'
        ],

        features: [
          'Admin page for editing content.',
          'Project creation and update workflow.',
          'Skill and experience editing.',
          'Backend API integration.',
          'Improved portfolio maintenance workflow.'
        ],

        challenges: [
          'Adding authentication securely.',
          'Choosing between JSON storage, database storage, or CMS-style content management.',
          'Keeping the admin system simple without overengineering it.'
        ],

        decisions: [
          'Save admin functionality for a later version.',
          'Use JSON/static data for the first release.',
          'Consider database-backed content management after the portfolio is deployed.'
        ],

        codeSnippets: [],
        logUpdates: [],
        futureUpdates: [
          'Add authentication.',
          'Add admin dashboard.',
          'Add project editor.',
          'Add backend persistence.',
          'Add easier content update workflow.'
        ],

        liveDemoPath: '',
        imageUrl: 'assets/images/projects/digital-portfolio-v2.png',
        liveDemoUrl: '',
        githubUrl: '',
        videoURL: '',
        sysFlowDiagramPath: ''
      }
    ]
  }
];

export const EngineeringProcess = 
[
  {
    "id": "01",
    "title": "Understand",
    "text": "I analyze requirements, research context, and define the problem clearly.",
    "iconUrl": "bi bi-search"
  },
  {
    "id": "02",
    "title": "Design",
    "text": "I plan the architecture, choose the right technologies, and design the solution. Document Everything!",
    "iconUrl": "bi bi-diagram-3"
  },
  {
    "id": "03",
    "title": "Build",
    "text": "I develop iteratively, test constantly, and focus on clean, scalable code.",
    "iconUrl": "bi bi-code-square"
  },
  {
    "id": "04",
    "title": "Debug & Optimize",
    "text": "I identify issues, optimize performance, and improve reliability.",
    "iconUrl": "bi bi-bug"
  },
  {
    "id": "05",
    "title": "Deploy & Improve",
    "text": "I deploy the solution, monitor it, and continuously improve based on feedback.",
    "iconUrl": "bi bi-rocket-takeoff"
  }
]