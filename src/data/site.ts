// Edit this file to change the copy on the site. Content is carried over as-is from the Flask version.
export const site = {
  name: "Tim Newbold",
  role: "Data Engineer & AI/ML Practitioner",
  title: "Tim Newbold | Data Engineer & AI/ML Practitioner",
  description:
    "I build end-to-end data platforms and predictive models that drive faster, smarter decisions.",
  intro:
    "Welcome to my portfolio, I build end-to-end data platforms and predictive models that drive faster, smarter decisions.",
  email: "timothyj.newbold@gmail.com",
  resume: "/Resume - Tim Newbold.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tim-newbold/", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/tim-newbold", icon: "github" },
    { label: "MIT ADSP Portfolio", href: "https://www.mygreatlearning.com/eportfolio/tim-newbold", icon: "mit" },
  ],
} as const;

// The skills section is drawn as a pipeline: each stage is one step of an end-to-end data platform.
// `projects` lists project titles (from projects.ts) that use this stage, shown as evidence.
export const pipeline = [
  {
    stage: "Ingest",
    body: "Build scalable business solutions using Python and SQL for automation, analytics, and app development.",
    tools: ["Python", "SQL", "Azure Data Factory"],
    projects: ["Formula One Result Prediction", "NASCAR Result Forecasting"],
  },
  {
    stage: "Store & model",
    body: "Architect and manage modern data warehouses with efficient, scalable data modeling and pipeline design.",
    tools: ["Data warehouses", "Databricks", "Semantic models"],
    projects: ["Formula One Result Prediction"],
  },
  {
    stage: "Learn",
    body: "Design and implement machine learning models for business intelligence, forecasting, and predictive analysis.",
    tools: ["Neural networks", "Forecasting", "Azure ML Studio"],
    projects: ["Facial Emotion Detection Neural Net", "Street Housing Neural Net", "Formula One Result Prediction"],
  },
  {
    stage: "Visualize",
    body: "Create compelling dashboards in Power BI and Tableau to translate complex data into clear, actionable insights.",
    tools: ["Power BI", "Tableau"],
    projects: ["Formula One Result Prediction", "FoodHub Order Analysis"],
  },
  {
    stage: "Decide",
    body: "Lead enterprise-wide analytics initiatives by aligning data strategy with business goals and cross-functional priorities.",
    tools: ["Data strategy", "Stakeholder alignment"],
    projects: [],
  },
];

// The career chart sizes each bar by start/end year. Add `impact` (one measurable result) to show it in the detail panel.
export type Job = {
  title: string;
  org: string;
  start: number;
  end: number;
  kind: "engineering" | "analytics" | "education";
  body: string;
  tags: string[];
  impact?: string;
};

export const jobs: Job[] = [
  {
    title: "Analytics & Reporting Manager",
    org: "M&T Bank",
    start: 2018,
    end: 2024,
    kind: "analytics",
    body: "Strategic leader overseeing the development and management of Business Banking's data analytics and reporting infrastructure.",
    tags: ["SQL", "Python", "Tableau", "Power BI"],
  },
  {
    title: "Software Engineer",
    org: "Integer",
    start: 2016,
    end: 2018,
    kind: "engineering",
    body: "Hybrid role combining software development and project management, focused on manufacturing applications and enterprise software solutions.",
    tags: ["SQL", "C#"],
  },
  {
    title: "Senior Data Analyst",
    org: "Citigroup",
    start: 2012,
    end: 2016,
    kind: "analytics",
    body: "Data Analyst for Citi’s Master Reference data quality platform.",
    tags: ["SQL"],
  },
  {
    title: "Software Engineer",
    org: "Algonquin Studios",
    start: 2011,
    end: 2012,
    kind: "engineering",
    body: "Software Engineer responsible for building and maintaining .NET Web applications.",
    tags: ["SQL", ".NET", "HTML", "CSS"],
  },
  {
    title: "Applied Data Science Program",
    org: "MIT Professional Education",
    start: 2024,
    end: 2025,
    kind: "education",
    body: "Earned a Certificate in Applied Data Science from MIT, gaining hands-on experience in machine learning and AI.",
    tags: ["Python", "AI", "Machine Learning"],
  },
];
