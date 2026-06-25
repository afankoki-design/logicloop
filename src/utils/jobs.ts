export interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export const JOBS_DATA: Job[] = [
  {
    id: 1,
    title: "Senior AI Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-Time",
    salary: "$140k - $180k",
    description: "LogicLoop is seeking a Senior AI Engineer to design, build, and deploy autonomous agents for our enterprise clients. You will work directly with large language models, workflow orchestration tools, and custom Python backends to solve complex automation challenges.",
    responsibilities: [
      "Design and implement multi-agent systems using LangChain, Vercel AI SDK, or similar frameworks.",
      "Integrate LLMs (OpenAI, Gemini, Claude) into existing business workflows (Make, n8n, Zapier).",
      "Optimize prompts and fine-tune models for specific industry use cases.",
      "Collaborate with product managers and clients to gather requirements and deliver high-ROI solutions."
    ],
    requirements: [
      "5+ years of software engineering experience, with heavy emphasis on Python.",
      "Deep understanding of NLP, transformers, and prompt engineering.",
      "Experience with cloud platforms (AWS, GCP) and containerization (Docker, Kubernetes).",
      "Strong problem-solving skills and ability to thrive in a fast-paced environment."
    ]
  },
  {
    id: 2,
    title: "Automation Architect",
    department: "Solutions",
    location: "New York, NY",
    type: "Full-Time",
    salary: "$130k - $160k",
    description: "As an Automation Architect, you will design end-to-end integration workflows and custom automation tools. You will lead technical implementations that bridge legacy enterprise systems and cutting-edge AI technologies, helping clients achieve maximum operational efficiency.",
    responsibilities: [
      "Architect and build robust integrations between CRM platforms, ERP systems, and AI modules.",
      "Develop custom nodes, scripts, and connectors for Make.com, n8n, and internal integration platforms.",
      "Perform technical assessments of client infrastructure and document solution architectures.",
      "Mentor junior engineers and establish best practices for testing and monitoring automated flows."
    ],
    requirements: [
      "5+ years of experience in system integrations, API design, and backend engineering.",
      "Expertise in Node.js, Python, and cloud services (Serverless, AWS Lambda).",
      "Strong background with enterprise platforms (Salesforce, HubSpot, SAP, NetSuite).",
      "Outstanding communication skills and experience presenting designs to stakeholders."
    ]
  },
  {
    id: 3,
    title: "Product Manager (AI Agents)",
    department: "Product",
    location: "San Francisco, CA",
    type: "Full-Time",
    salary: "$150k - $190k",
    description: "We are looking for a Product Manager to guide our AI Agent builder product. You will define the roadmap, run experiments, and work with engineers to create a platform that allows non-technical users to build and run their own autonomous workflows and AI chat assistants.",
    responsibilities: [
      "Define product requirements and lead cross-functional engineering and design sprints.",
      "Conduct customer discovery interviews and map user feedback to features.",
      "Establish product metrics and track performance through analytics and user behavior.",
      "Collaborate with sales and marketing on product positioning and launch strategies."
    ],
    requirements: [
      "3+ years of product management experience, preferably in SaaS, developer tools, or AI products.",
      "Basic technical understanding of LLMs, prompt engineering, and APIs.",
      "Proven track record of launching successful features from zero to one.",
      "Exceptional analytical, written, and verbal communication skills."
    ]
  },
  {
    id: 4,
    title: "Python Developer",
    department: "Engineering",
    location: "Remote",
    type: "Contract",
    salary: "$80 - $120 / hr",
    description: "We are seeking a Python Developer for a 6-month contract role to assist in writing backend scripts, scraping utilities, and custom integrations for our AI portfolio platform. This is a fast-paced role that requires deep familiarity with modern Python libraries and databases.",
    responsibilities: [
      "Write clean, documented Python scripts to process, parse, and structure user resumes.",
      "Build and optimize web scrapers and data ingestion pipelines.",
      "Implement RESTful APIs using FastAPI or Flask.",
      "Optimize SQL database queries and manage schema migrations."
    ],
    requirements: [
      "3+ years of professional development experience with Python.",
      "Proficient in FastAPI, PostgreSQL, and SQLAlchemy.",
      "Experience with data parsing libraries (pandas, Beautiful Soup, PDFPlumber).",
      "Familiarity with Git, Docker, and CI/CD pipelines."
    ]
  }
];
