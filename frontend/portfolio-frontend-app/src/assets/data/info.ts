/**
 * Portfolio content, revised with project clarification (November 2026).
 * V1 and V2 are separate website projects; V1 dates and stack are unverified.
 * AI Document Intelligence Agents is planning-only: no code has been written.
 * SPG Protect and AI Document Intelligence Agents are in progress.
 * Unknown external URLs remain blank for manual completion.
 * The existing `problemStatment` key spelling is preserved for compatibility.
 */

export const Intro = {
  "name": "Josette RiveraAAA",
  "firstName": "Josette",
  "lastName": "Rivera",
  "greeting": "Hi, my name is",
  "role": "Software Engineer",
  "yearsOfExperience": "5",
  "startWorkingDate": "2021",
  "desiredRole": "Full-Stack Software Engineer | AI Application Developer",
  "tagline": "I 56 build reliable software, responsive web applications, and AI-powered tools grounded in real-world problems.",
  "shortTagline": "Enterprise software, full-stack development, and practical AI.",
  "introImgPath": "assets/home/intro_bg.png",
  "email": "josetterivera17@gmail.com"
};

export const About = {
  "aboutDescription": "I am a software engineer with five years of experience at Tata Consultancy Services, where I worked across legacy-system modernization, document automation, Java and Spring Boot services, and production support for financial applications. My work has included troubleshooting incidents, analyzing application logs and Cassandra data, supporting batch workflows, and validating releases. I hold a B.S. in Computer Engineering from the University of New Haven and bring earlier experience in embedded C development, LabVIEW automation, and engineering education. More recently, I have built Angular web experiences and explored applied AI through retrieval-augmented generation, local language models, and graph-based machine learning projects.",
  "aboutMeFeatures": [
    {
      "title": "Analytical Problem Solver",
      "text": "I investigate complex issues using logs, data, system behavior, and careful validation—not assumptions.",
      "icon": "bi bi-bullseye"
    },
    {
      "title": "Full-System Perspective",
      "text": "My background spans embedded hardware, Java services, desktop applications, and production operations.",
      "icon": "bi bi-diagram-3"
    },
    {
      "title": "Clear Communicator",
      "text": "I value documentation, knowledge sharing, and helping teammates understand the systems they support.",
      "icon": "bi bi-people"
    },
    {
      "title": "Curious Builder",
      "text": "I apply what I learn by developing practical tools in web engineering, automation, and AI.",
      "icon": "bi bi-lightbulb"
    }
  ]
};

export const Education = [
  {
    "id": "ed1",
    "institution": "University of New Haven",
    "degree": "Bachelor of Science",
    "fieldOfStudy": "Computer Engineering",
    "graduationDate": "May 2020",
    "gpa": "3.34",
    "creditsCompleted": "132",
    "description": "Completed a computer engineering degree that included multidisciplinary design work in sensors, circuit design, PCB layouts, firmware, and systems integration."
  }
];

export const Metrics = [
  {
    "title": "Portfolio Projects",
    "value": "9",
    "icon": "bi bi-box"
  },
  {
    "title": "Years at TCS",
    "value": "5",
    "icon": "bi bi-briefcase"
  },
  {
    "title": "Enterprise Assignments",
    "value": "4",
    "icon": "bi bi-diagram-3"
  },
  {
    "title": "Graduation Year",
    "value": "2020",
    "icon": "bi bi-mortarboard"
  }
];

export const Skills = [
  {
    "categoryTitle": "Frontend Development",
    "categoryIcon": "bi bi-display",
    "skills": [
      "Angular",
      "React",
      "TypeScript",
      "HTML5",
      "CSS3 / SCSS",
      "Bootstrap",
      "Responsive Design",
      "Vite"
    ]
  },
  {
    "categoryTitle": "Backend & Software Development",
    "categoryIcon": "bi bi-hdd-stack",
    "skills": [
      "Java 17 / 21",
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "Python 3",
      "C / C++"
    ]
  },
  {
    "categoryTitle": "AI & Data Systems",
    "categoryIcon": "bi bi-cpu",
    "skills": [
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "LLM Integration",
      "Ollama",
      "ChromaDB / Vector Search",
      "Embeddings & Semantic Search",
      "PyTorch",
      "PyTorch Geometric",
      "Graph Attention Networks",
      "NetworkX",
      "Pandas",
      "NumPy"
    ]
  },
  {
    "categoryTitle": "Production Engineering",
    "categoryIcon": "bi bi-activity",
    "skills": [
      "Splunk",
      "Unix / Linux",
      "PuTTY / SSH",
      "Cassandra",
      "Incident Investigation",
      "Log Analysis",
      "Server Health Checks",
      "Batch Job Monitoring",
      "Deployment Validation"
    ]
  },
  {
    "categoryTitle": "Desktop, Embedded & Automation",
    "categoryIcon": "bi bi-pc-display",
    "skills": [
      "Tauri",
      "Tkinter",
      "LabVIEW",
      "Embedded C",
      "Firmware Development",
      "OpenCV",
      "PCB Design"
    ]
  },
  {
    "categoryTitle": "Development Tools & Data",
    "categoryIcon": "bi bi-tools",
    "skills": [
      "Git",
      "Maven",
      "PostgreSQL",
      "Flyway",
      "Microsoft Excel",
      "CI/CD Workflows",
      "Technical Documentation"
    ]
  }
];

export const JobExperience = [
  {
    "id": "je1",
    "role": "Software Engineer / Production Support Engineer",
    "category": "Full Time",
    "tagLine": "Five years across four enterprise assignments, spanning application modernization, document automation, Spring Boot services, and financial-platform production support.",
    "company": "Tata Consultancy Services",
    "start": "April 2021",
    "end": "2026",
    "shortDescription": "Developed and supported enterprise applications, contributed to Java microservices, and investigated production incidents to restore service and maintain operational reliability.",
    "companyDescription": "An information technology services and consulting company; my assignments included work on financial-services applications.",
    "fullRoleDescription": [
      "Legacy modernization: Contributed to software solutions replacing mainframe functionality and collaborated with other teams to gather requirements and validate updated processes.",
      "Legacy modernization: Tested new system behavior, prepared process documentation, trained colleagues, and supported regulatory content updates.",
      "Document composition: Maintained and reviewed scripts used to generate and print business documents, and supported updates released to production.",
      "Document composition: Participated in a rotating on-call support schedule for document-generation workflows.",
      "Full-stack services: Worked with Java Spring Boot microservices and REST APIs supporting a card and benefits product launch, including frontend integration and service-flow validation.",
      "Full-stack services: Used Maven and Git in build and version-control workflows, and improved Splunk logging to assist with issue detection.",
      "Production support: Investigated financial-application incidents using alerts, system logs, service checks, and Cassandra queries.",
      "Production support: Performed server health checks, restarted GAP services, restored service routes, and held, triggered, or monitored batch jobs.",
      "Production support: Retrieved production data and output files upon request, collaborated on incident recovery, and validated application behavior around deployments."
    ],
    "skills": [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "Maven",
      "Git",
      "Splunk",
      "Cassandra",
      "Unix / Linux",
      "Incident Investigation",
      "Root Cause Analysis",
      "Batch Processing",
      "Server Operations",
      "Document Automation",
      "Production Deployment Validation",
      "Technical Documentation"
    ],
    "lessonLearned": [
      "Developed a practical understanding of how enterprise applications behave across development and production environments.",
      "Strengthened my approach to incident investigation by correlating monitoring signals, logs, application data, and service behavior.",
      "Learned to balance careful validation and documentation with time-sensitive operational work.",
      "Gained experience adapting to different teams, systems, and technical responsibilities within one organization."
    ]
  },
  {
    "id": "je2",
    "role": "Freelance LabVIEW Developer",
    "category": "Freelance",
    "tagLine": "Developed a single software interface for controlling and automating a university research apparatus.",
    "company": "University of New Haven — Faculty Research Project",
    "start": "After graduation (2020)",
    "end": "",
    "shortDescription": "Integrated research apparatus controls in LabVIEW and prepared Microsoft Excel sheets for analysis of experimental data.",
    "companyDescription": "University research work completed for a faculty member following my computer engineering degree.",
    "fullRoleDescription": [
      "Designed the software-level architecture for integrating multiple physical components of a research apparatus into one interface.",
      "Developed a LabVIEW application to coordinate and automate system operation.",
      "Created Microsoft Excel sheets to support research data analysis."
    ],
    "skills": [
      "LabVIEW",
      "Systems Integration",
      "Automation",
      "Microsoft Excel",
      "Data Analysis"
    ],
    "lessonLearned": [
      "Applied systems-engineering concepts to the interaction between physical equipment and software controls.",
      "Practiced translating a research workflow into an integrated user interface."
    ]
  },
  {
    "id": "je3",
    "role": "Embedded Software Engineering Intern",
    "category": "Internship",
    "tagLine": "Developed C-based software and factory-test tools for a fire-alarm control-panel system.",
    "company": "Honeywell — Fire Division",
    "start": "Summer 2019",
    "end": "Summer 2019",
    "shortDescription": "Built two C dynamic-link libraries and associated console tests, contributed to existing firmware, and developed five hardware-test software solutions.",
    "companyDescription": "Worked in Honeywell’s fire division on software associated with a fire-alarm user-interface panel.",
    "fullRoleDescription": [
      "Created two dynamic-link libraries and a console application to exercise their functionality in C.",
      "Contributed changes to existing libraries and the fire-alarm user-interface panel firmware.",
      "Developed five software solutions for hardware test plans so individual subsystems could be tested during quality assurance."
    ],
    "skills": [
      "C",
      "Embedded Software",
      "Firmware",
      "Dynamic-Link Libraries (DLLs)",
      "Console Applications",
      "Hardware Testing"
    ],
    "lessonLearned": [
      "Gained experience developing and testing software that interacts with physical hardware.",
      "Built a stronger appreciation for subsystem-level validation and quality assurance."
    ]
  },
  {
    "id": "je4",
    "role": "Engineering Teaching Assistant",
    "category": "Part Time",
    "tagLine": "Supported undergraduate engineering students across foundational analysis, design, and project-development courses.",
    "company": "University of New Haven — College of Engineering",
    "start": "Sophomore year",
    "end": "Senior year (2020)",
    "shortDescription": "Assisted students in introductory engineering, project planning, engineering analysis, and systems-modeling courses.",
    "companyDescription": "The College of Engineering at the University of New Haven, where I completed my undergraduate degree.",
    "fullRoleDescription": [
      "Assisted students in Introduction to Engineering, Project Planning and Development, Methods of Engineering Analysis, and Models of Engineering Systems.",
      "Helped students work through engineering concepts and apply foundational methods to coursework.",
      "Reinforced my own technical understanding through explanation, instruction, and supporting others."
    ],
    "skills": [
      "Engineering Fundamentals",
      "Peer Instruction",
      "Technical Communication",
      "Problem Solving",
      "Student Support"
    ],
    "lessonLearned": [
      "Learned to explain technical concepts clearly to students with different levels of familiarity.",
      "Discovered that teaching others reinforced the fundamentals I later used professionally."
    ]
  }
];

export const learningExperience = [
  {
    "id": "le1",
    "workFor": "Udemy — Self Development",
    "courseName": "The Complete Guide to Angular 2",
    "courseDescription": "Self-directed training in Angular and TypeScript as part of continued frontend development study.",
    "category": "Training",
    "skills": [
      "Angular",
      "TypeScript",
      "Frontend Development"
    ],
    "start": "",
    "end": "",
    "certPath": ""
  },
  {
    "id": "le2",
    "workFor": "Generative AI Training",
    "courseName": "Five-Session Generative AI Course",
    "courseDescription": "Completed five training sessions covering generative AI concepts, vector databases, retrieval-augmented generation using vector and graph retrieval, and cloud scaling considerations.",
    "category": "Training",
    "skills": [
      "Generative AI",
      "RAG",
      "Vector Databases",
      "Graph Retrieval",
      "Cloud Scaling Concepts"
    ],
    "start": "",
    "end": "",
    "certPath": ""
  },
  {
    "id": "le3",
    "workFor": "Independent Learning",
    "courseName": "Applied AI and Software Project Development",
    "courseDescription": "Ongoing project-based learning through local LLM experimentation, graph machine learning, Angular development, and a React/Tauri desktop application. Work is demonstrated in the featured projects rather than represented as a formal certification.",
    "category": "Self-Directed Learning",
    "skills": [
      "Python",
      "LangChain",
      "Ollama",
      "PyTorch Geometric",
      "Angular",
      "React",
      "Tauri"
    ],
    "start": "Ongoing",
    "end": "",
    "certPath": ""
  }
];

export const ProjectsInfo = [
  {
    "projectCategory": "AI Projects",
    "projects": [
      {
        "id": "a3",
        "workFor": "Independent Project",
        "category": "AI Projects",
        "name": "Interview Helper",
        "role": "AI Application Developer",
        "start": "November 2026",
        "end": "Present",
        "shortDescription": "A local AI interview-practice assistant that adapts questions to a user’s experience and gives feedback after each session.",
        "longDescription": "Interview Helper is an AI-powered interview practice application with a custom Tkinter chat interface. Rather than delivering a fixed list of generic questions, it uses the user’s own experience and their responses to guide a conversational interview. The interviewer is designed to be approachable while probing how well a candidate understands the work they describe. Feedback at the end of each session helps identify areas for improvement.",
        "problemStatment": "Generic interview-question lists do not account for the specific technologies, responsibilities, and projects on a candidate’s resume. This project focuses practice on the experience the candidate actually claims.",
        "responsibilities": [
          "Designed a user-driven interview workflow and a conversational AI interviewer persona.",
          "Built a self-contained chat-style interface in Tkinter for interacting with the assistant.",
          "Structured the questioning flow around each user’s described professional and project experience.",
          "Incorporated follow-up questioning and session feedback into the application design.",
          "Worked with local Ollama-hosted language models and an embedding model."
        ],
        "skills": [
          "Python",
          "Tkinter",
          "Pandas",
          "NumPy",
          "LangChain",
          "Ollama",
          "Qwen3 4B",
          "Llama 3.2 3B",
          "Qwen3 Embedding 0.6B"
        ],
        "features": [
          "Conversational, AI-led mock interviews.",
          "Questions grounded in user-provided experience rather than a fixed question bank.",
          "Contextual follow-up questions during the session.",
          "Session-level feedback to guide further preparation.",
          "Dedicated desktop-style chat interface."
        ],
        "challenges": [
          "Maintaining an interview thread that follows what the candidate has actually said.",
          "Coordinating local models, embeddings, and a responsive chat interface."
        ],
        "decisions": [
          "Selected local Ollama models for the interview workflow.",
          "Used Tkinter for a standalone graphical interface.",
          "Centered the experience on personal work history and project knowledge."
        ],
        "codeSnippets": [],
        "logUpdates": [
          "Defined a warm, experience-driven interviewer persona.",
          "Established contextual follow-up questions and post-session feedback as core behavior.",
          "Developed a custom GUI for interacting with the assistant."
        ],
        "futureUpdates": [],
        "liveDemoPath": "",
        "imageUrl": "",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": ""
      },
      {
        "id": "a4",
        "workFor": "Independent Project",
        "category": "AI Projects",
        "name": "AI Document Intelligence Agents",
        "role": "Project Creator / Planning",
        "start": "May 2026",
        "end": "Present",
        "status": "In Progress",
        "stage": "Planning — paused until SPG Protect is completed",
        "shortDescription": "A document-intelligence AI project in the planning stage, exploring agent-assisted question answering grounded in document content. Development has not started.",
        "longDescription": "I began planning AI Document Intelligence Agents in May 2026 as a separate AI application project. The early concept involves using document context to support agent-assisted information retrieval and question answering. The project has not progressed beyond planning: no application features or technical implementation have been built. Further planning and development are on hold while I focus on completing SPG Protect.",
        "problemStatment": "The initial concept explores how users could retrieve information and obtain document-grounded answers without manually searching through an entire collection. Specific product requirements and implementation details have not yet been finalized.",
        "responsibilities": [
          "Initiated the project and began its preliminary planning in May 2026.",
          "Identified document-based AI question answering as the initial concept.",
          "Deferred implementation to focus on SPG Protect before returning to the project."
        ],
        "skills": [],
        "features": [
          "Proposed: agent-assisted, document-grounded question answering.",
          "Proposed: document retrieval to support responses; implementation approach is not yet finalized."
        ],
        "challenges": [],
        "decisions": [
          "Keep the project in planning without presenting features as implemented.",
          "Return to development after completing SPG Protect."
        ],
        "codeSnippets": [],
        "logUpdates": [
          "May 2026: Began preliminary project planning.",
          "Development postponed while SPG Protect takes priority; no coding started."
        ],
        "futureUpdates": [
          "Resume planning and begin development after SPG Protect is completed."
        ],
        "liveDemoPath": "",
        "imageUrl": "",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": ""
      },
      {
        "id": "a1",
        "workFor": "AI Project",
        "category": "AI Projects",
        "name": "PulseOps AI — Operational Intelligence Assistant",
        "role": "AI Application Developer",
        "start": "April 2026",
        "end": "April 2026",
        "shortDescription": "A RAG-based operations assistant that analyzes historical alerts, logs, and staffing data to support forecasting and resource planning.",
        "longDescription": "PulseOps AI is an operational decision-support project based on production-support use cases. It brings historical alerts, log information, and staffing data into a retrieval and analytics workflow to help users explore alert trends, workload patterns, higher-risk time windows, and staffing needs. The application combines structured analysis with retrieval-augmented generation and locally run language models to produce grounded operational recommendations.",
        "problemStatment": "Operations teams often analyze alerts, system logs, and staffing information separately. This project investigates how a shared analytical and conversational workflow can support more informed planning.",
        "responsibilities": [
          "Designed an AI decision-support concept for production and operations teams.",
          "Prepared analytics workflows for historical alerts, staffing information, and workload patterns.",
          "Implemented a hybrid RAG approach combining vector retrieval and structured analysis.",
          "Developed logic to identify alert spikes, higher-risk time windows, and staffing demand patterns.",
          "Evaluated local Qwen models through Ollama for generating responses grounded in project data."
        ],
        "skills": [
          "Python",
          "Pandas",
          "NumPy",
          "LangChain",
          "RAG",
          "Vector Retrieval",
          "Structured Analytics",
          "Embeddings",
          "Ollama",
          "Qwen2.5 1.5B",
          "Qwen3 1.7B",
          "ChromaDB"
        ],
        "features": [
          "Analysis of historical alert and log information.",
          "Operational trend forecasting and workload-pattern analysis.",
          "Resource allocation and staffing recommendations.",
          "Hybrid retrieval combining semantic context with structured data.",
          "Natural-language interaction with operational information."
        ],
        "challenges": [
          "Organizing different kinds of operational data for meaningful retrieval.",
          "Balancing the response quality and latency of locally hosted models.",
          "Grounding generated answers in the available operational data."
        ],
        "decisions": [
          "Used retrieval-augmented generation rather than relying only on a language model’s general knowledge.",
          "Combined semantic retrieval with structured analytics for data-based questions.",
          "Tested smaller local Qwen models to support the assistant workflow."
        ],
        "codeSnippets": [],
        "logUpdates": [
          "Defined alert forecasting, resource allocation, and scheduling-related use cases.",
          "Built analytical workflows around alerts, logs, and staffing patterns.",
          "Implemented hybrid retrieval for grounded responses."
        ],
        "futureUpdates": [
          "Explore a browser-based demonstration of the assistant.",
          "Develop visual displays for alert and staffing analysis."
        ],
        "liveDemoPath": "",
        "imageUrl": "assets/images/projects/pulseops-ai.png",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": "assets/projects/process.png"
      },
      {
        "id": "a2",
        "workFor": "AI Workshop / Team Project",
        "category": "AI Projects",
        "name": "MaaS Smart Routing Assistant",
        "role": "AI Developer",
        "start": "March 2026",
        "end": "March 2026",
        "shortDescription": "A multimodal transit research project combining graph attention networks with an LLM assistant for routing and demand insights.",
        "longDescription": "The Mobility-as-a-Service Smart Routing Assistant explores metro routing, congestion patterns, and first-mile/last-mile connections using a Pune, India transit scenario. The team modeled routes and stations as a graph, engineered features using station, timetable, and rider-activity data, and integrated Graph Attention Network modeling with LLM-based interaction. The aim was to support route-related questions, congestion insights, and feeder-demand recommendations.",
        "problemStatment": "Transit planning involves connections, transfers, and fluctuating travel demand. A graph-based model can represent those relationships while a conversational interface makes the results easier to explore.",
        "responsibilities": [
          "Collaborated on a team project to design a Mobility-as-a-Service assistant.",
          "Modeled transit networks with graph structures, nodes, and route connections.",
          "Engineered station and edge features from transit, timetable, and rider-activity datasets.",
          "Worked with PyTorch Geometric and Graph Attention Networks for prediction tasks.",
          "Developed an LLM-oriented interaction workflow for routing-related questions and planning insights."
        ],
        "skills": [
          "Python",
          "PyTorch",
          "PyTorch Geometric",
          "Graph Attention Networks (GAT)",
          "NetworkX",
          "Pandas",
          "NumPy",
          "LangChain",
          "REST APIs",
          "Ollama",
          "Qwen2.5 7B"
        ],
        "features": [
          "Metro network representation using nodes and edges.",
          "Routing analysis informed by stations, timetables, and transfer connections.",
          "Graph-learning approach for congestion and feeder-demand prediction.",
          "Conversational interaction for route and transit-system questions.",
          "Multimodal, first-mile/last-mile planning use case."
        ],
        "challenges": [
          "Representing transfer stations and route connections consistently.",
          "Coordinating graph-based predictions with an LLM interface.",
          "Working with structured and synthetic transit datasets."
        ],
        "decisions": [
          "Represented the transit system as a graph to preserve station-to-station relationships.",
          "Used PyTorch Geometric for graph neural network experimentation.",
          "Separated routing and predictive analysis from the language-model interaction layer."
        ],
        "codeSnippets": [],
        "logUpdates": [
          "Selected Pune, India as the project scenario.",
          "Prepared station, timetable, route-edge, and rider-activity data.",
          "Implemented graph-modeling and assistant components."
        ],
        "futureUpdates": [
          "Create an interactive transit visualization for project presentation.",
          "Develop a live demonstration interface for the routing assistant."
        ],
        "liveDemoPath": "",
        "imageUrl": "assets/images/projects/maas-routing.png",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": "assets/projects/pro.png"
      }
    ]
  },
  {
    "projectCategory": "Full Stack Apps",
    "projects": [
      {
        "id": "f2",
        "workFor": "Independent Product Development",
        "category": "Full Stack Apps",
        "name": "SPG Protect",
        "role": "Full-Stack / Desktop Application Developer",
        "start": "August 2026",
        "end": "Present",
        "shortDescription": "A Windows desktop application in development for password-protected images, watermarking, and owner-controlled access.",
        "longDescription": "SPG Protect is a desktop-first digital image protection product designed for creators who need more control over how recipients access their work. The application is being developed with a React and TypeScript interface inside Tauri, backed by Java Spring Boot services and PostgreSQL. Its planned protection workflow uses a dedicated SPG image format, recipient password validation, device authorization, watermarks, and owner-managed access controls. The initial release focuses on images; PDF and video support belong to later phases.",
        "problemStatment": "Sharing an image file can make it difficult for a creator to control unauthorized viewing or continued access. SPG Protect explores a protected-file workflow with access validation and owner-managed permissions.",
        "responsibilities": [
          "Defined the product requirements, MVP boundaries, free/premium tiers, and recipient access rules.",
          "Designed the Windows desktop application architecture around React, TypeScript, Tauri, Spring Boot, and PostgreSQL.",
          "Structured protection, device authorization, access-history, and password-versioning workflows.",
          "Designed the protected SPG file concept and supporting runtime responsibilities.",
          "Worked on desktop application packaging, backend integration, and release workflows.",
          "Planned object storage, subscription billing, and C++ image-processing integration."
        ],
        "skills": [
          "React",
          "TypeScript",
          "Vite",
          "Tauri",
          "Tauri Desktop Framework",
          "Java",
          "Spring Boot",
          "REST APIs",
          "PostgreSQL",
          "Flyway",
          "Desktop Architecture",
          "C++ / OpenCV (planned integration)",
          "Backblaze B2 (selected storage)",
          "Stripe (planned billing)"
        ],
        "features": [
          "Password-protected image workflow (in development).",
          "Watermarked viewing and owner-configurable protection options (planned).",
          "Device-level authorization and image-open history (planned).",
          "Owner-controlled password changes, restrictions, and revocation (planned).",
          "Basic image editing and conversion workflow for the initial product scope.",
          "Free, trial, and paid access tiers defined in the product requirements."
        ],
        "challenges": [
          "Coordinating a Windows desktop frontend with a separately running backend service.",
          "Packaging the desktop application for reliable executable creation and distribution.",
          "Designing access checks and password-version behavior for protected files.",
          "Keeping the first release focused on images while planning later file types."
        ],
        "decisions": [
          "Selected Windows desktop as the initial platform and image protection as the first MVP scope.",
          "Selected Backblaze B2 for both development and production object storage.",
          "Selected Stripe for the subscription and 14-day trial billing design.",
          "Separated creator ownership from recipient device authorization.",
          "Kept PDF and video protection out of the initial image-focused release."
        ],
        "codeSnippets": [],
        "logUpdates": [
          "Defined the free, premium, and card-required trial product rules.",
          "Selected a React/Tauri desktop interface and Spring Boot/PostgreSQL backend architecture.",
          "Documented the SPG file envelope, access tracking, and device authorization model.",
          "Selected Backblaze B2 as the long-term object-storage provider.",
          "Worked through desktop build and executable distribution issues."
        ],
        "futureUpdates": [
          "Complete and validate the Windows installer/executable and website download flow.",
          "Finish image protection and recipient authorization workflows.",
          "Integrate the planned SPG packaging, image-processing, storage, and billing capabilities."
        ],
        "liveDemoPath": "",
        "imageUrl": "",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": "",
        "status": "In Progress"
      },
      {
        "id": "f1",
        "workFor": "Independent Professional Development",
        "category": "Full Stack Apps",
        "name": "Digital Portfolio V2",
        "role": "Frontend Developer / UI Designer",
        "start": "May 2026",
        "end": "July 2026",
        "shortDescription": "A responsive Angular professional portfolio rebuilt entirely from scratch, with a custom Midnight Neon design system and structured project and career content.",
        "longDescription": "Digital Portfolio V2 is my current professional website, developed as a completely new project rather than a revision of my unpublished V1 site. I restarted the implementation and visual design from the ground up, creating a distinct Midnight Neon theme using Angular, TypeScript, Bootstrap, and custom SCSS/CSS. The website presents my engineering background, technical skills, professional experience, and project case studies through reusable Angular components and structured data.",
        "problemStatment": "I wanted a new professional website that could present my engineering background and AI-focused work clearly to recruiters and technical reviewers. Instead of modifying the older, unpublished V1, I chose to rebuild with a new design and codebase.",
        "responsibilities": [
          "Restarted the portfolio as a separate project rather than modifying the V1 website or reusing its codebase.",
          "Designed the site structure, visual hierarchy, navigation, and responsive page layouts.",
          "Created a consistent Midnight Neon palette and reusable component styling.",
          "Built Angular sections for the hero, about, metrics, skills, experience, projects, and contact areas.",
          "Organized resume and project information into reusable TypeScript data objects.",
          "Refined typography, layout consistency, project presentation, and responsive behavior."
        ],
        "skills": [
          "Angular",
          "TypeScript",
          "HTML5",
          "CSS3",
          "SCSS",
          "Bootstrap",
          "Responsive Design",
          "UI Component Design",
          "Data-Driven Rendering"
        ],
        "features": [
          "Responsive navigation and introductory hero section.",
          "Professional summary, strengths, metrics, and technical skills.",
          "Career timeline and featured-project sections.",
          "Data-driven project detail content.",
          "Contact section and consistent dark-mode design."
        ],
        "challenges": [
          "Balancing a visually distinctive theme with professional readability.",
          "Keeping reusable component styling consistent with Bootstrap utilities.",
          "Organizing detailed career and project information in a maintainable structure."
        ],
        "decisions": [
          "Created an independent V2 implementation with a new theme, layout, and code instead of refining V1.",
          "Used Angular and TypeScript for component-based, data-driven page content.",
          "Built a custom Midnight Neon design system instead of relying on a generic site theme.",
          "Separated page content from templates so project descriptions and resume details can be updated directly."
        ],
        "codeSnippets": [],
        "logUpdates": [
          "Started V2 as a new website from the ground up, separate from the unpublished original portfolio.",
          "Established the Midnight Neon palette and visual direction.",
          "Built responsive sections for the main portfolio experience.",
          "Organized career and project data into structured TypeScript exports."
        ],
        "futureUpdates": [
          "Consider the separately planned content-editing/admin functionality in a future version."
        ],
        "liveDemoPath": "",
        "imageUrl": "assets/images/projects/digital-portfolio.png",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": ""
      },
      {
        "id": "f3",
        "workFor": "Independent Professional Development",
        "category": "Full Stack Apps",
        "name": "Digital Portfolio V1",
        "role": "Website Developer",
        "start": "",
        "end": "",
        "publicationStatus": "Unpublished",
        "shortDescription": "My first professional portfolio website, created several years before V2 with its own codebase, design, and visual theme. It was never published.",
        "longDescription": "Digital Portfolio V1 was the original professional website I built several years before creating my current portfolio. It had a separate codebase, a different visual theme, and a distinct appearance. I completed work on this earlier website but did not publish it. Rather than revisiting or redesigning the original code, I later chose to start Digital Portfolio V2 as an entirely new project from the ground up.",
        "problemStatment": "I wanted to create an initial personal website to represent my professional work and technical background. This first version became a separate, unpublished project rather than the foundation for V2.",
        "responsibilities": [
          "Developed an initial professional portfolio website.",
          "Created a separate codebase and visual design, distinct from the later V2 website."
        ],
        "skills": [],
        "features": [],
        "challenges": [],
        "decisions": [
          "Kept the original website unpublished.",
          "Later chose to build V2 from scratch rather than updating the V1 codebase."
        ],
        "codeSnippets": [],
        "logUpdates": [
          "Built an original portfolio website years before V2.",
          "The original website was not published."
        ],
        "futureUpdates": [],
        "liveDemoPath": "",
        "imageUrl": "",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": ""
      }
    ]
  },
  {
    "projectCategory": "Engineering Projects",
    "projects": [
      {
        "id": "e1",
        "workFor": "University of New Haven — Capstone Team",
        "category": "Engineering Projects",
        "name": "Blood Leak Detection Sensor",
        "role": "Computer Engineering Team Member",
        "start": "2020",
        "end": "2020",
        "shortDescription": "A multidisciplinary capstone prototype for detecting blood leaks using custom sensor technology.",
        "longDescription": "Worked on a multidisciplinary computer engineering capstone team that designed and prototyped a blood leak detection sensor for Strain Measurement Devices, a company focused on custom sensor solutions. My contributions included developing a testing experiment protocol and supporting circuit design and printed circuit board layout.",
        "problemStatment": "The capstone addressed the design and evaluation of a sensor-based blood leak detection concept.",
        "responsibilities": [
          "Collaborated on the design and prototype of a blood leak detection sensor.",
          "Formulated a testing experiment protocol.",
          "Contributed to circuit design and PCB layout."
        ],
        "skills": [
          "Circuit Design",
          "PCB Layout",
          "Sensor Prototyping",
          "Experimental Test Design",
          "Multidisciplinary Collaboration"
        ],
        "features": [
          "Sensor-based blood leak detection prototype.",
          "Circuit and PCB design.",
          "Defined experimental testing protocol."
        ],
        "challenges": [],
        "decisions": [
          "Used a multidisciplinary design approach that combined hardware prototyping and evaluation."
        ],
        "codeSnippets": [],
        "logUpdates": [],
        "futureUpdates": [],
        "liveDemoPath": "",
        "imageUrl": "",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": ""
      },
      {
        "id": "e2",
        "workFor": "University of New Haven — Capstone Team",
        "category": "Engineering Projects",
        "name": "Aerosol Particle Analyzer Safety System",
        "role": "Computer Engineering Team Member",
        "start": "2020",
        "end": "2020",
        "shortDescription": "A safety and automation subsystem for integrating an aerosol particle mass analyzer with supporting equipment.",
        "longDescription": "Collaborated on a multidisciplinary capstone project for a University of New Haven research professor to design and construct a safety system around an aerosol particle mass analyzer. I designed and developed the four-way valve automation subsystem, including its circuit, PCB layout, and firmware. The project was supported by the National Science Foundation.",
        "problemStatment": "The research apparatus required a safe way to coordinate a four-way valve within an analyzer system.",
        "responsibilities": [
          "Collaborated on the design and construction of a safety system for a research analyzer.",
          "Designed the four-way-valve automation subsystem circuit.",
          "Developed the subsystem PCB layout and firmware."
        ],
        "skills": [
          "Embedded Firmware",
          "Circuit Design",
          "PCB Layout",
          "Hardware Automation",
          "Systems Integration"
        ],
        "features": [
          "Four-way valve automation subsystem.",
          "Safety-focused analyzer integration.",
          "Circuit, PCB, and firmware deliverables."
        ],
        "challenges": [],
        "decisions": [
          "Created a dedicated automation subsystem as part of the larger safety-system design."
        ],
        "codeSnippets": [],
        "logUpdates": [],
        "futureUpdates": [],
        "liveDemoPath": "",
        "imageUrl": "",
        "liveDemoUrl": "",
        "githubUrl": "",
        "videoURL": "",
        "sysFlowDiagramPath": ""
      }
    ]
  }
];

export const EngineeringProcess = [
  {
    "id": "01",
    "title": "Understand",
    "text": "I clarify the problem, review requirements, and identify the systems, users, and constraints involved.",
    "iconUrl": "bi bi-search"
  },
  {
    "id": "02",
    "title": "Design & Document",
    "text": "I organize the solution into components, data flows, and clearly documented decisions before implementation.",
    "iconUrl": "bi bi-diagram-3"
  },
  {
    "id": "03",
    "title": "Build & Integrate",
    "text": "I implement features incrementally and connect the application, data, and supporting services.",
    "iconUrl": "bi bi-code-square"
  },
  {
    "id": "04",
    "title": "Test & Troubleshoot",
    "text": "I validate behavior, investigate failures through logs and data, and refine the solution based on what the evidence shows.",
    "iconUrl": "bi bi-bug"
  },
  {
    "id": "05",
    "title": "Release & Monitor",
    "text": "I check release behavior, monitor operational health where applicable, and document improvements for the next iteration.",
    "iconUrl": "bi bi-rocket-takeoff"
  }
];
