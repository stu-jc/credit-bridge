import { mutation } from "./_generated/server";
import { Id } from "./_generated/dataModel";

type Assessment = {
  name: string | null;
  weight: number | null;
  type: string | null;
};

type SubjectSeed = {
  demoId: string;
  university: string;
  code: string;
  title: string;
  faculty: string | null;
  level: string | null;
  credit_points: number | null;
  description: string | null;
  learning_outcomes: string[];
  topics: string[];
  prerequisites: string[];
  assessments: Assessment[];
  source_file: string | null;
};

type MatchSeed = {
  demoId: string;
  home: string;
  host: string;
  score: number;
  status: "suggested" | "approved" | "rejected" | "needs_review";
  strengths: string[];
  risks: string[];
  missing_fields: string[];
  explanation: string;
  reviewer_notes: string;
  evidence: string[];
  approved_at: string | null;
  approved_by: string | null;
  prior_approval_count: number;
  recommendation: "strong match" | "possible match" | "weak match" | "not recommended";
  learning_outcome_similarity: number;
  topic_similarity: number;
  assessment_similarity: number;
  level_prerequisite_fit: number;
  credit_workload_compatibility: number;
};

type PackSeed = {
  matchDemoId: string;
  comparison_table: { area: string; home: string; host: string; note: string }[];
  learning_outcome_alignment: string[];
  assessment_comparison: string;
  credit_workload_comparison: string;
  prerequisite_notes: string;
  risk_flags: string[];
  missing_information: string[];
  justification_paragraph: string;
  created_at: number;
};

const subjectSeeds: SubjectSeed[] = [
  {
    demoId: "uts-ml",
    university: "UTS",
    code: "31253",
    title: "Machine Learning / Pattern Recognition",
    faculty: "Faculty of Engineering and IT",
    level: "Undergraduate level 3",
    credit_points: 6,
    description:
      "Introduces supervised and unsupervised learning, pattern recognition, model evaluation, neural networks, and applied machine learning workflows.",
    learning_outcomes: [
      "Select appropriate machine learning methods for structured problems",
      "Evaluate classification, regression, and clustering models",
      "Apply neural networks and pattern recognition techniques",
      "Communicate model limitations and ethical risks"
    ],
    topics: [
      "supervised learning",
      "unsupervised learning",
      "feature engineering",
      "neural networks",
      "model evaluation",
      "pattern recognition"
    ],
    prerequisites: ["Programming fundamentals", "Linear algebra", "Statistics"],
    assessments: [
      { name: "Laboratory portfolio", weight: 30, type: "lab" },
      { name: "Applied machine learning project", weight: 30, type: "project" },
      { name: "Final examination", weight: 40, type: "exam" }
    ],
    source_file: "uts-machine-learning-outline.pdf"
  },
  {
    demoId: "uts-se",
    university: "UTS",
    code: "41025",
    title: "Software Engineering",
    faculty: "Faculty of Engineering and IT",
    level: "Undergraduate level 3",
    credit_points: 6,
    description: "Covers software process, requirements, design, testing, teamwork, and delivery of maintainable systems.",
    learning_outcomes: [
      "Elicit and document software requirements",
      "Apply design and architecture practices",
      "Use testing and quality assurance methods",
      "Work effectively in software teams"
    ],
    topics: ["requirements", "architecture", "testing", "agile delivery", "maintenance"],
    prerequisites: ["Object-oriented programming"],
    assessments: [
      { name: "Team project", weight: 45, type: "project" },
      { name: "Design portfolio", weight: 25, type: "portfolio" },
      { name: "Exam", weight: 30, type: "exam" }
    ],
    source_file: "uts-software-engineering-outline.pdf"
  },
  {
    demoId: "uts-db",
    university: "UTS",
    code: "31271",
    title: "Database Systems",
    faculty: "Faculty of Engineering and IT",
    level: "Undergraduate level 2",
    credit_points: 6,
    description: "Introduces relational modelling, SQL, normalisation, transactions, indexing, and database application design.",
    learning_outcomes: [
      "Design normalised relational schemas",
      "Write SQL queries for data retrieval and update",
      "Explain transactions, concurrency, and recovery",
      "Evaluate database performance trade-offs"
    ],
    topics: ["SQL", "relational modelling", "normalisation", "transactions", "indexing", "query optimisation"],
    prerequisites: ["Programming fundamentals"],
    assessments: [
      { name: "SQL labs", weight: 30, type: "lab" },
      { name: "Database design assignment", weight: 30, type: "assignment" },
      { name: "Exam", weight: 40, type: "exam" }
    ],
    source_file: "uts-database-systems-outline.pdf"
  },
  {
    demoId: "uts-fintech",
    university: "UTS",
    code: "25874",
    title: "Financial Technology",
    faculty: "UTS Business School",
    level: "Undergraduate level 3",
    credit_points: 6,
    description:
      "Explores digital payments, open banking, blockchain, data-driven finance, platform regulation, and product innovation.",
    learning_outcomes: [
      "Explain major fintech business models",
      "Assess financial technology regulation and risks",
      "Analyse digital payment and open banking products",
      "Evaluate data and automation in financial services"
    ],
    topics: ["open banking", "payments", "blockchain", "regtech", "digital lending", "financial data"],
    prerequisites: ["Introductory finance or business technology"],
    assessments: [
      { name: "Case analysis", weight: 30, type: "case study" },
      { name: "Group pitch", weight: 30, type: "presentation" },
      { name: "Final report", weight: 40, type: "report" }
    ],
    source_file: "uts-financial-technology-outline.pdf"
  },
  {
    demoId: "unsw-ml",
    university: "UNSW",
    code: "COMP9417",
    title: "Machine Learning and Data Mining",
    faculty: "School of Computer Science and Engineering",
    level: "Undergraduate level 3 / Postgraduate",
    credit_points: 6,
    description:
      "Foundations of supervised and unsupervised learning, model selection, regularisation, ensemble methods, and applied data mining workflows.",
    learning_outcomes: [
      "Formulate machine learning problems from data",
      "Apply supervised and unsupervised algorithms to real datasets",
      "Use cross-validation and regularisation for model selection",
      "Critically evaluate model performance and limitations"
    ],
    topics: [
      "linear models",
      "decision trees",
      "ensemble methods",
      "neural networks",
      "clustering",
      "regularisation",
      "model evaluation"
    ],
    prerequisites: ["Data structures", "Calculus", "Linear algebra"],
    assessments: [
      { name: "Assignments", weight: 40, type: "assignment" },
      { name: "Group project", weight: 25, type: "project" },
      { name: "Final exam", weight: 35, type: "exam" }
    ],
    source_file: "unsw-machine-learning-outline.pdf"
  },
  {
    demoId: "unsw-db",
    university: "UNSW",
    code: "COMP3311",
    title: "Database Systems",
    faculty: "School of Computer Science and Engineering",
    level: "Undergraduate level 3",
    credit_points: 6,
    description:
      "Relational data modelling, SQL, transactions, concurrency, indexing, query optimisation, and database application development.",
    learning_outcomes: [
      "Design and normalise relational schemas",
      "Write complex SQL queries with joins and aggregation",
      "Explain transaction isolation and concurrency control",
      "Reason about indexing and query optimisation"
    ],
    topics: ["ER modelling", "SQL", "normalisation", "transactions", "indexing", "query optimisation"],
    prerequisites: ["Data structures", "Programming fundamentals"],
    assessments: [
      { name: "SQL labs", weight: 25, type: "lab" },
      { name: "Database project", weight: 35, type: "project" },
      { name: "Final exam", weight: 40, type: "exam" }
    ],
    source_file: "unsw-database-systems-outline.pdf"
  },
  {
    demoId: "unsw-net",
    university: "UNSW",
    code: "COMP3331",
    title: "Computer Networks and Applications",
    faculty: "School of Computer Science and Engineering",
    level: "Undergraduate level 3",
    credit_points: 6,
    description:
      "Layered network architecture, TCP/IP, application-layer protocols, routing, congestion control, and secure network programming.",
    learning_outcomes: [
      "Explain network layering and key protocols",
      "Build socket-based network applications",
      "Analyse routing and congestion control mechanisms",
      "Reason about network security and reliability"
    ],
    topics: ["TCP/IP", "HTTP/DNS", "routing", "congestion control", "sockets", "network security"],
    prerequisites: ["Operating systems", "Programming fundamentals"],
    assessments: [
      { name: "Programming assignments", weight: 40, type: "assignment" },
      { name: "Mid-semester test", weight: 20, type: "test" },
      { name: "Final exam", weight: 40, type: "exam" }
    ],
    source_file: "unsw-computer-networks-outline.pdf"
  },
  {
    demoId: "usyd-ai",
    university: "USYD",
    code: "COMP3308",
    title: "Introduction to Artificial Intelligence",
    faculty: "Faculty of Engineering",
    level: "Undergraduate level 3",
    credit_points: 6,
    description:
      "Search, knowledge representation, reasoning, machine learning fundamentals, and ethical AI considerations with practical Python implementation.",
    learning_outcomes: [
      "Apply search and reasoning algorithms",
      "Train and evaluate basic supervised learners",
      "Discuss representation and knowledge engineering trade-offs",
      "Evaluate AI systems for ethical and societal risk"
    ],
    topics: ["search", "knowledge representation", "supervised learning", "evaluation", "AI ethics"],
    prerequisites: ["Programming fundamentals", "Discrete mathematics"],
    assessments: [
      { name: "Assignments", weight: 30, type: "assignment" },
      { name: "Project", weight: 30, type: "project" },
      { name: "Final exam", weight: 40, type: "exam" }
    ],
    source_file: "usyd-intro-ai-outline.pdf"
  },
  {
    demoId: "usyd-db",
    university: "USYD",
    code: "INFO2120",
    title: "Database Systems 1",
    faculty: "Faculty of Engineering",
    level: "Undergraduate level 2",
    credit_points: 6,
    description:
      "Conceptual data modelling, relational design, SQL programming, transactions, and database application development for information systems.",
    learning_outcomes: [
      "Build conceptual and relational data models",
      "Implement SQL queries and updates",
      "Apply normalisation principles",
      "Use transactions in application code"
    ],
    topics: ["ER modelling", "SQL", "normalisation", "transactions", "application development"],
    prerequisites: ["Introductory programming"],
    assessments: [
      { name: "SQL assignments", weight: 30, type: "assignment" },
      { name: "Group project", weight: 30, type: "project" },
      { name: "Final exam", weight: 40, type: "exam" }
    ],
    source_file: "usyd-database-systems-outline.pdf"
  },
  {
    demoId: "usyd-se",
    university: "USYD",
    code: "SOFT2412",
    title: "Software Engineering Methods",
    faculty: "Faculty of Engineering",
    level: "Undergraduate level 2",
    credit_points: 6,
    description:
      "Agile methods, version control, testing, continuous integration, build automation, and team-based software delivery.",
    learning_outcomes: [
      "Practice agile software delivery",
      "Apply automated testing and continuous integration",
      "Use version control collaboratively",
      "Document and maintain software in teams"
    ],
    topics: ["agile", "git", "testing", "continuous integration", "build automation", "team practices"],
    prerequisites: ["Object-oriented programming"],
    assessments: [
      { name: "Team project", weight: 50, type: "project" },
      { name: "Practical assignments", weight: 25, type: "assignment" },
      { name: "Final exam", weight: 25, type: "exam" }
    ],
    source_file: "usyd-software-engineering-methods.pdf"
  },
  {
    demoId: "smu-sml",
    university: "SMU",
    code: "IS434",
    title: "Social Analytics and Machine Learning",
    faculty: "School of Computing and Information Systems",
    level: "Year 4 undergraduate",
    credit_points: 4,
    description:
      "Applied machine learning over social and behavioural data, including text mining, network analytics, model evaluation, and responsible deployment.",
    learning_outcomes: [
      "Apply supervised learning to social datasets",
      "Use text mining and network analytics methods",
      "Evaluate models for bias and generalisation",
      "Communicate analytics results to business stakeholders"
    ],
    topics: ["text mining", "network analytics", "supervised learning", "model evaluation", "responsible AI"],
    prerequisites: ["Statistics", "Introductory programming"],
    assessments: [
      { name: "Class participation", weight: 15, type: "participation" },
      { name: "Group analytics project", weight: 45, type: "project" },
      { name: "Final exam", weight: 40, type: "exam" }
    ],
    source_file: "smu-social-analytics-ml-outline.pdf"
  },
  {
    demoId: "smu-esd",
    university: "SMU",
    code: "IS213",
    title: "Enterprise Solution Development",
    faculty: "School of Computing and Information Systems",
    level: "Year 2 undergraduate",
    credit_points: 4,
    description:
      "Designing and building multi-tier enterprise systems, integrating relational databases, services, and front-end applications using modern frameworks.",
    learning_outcomes: [
      "Design multi-tier enterprise applications",
      "Integrate relational data with service layers",
      "Build user-facing application components",
      "Apply software engineering practice to team projects"
    ],
    topics: ["enterprise architecture", "relational data", "web services", "front-end frameworks", "agile delivery"],
    prerequisites: ["Object-oriented programming", "Introductory database concepts"],
    assessments: [
      { name: "Class participation", weight: 15, type: "participation" },
      { name: "Project milestones", weight: 55, type: "project" },
      { name: "Final exam", weight: 30, type: "exam" }
    ],
    source_file: "smu-enterprise-solution-development.pdf"
  },
  {
    demoId: "smu-geo",
    university: "SMU",
    code: "IS415",
    title: "Geospatial Analytics for Business",
    faculty: "School of Computing and Information Systems",
    level: "Year 4 undergraduate",
    credit_points: 4,
    description:
      "Spatial data structures, geocomputation, geovisualisation, point-pattern and spatial regression analysis with applications in business decision making.",
    learning_outcomes: [
      "Manage and analyse spatial datasets",
      "Apply geocomputation and spatial statistics",
      "Build geovisualisations for decision support",
      "Communicate spatial insight in business terms"
    ],
    topics: ["spatial data", "geocomputation", "geovisualisation", "spatial regression", "case analytics"],
    prerequisites: ["Statistics", "Introductory analytics"],
    assessments: [
      { name: "Take-home assignments", weight: 35, type: "assignment" },
      { name: "Group geospatial project", weight: 45, type: "project" },
      { name: "Final exam", weight: 20, type: "exam" }
    ],
    source_file: "smu-geospatial-analytics-outline.pdf"
  },
  {
    demoId: "ntu-prdl",
    university: "NTU Singapore",
    code: "CZ4042",
    title: "Pattern Recognition and Deep Learning",
    faculty: "College of Computing and Data Science",
    level: "Year 4 undergraduate",
    credit_points: 4,
    description:
      "Studies statistical pattern recognition, supervised classifiers, deep neural networks, representation learning, and practical model evaluation.",
    learning_outcomes: [
      "Implement supervised pattern recognition systems",
      "Train and evaluate deep neural network models",
      "Compare classifiers using appropriate metrics",
      "Apply feature extraction and representation learning"
    ],
    topics: [
      "Bayesian classifiers",
      "support vector machines",
      "feature extraction",
      "deep learning",
      "neural networks",
      "model evaluation"
    ],
    prerequisites: ["Data structures", "Probability and statistics", "Linear algebra"],
    assessments: [
      { name: "Laboratories", weight: 30, type: "lab" },
      { name: "Deep learning project", weight: 30, type: "project" },
      { name: "Final exam", weight: 40, type: "exam" }
    ],
    source_file: "ntu-pattern-recognition-deep-learning.pdf"
  },
  {
    demoId: "ntu-imgdl",
    university: "NTU Singapore",
    code: "CZ4123",
    title: "Image Recognition and Deep Learning",
    faculty: "College of Computing and Data Science",
    level: "Year 4 undergraduate",
    credit_points: 4,
    description:
      "Focuses on computer vision, convolutional neural networks, visual recognition pipelines, image classification, and detection tasks.",
    learning_outcomes: [
      "Develop image recognition pipelines",
      "Use convolutional neural networks for visual tasks",
      "Evaluate vision models with appropriate metrics",
      "Apply transfer learning to image datasets"
    ],
    topics: ["computer vision", "CNNs", "image classification", "object detection", "transfer learning"],
    prerequisites: ["Machine learning", "Python programming"],
    assessments: [
      { name: "Vision labs", weight: 25, type: "lab" },
      { name: "Image recognition project", weight: 45, type: "project" },
      { name: "Quiz", weight: 30, type: "quiz" }
    ],
    source_file: "ntu-image-recognition-outline.pdf"
  },
  {
    demoId: "ntu-aca",
    university: "NTU Singapore",
    code: "CZ4031",
    title: "Advanced Computer Architecture",
    faculty: "College of Computing and Data Science",
    level: "Year 4 undergraduate",
    credit_points: 4,
    description: "Examines processor pipelines, memory hierarchies, parallel architectures, performance, and hardware trade-offs.",
    learning_outcomes: [
      "Analyse processor and memory architecture trade-offs",
      "Evaluate parallel architecture performance",
      "Explain cache, pipeline, and branch prediction behaviour"
    ],
    topics: ["pipelines", "cache", "parallelism", "memory hierarchy", "processor performance"],
    prerequisites: ["Computer organisation", "Operating systems"],
    assessments: [
      { name: "Problem sets", weight: 30, type: "assignment" },
      { name: "Architecture project", weight: 20, type: "project" },
      { name: "Exam", weight: 50, type: "exam" }
    ],
    source_file: "ntu-advanced-computer-architecture.pdf"
  },
  {
    demoId: "nus-ml",
    university: "NUS",
    code: "CS3244",
    title: "Machine Learning",
    faculty: "School of Computing",
    level: "Year 3 undergraduate",
    credit_points: 4,
    description:
      "Covers core machine learning algorithms, generalisation, optimisation, evaluation, neural networks, and practical applications.",
    learning_outcomes: [
      "Explain machine learning algorithm families",
      "Train and evaluate supervised and unsupervised models",
      "Apply neural network methods to practical tasks",
      "Diagnose model overfitting and generalisation issues"
    ],
    topics: ["classification", "regression", "clustering", "neural networks", "model selection", "optimisation"],
    prerequisites: ["Data structures and algorithms", "Probability"],
    assessments: [
      { name: "Assignments", weight: 35, type: "assignment" },
      { name: "Project", weight: 25, type: "project" },
      { name: "Final exam", weight: 40, type: "exam" }
    ],
    source_file: "nus-machine-learning-outline.pdf"
  },
  {
    demoId: "nus-db",
    university: "NUS",
    code: "CS2102",
    title: "Database Systems",
    faculty: "School of Computing",
    level: "Year 2 undergraduate",
    credit_points: 4,
    description: "Introduces relational database design, SQL, constraints, normalisation, transactions, and application data management.",
    learning_outcomes: [
      "Model relational data with constraints",
      "Write SQL queries and updates",
      "Apply normalisation principles",
      "Explain transaction management"
    ],
    topics: ["relational algebra", "SQL", "normalisation", "transactions", "constraints"],
    prerequisites: ["Programming methodology"],
    assessments: [
      { name: "SQL assignments", weight: 35, type: "assignment" },
      { name: "Project", weight: 25, type: "project" },
      { name: "Exam", weight: 40, type: "exam" }
    ],
    source_file: "nus-database-systems-outline.pdf"
  },
  {
    demoId: "nus-digital",
    university: "NUS",
    code: "IS3251",
    title: "Digital Innovation and Business Technology",
    faculty: "School of Computing",
    level: "Year 3 undergraduate",
    credit_points: 4,
    description:
      "Explores digital transformation, platform strategy, business technology adoption, innovation management, and organisational change.",
    learning_outcomes: [
      "Analyse digital innovation cases",
      "Evaluate platform and ecosystem strategies",
      "Assess organisational technology adoption",
      "Communicate a business technology recommendation"
    ],
    topics: ["digital transformation", "platform strategy", "innovation", "technology adoption", "case analysis"],
    prerequisites: ["Introductory information systems"],
    assessments: [
      { name: "Case participation", weight: 20, type: "participation" },
      { name: "Group presentation", weight: 35, type: "presentation" },
      { name: "Final report", weight: 45, type: "report" }
    ],
    source_file: "nus-digital-innovation-outline.pdf"
  }
];

const matchSeeds: MatchSeed[] = [
  {
    demoId: "match-uts-ml-ntu-prdl",
    home: "uts-ml",
    host: "ntu-prdl",
    score: 91,
    status: "approved",
    strengths: [
      "Both subjects cover supervised learning, neural networks, feature extraction, and model evaluation.",
      "Assessment structures are closely aligned with labs, an applied project, and a final exam.",
      "Prerequisite expectations in probability, statistics, programming, and linear algebra are compatible."
    ],
    risks: ["NTU credit points use a different local unit system and should be mapped through exchange workload policy."],
    missing_fields: ["Weekly contact hours"],
    explanation:
      "This is the strongest candidate because it aligns on pattern recognition, neural networks, model evaluation, and applied project work while maintaining a comparable senior undergraduate level.",
    reviewer_notes: "Previously approved for UTS FEIT exchange credit where workload mapping was confirmed.",
    evidence: [
      "Learning outcome alignment across pattern recognition, neural networks, feature extraction, and model evaluation.",
      "Assessment comparison shows labs, applied project, and final exam in both subjects.",
      "Prerequisite review confirmed compatible programming, statistics, and linear algebra preparation."
    ],
    approved_at: "2026-04-18",
    approved_by: "UTS FEIT exchange reviewer",
    prior_approval_count: 4,
    recommendation: "strong match",
    learning_outcome_similarity: 93,
    topic_similarity: 92,
    assessment_similarity: 90,
    level_prerequisite_fit: 88,
    credit_workload_compatibility: 84
  },
  {
    demoId: "match-uts-ml-nus-ml",
    home: "uts-ml",
    host: "nus-ml",
    score: 88,
    status: "suggested",
    strengths: [
      "Core machine learning algorithm coverage is strongly aligned.",
      "Both subjects include supervised and unsupervised modelling with neural network content.",
      "Project and exam assessment provide comparable evidence of applied and conceptual learning."
    ],
    risks: ["NUS subject appears slightly broader and less focused on pattern recognition than the UTS home subject."],
    missing_fields: ["Detailed weekly topic schedule"],
    explanation:
      "NUS Machine Learning is a strong likely equivalent for the UTS machine learning requirement, with a small risk around explicit pattern recognition depth.",
    reviewer_notes: "",
    evidence: [
      "Topic comparison shows supervised learning, unsupervised learning, neural networks, and model evaluation overlap.",
      "Assessment evidence includes project and exam components in both outlines.",
      "Reviewer still needs the detailed weekly NUS topic schedule before final approval."
    ],
    approved_at: null,
    approved_by: null,
    prior_approval_count: 0,
    recommendation: "strong match",
    learning_outcome_similarity: 90,
    topic_similarity: 87,
    assessment_similarity: 88,
    level_prerequisite_fit: 86,
    credit_workload_compatibility: 82
  },
  {
    demoId: "match-uts-ml-ntu-imgdl",
    home: "uts-ml",
    host: "ntu-imgdl",
    score: 72,
    status: "needs_review",
    strengths: [
      "Deep learning, neural networks, and model evaluation overlap with the UTS subject.",
      "Project-heavy assessment demonstrates applied machine learning capability."
    ],
    risks: [
      "Host subject is narrower and heavily focused on computer vision.",
      "Coverage of unsupervised learning and general pattern recognition appears limited."
    ],
    missing_fields: ["Evidence of regression or clustering coverage", "Full learning outcome list"],
    explanation:
      "This is a possible partial match for students needing advanced ML exposure, but it may not satisfy a broad machine learning or pattern recognition requirement without reviewer discretion.",
    reviewer_notes: "Ask student for a detailed syllabus before approval.",
    evidence: [
      "Deep learning and model evaluation overlap is visible in both outlines.",
      "Computer vision focus may leave gaps in general pattern recognition coverage.",
      "Additional evidence is needed for regression, clustering, and full learning outcome coverage."
    ],
    approved_at: null,
    approved_by: null,
    prior_approval_count: 0,
    recommendation: "possible match",
    learning_outcome_similarity: 73,
    topic_similarity: 69,
    assessment_similarity: 78,
    level_prerequisite_fit: 76,
    credit_workload_compatibility: 80
  },
  {
    demoId: "match-uts-ml-nus-digital",
    home: "uts-ml",
    host: "nus-digital",
    score: 34,
    status: "rejected",
    strengths: ["Both subjects discuss technology applications and evidence-based decision-making."],
    risks: [
      "Subject is business technology focused rather than technical machine learning.",
      "No clear coverage of algorithms, model evaluation, neural networks, or pattern recognition.",
      "Assessment does not test implementation or technical ML competence."
    ],
    missing_fields: [],
    explanation:
      "This subject is not recommended as an equivalency for UTS Machine Learning because its outcomes are centred on business innovation rather than technical ML competence.",
    reviewer_notes: "Can be considered only as a business elective, not as ML credit.",
    evidence: [
      "Learning outcomes focus on digital transformation and platform strategy rather than ML methods.",
      "Assessment evidence is case, presentation, and report based rather than technical implementation.",
      "No source evidence shows algorithm training, model evaluation, neural networks, or pattern recognition."
    ],
    approved_at: null,
    approved_by: null,
    prior_approval_count: 0,
    recommendation: "not recommended",
    learning_outcome_similarity: 28,
    topic_similarity: 22,
    assessment_similarity: 36,
    level_prerequisite_fit: 42,
    credit_workload_compatibility: 78
  },
  {
    demoId: "match-uts-ml-ntu-aca",
    home: "uts-ml",
    host: "ntu-aca",
    score: 29,
    status: "rejected",
    strengths: ["Comparable senior undergraduate level and technical assessment expectations."],
    risks: [
      "Subject matter is computer architecture rather than machine learning.",
      "No learning outcome alignment for model training, evaluation, or pattern recognition.",
      "Prerequisites and topics point to hardware systems instead of data modelling."
    ],
    missing_fields: [],
    explanation:
      "Advanced Computer Architecture is a weak match for an ML-focused home subject despite being technically rigorous.",
    reviewer_notes: "Rejected for ML credit.",
    evidence: [
      "Topic evidence is centred on hardware systems and architecture rather than machine learning.",
      "No learning outcome evidence supports model training, evaluation, or pattern recognition.",
      "Comparable level and workload do not overcome the subject-area mismatch."
    ],
    approved_at: null,
    approved_by: null,
    prior_approval_count: 0,
    recommendation: "not recommended",
    learning_outcome_similarity: 18,
    topic_similarity: 16,
    assessment_similarity: 42,
    level_prerequisite_fit: 52,
    credit_workload_compatibility: 79
  },
  {
    demoId: "match-uts-db-nus-db",
    home: "uts-db",
    host: "nus-db",
    score: 86,
    status: "approved",
    strengths: [
      "Strong alignment on relational modelling, SQL, normalisation, and transactions.",
      "Assessment includes SQL practice, project work, and final examination."
    ],
    risks: ["Indexing and query optimisation depth should be confirmed in the detailed NUS outline."],
    missing_fields: ["Detailed performance tuning topic list"],
    explanation:
      "NUS Database Systems is a strong candidate for UTS Database Systems with close content and assessment alignment.",
    reviewer_notes: "Approved previously with detailed syllabus.",
    evidence: [
      "Subject focus aligns across relational modelling, SQL, normalisation, and transactions.",
      "Assessment comparison shows SQL practice, project or design work, and final exam evidence.",
      "Prior approval was granted after a detailed syllabus confirmed database systems depth."
    ],
    approved_at: "2026-03-22",
    approved_by: "UTS FEIT exchange reviewer",
    prior_approval_count: 2,
    recommendation: "strong match",
    learning_outcome_similarity: 88,
    topic_similarity: 86,
    assessment_similarity: 84,
    level_prerequisite_fit: 84,
    credit_workload_compatibility: 82
  }
];

const packSeeds: PackSeed[] = [
  {
    matchDemoId: "match-uts-ml-ntu-prdl",
    comparison_table: [
      {
        area: "Subject focus",
        home: "Machine learning, pattern recognition, supervised and unsupervised modelling",
        host: "Pattern recognition, supervised classifiers, deep learning, representation learning",
        note: "The host subject directly covers the home subject's central technical area."
      },
      {
        area: "Learning outcomes",
        home: "Select, train, evaluate, and communicate limitations of ML models",
        host: "Implement pattern recognition systems and evaluate deep neural models",
        note: "Outcome verbs and expected technical evidence are closely aligned."
      },
      {
        area: "Assessment",
        home: "Labs 30%, applied project 30%, final exam 40%",
        host: "Labs 30%, deep learning project 30%, final exam 40%",
        note: "Assessment mix is nearly equivalent across practical and exam-based evidence."
      },
      {
        area: "Prerequisites",
        home: "Programming, linear algebra, statistics",
        host: "Data structures, probability/statistics, linear algebra",
        note: "Required preparation is compatible for exchange approval."
      },
      {
        area: "Credit and workload",
        home: "6 UTS credit points",
        host: "4 NTU academic units",
        note: "Different credit systems require institutional workload mapping."
      }
    ],
    learning_outcome_alignment: [
      "Both subjects require students to select and apply machine learning or pattern recognition methods.",
      "Both subjects assess model evaluation using appropriate metrics and experimental evidence.",
      "Both subjects include neural network or deep learning content at senior undergraduate depth.",
      "Both subjects require applied implementation through labs and project work."
    ],
    assessment_comparison:
      "The assessment structures are highly comparable: each subject combines laboratory work, an applied technical project, and a final examination. This provides evidence of both practical implementation skill and conceptual understanding.",
    credit_workload_comparison:
      "UTS and NTU use different credit systems, so credit compatibility should be confirmed through the university exchange workload conversion policy. No content risk is apparent from the credit difference alone.",
    prerequisite_notes:
      "The prerequisite expectations are compatible. Both outlines assume programming maturity plus mathematical preparation in statistics or probability and linear algebra.",
    risk_flags: [
      "Confirm contact hours or expected workload for institutional credit conversion.",
      "Confirm whether the NTU offering is available in the student's intended exchange semester."
    ],
    missing_information: [
      "Weekly contact hours or expected independent study workload",
      "Semester availability for the student's exchange period"
    ],
    justification_paragraph:
      "Based on the supplied subject outlines, NTU CZ4042 Pattern Recognition and Deep Learning is a strong proposed equivalent for UTS 31253 Machine Learning / Pattern Recognition. The subjects align closely across supervised learning, pattern recognition, neural networks, feature extraction, and model evaluation. Their assessment structures are also comparable, with laboratory work, an applied project, and a final examination in both subjects. Approval should remain subject to institutional workload conversion and confirmation of offering availability, but the academic content provides a strong preliminary basis for credit transfer.",
    created_at: new Date("2026-05-09").getTime()
  },
  {
    matchDemoId: "match-uts-db-nus-db",
    comparison_table: [
      {
        area: "Subject focus",
        home: "Relational databases, SQL, normalisation, transactions",
        host: "Relational design, SQL, constraints, normalisation, transactions",
        note: "Core database systems coverage is closely aligned."
      },
      {
        area: "Assessment",
        home: "SQL labs, design assignment, exam",
        host: "SQL assignments, project, exam",
        note: "Both test query writing, design, and conceptual understanding."
      }
    ],
    learning_outcome_alignment: [
      "Both subjects require relational schema design.",
      "Both subjects assess SQL query and update capability.",
      "Both subjects include transaction management concepts."
    ],
    assessment_comparison:
      "Assessment is comparable across SQL practice, database design or project work, and a final exam.",
    credit_workload_comparison: "Credit systems differ and require exchange workload conversion.",
    prerequisite_notes: "Both subjects require prior programming capability.",
    risk_flags: ["Confirm indexing and query optimisation depth in the NUS outline."],
    missing_information: ["Detailed weekly performance tuning topics"],
    justification_paragraph:
      "NUS CS2102 Database Systems is a strong proposed equivalent for UTS Database Systems because the subjects align across relational modelling, SQL, normalisation, and transaction concepts.",
    created_at: new Date("2026-05-09").getTime()
  }
];

const studentProfileSeeds = [
  {
    home_university: "UTS",
    host_university: "NTU Singapore",
    degree: "Bachelor of Computing Science",
    completed_subjects: ["Programming 2", "Linear Algebra", "Database Systems"],
    required_subjects: ["Machine Learning / Pattern Recognition", "Software Engineering"],
    interests: ["applied machine learning", "fintech", "responsible AI"]
  }
];

function buildEmbeddingText(s: SubjectSeed) {
  return [
    s.title,
    s.description ?? "",
    ...s.learning_outcomes,
    ...s.topics,
    ...s.prerequisites,
    s.assessments.map((a) => `${a.type ?? ""} ${a.name ?? ""}`).join(" ")
  ]
    .filter(Boolean)
    .join(" ");
}

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    const existingSubjects = await ctx.db.query("subjects").collect();
    const existingByKey = new Map(existingSubjects.map((s) => [`${s.university}::${s.code}`, s._id]));

    const subjectIdMap = new Map<string, Id<"subjects">>();
    let subjectsInserted = 0;
    for (const s of subjectSeeds) {
      const key = `${s.university}::${s.code}`;
      const existingId = existingByKey.get(key);
      if (existingId) {
        subjectIdMap.set(s.demoId, existingId);
        continue;
      }

      const id = await ctx.db.insert("subjects", {
        university: s.university,
        code: s.code,
        title: s.title,
        faculty: s.faculty,
        level: s.level,
        credit_points: s.credit_points,
        description: s.description,
        learning_outcomes: s.learning_outcomes,
        topics: s.topics,
        prerequisites: s.prerequisites,
        assessments: s.assessments,
        source_file: s.source_file,
        embedding_text: buildEmbeddingText(s),
        valid_outline: true,
        missing_fields: [],
        extraction_warnings: [],
        created_at: now,
        updated_at: now
      });
      subjectIdMap.set(s.demoId, id);
      subjectsInserted += 1;
    }

    const existingMatches = await ctx.db.query("matches").collect();
    const existingMatchKeys = new Set(
      existingMatches.map((m) => `${m.home_subject_id}::${m.host_subject_id}`)
    );

    const matchIdMap = new Map<string, Id<"matches">>();
    let matchesInserted = 0;
    for (const m of matchSeeds) {
      const homeId = subjectIdMap.get(m.home);
      const hostId = subjectIdMap.get(m.host);
      if (!homeId || !hostId) {
        throw new Error(`Missing subject for match ${m.demoId}`);
      }
      const key = `${homeId}::${hostId}`;
      const existing = existingMatches.find((row) => `${row.home_subject_id}::${row.host_subject_id}` === key);
      if (existing) {
        matchIdMap.set(m.demoId, existing._id);
        continue;
      }
      if (existingMatchKeys.has(key)) continue;

      const id = await ctx.db.insert("matches", {
        home_subject_id: homeId,
        host_subject_id: hostId,
        score: m.score,
        status: m.status,
        strengths: m.strengths,
        risks: m.risks,
        missing_fields: m.missing_fields,
        explanation: m.explanation,
        reviewer_notes: m.reviewer_notes,
        evidence: m.evidence,
        approved_at: m.approved_at ? new Date(m.approved_at).getTime() : undefined,
        approved_by: m.approved_by ?? undefined,
        prior_approval_count: m.prior_approval_count,
        recommendation: m.recommendation,
        learning_outcome_similarity: m.learning_outcome_similarity,
        topic_similarity: m.topic_similarity,
        assessment_similarity: m.assessment_similarity,
        level_prerequisite_fit: m.level_prerequisite_fit,
        credit_workload_compatibility: m.credit_workload_compatibility,
        created_at: now,
        updated_at: now
      });
      matchIdMap.set(m.demoId, id);
      matchesInserted += 1;
    }

    let packsInserted = 0;
    for (const p of packSeeds) {
      const matchId = matchIdMap.get(p.matchDemoId);
      if (!matchId) {
        throw new Error(`Missing match for pack ${p.matchDemoId}`);
      }
      const existingPack = await ctx.db
        .query("approvalPacks")
        .withIndex("by_match", (q) => q.eq("match_id", matchId))
        .first();
      if (existingPack) continue;

      await ctx.db.insert("approvalPacks", {
        match_id: matchId,
        comparison_table: p.comparison_table,
        learning_outcome_alignment: p.learning_outcome_alignment,
        assessment_comparison: p.assessment_comparison,
        credit_workload_comparison: p.credit_workload_comparison,
        prerequisite_notes: p.prerequisite_notes,
        risk_flags: p.risk_flags,
        missing_information: p.missing_information,
        justification_paragraph: p.justification_paragraph,
        created_at: p.created_at
      });
      packsInserted += 1;
    }

    const existingProfiles = await ctx.db.query("studentProfiles").collect();
    let profilesInserted = 0;
    for (const profile of studentProfileSeeds) {
      const exists = existingProfiles.some(
        (row) =>
          row.home_university === profile.home_university &&
          row.host_university === profile.host_university &&
          row.degree === profile.degree
      );
      if (exists) continue;

      await ctx.db.insert("studentProfiles", {
        ...profile,
        created_at: now,
        updated_at: now
      });
      profilesInserted += 1;
    }

    return {
      skipped: false,
      subjects: subjectsInserted,
      matches: matchesInserted,
      approvalPacks: packsInserted,
      studentProfiles: profilesInserted
    };
  }
});

export const reset = mutation({
  args: {},
  handler: async (ctx) => {
    for (const table of ["approvalPacks", "institutionReviews", "matches", "uploadedFiles", "studentProfiles", "subjects"] as const) {
      const rows = await ctx.db.query(table).collect();
      for (const row of rows) {
        await ctx.db.delete(row._id);
      }
    }
    return { ok: true };
  }
});
