// CreditBridge sample data — realistic university subjects + matches.
// All names public-domain factual references; sample outlines are fictional.

const INSTITUTIONS = {
  uts:    { code: "UTS",    name: "University of Technology Sydney",      city: "Sydney",     country: "AU" },
  usyd:   { code: "USYD",   name: "The University of Sydney",             city: "Sydney",     country: "AU" },
  unsw:   { code: "UNSW",   name: "UNSW Sydney",                          city: "Sydney",     country: "AU" },
  nus:    { code: "NUS",    name: "National University of Singapore",     city: "Singapore",  country: "SG" },
  ntu:    { code: "NTU",    name: "Nanyang Technological University",     city: "Singapore",  country: "SG" },
  smu:    { code: "SMU",    name: "Singapore Management University",      city: "Singapore",  country: "SG" },
  imp:    { code: "IMP",    name: "Imperial College London",              city: "London",     country: "UK" },
  ucl:    { code: "UCL",    name: "University College London",            city: "London",     country: "UK" },
  tsi:    { code: "TSING",  name: "Tsinghua University",                  city: "Beijing",    country: "CN" },
  pku:    { code: "PKU",    name: "Peking University",                    city: "Beijing",    country: "CN" },
  ucb:    { code: "UCB",    name: "UC Berkeley",                          city: "Berkeley",   country: "US" },
  uw:     { code: "UW",     name: "University of Washington",             city: "Seattle",    country: "US" },
};

// Home subjects for the student demo (UTS).
const HOME_SUBJECTS = [
  {
    id: "uts-37233",
    inst: "uts",
    code: "37233",
    title: "Linear Algebra",
    creditPoints: 6,
    contactHours: 48,
    semester: "Autumn",
    level: "Undergraduate, Year 1",
    description:
      "Vector spaces, linear maps, matrix algebra, eigenvalues and eigenvectors with applications in data analysis.",
    los: [
      "Solve systems of linear equations using Gaussian elimination",
      "Determine bases and dimension of finite-dimensional vector spaces",
      "Compute determinants, eigenvalues and eigenvectors",
      "Diagonalise symmetric matrices via orthogonal transformations",
      "Apply singular value decomposition to data and image problems",
    ],
    assessment: [
      { kind: "Quizzes", weight: 20 },
      { kind: "Mid-semester exam", weight: 30 },
      { kind: "Final exam", weight: 50 },
    ],
  },
  {
    id: "uts-21129",
    inst: "uts",
    code: "21129",
    title: "Managing People and Organisations",
    creditPoints: 6,
    contactHours: 36,
    semester: "Spring",
    level: "Undergraduate, Year 2",
    description:
      "Organisational behaviour, motivation, group dynamics and contemporary leadership in cross-cultural contexts.",
    los: [
      "Analyse motivation and group dynamics in modern organisations",
      "Evaluate leadership theories across cultural contexts",
      "Apply organisational design principles to real cases",
      "Develop ethical decision-making frameworks for managers",
    ],
    assessment: [
      { kind: "Reflective journal", weight: 20 },
      { kind: "Group case study",   weight: 30 },
      { kind: "Final exam",          weight: 50 },
    ],
  },
  {
    id: "uts-31250",
    inst: "uts",
    code: "31250",
    title: "Introduction to Data Analytics",
    creditPoints: 6,
    contactHours: 48,
    semester: "Autumn",
    level: "Undergraduate, Year 2",
    description:
      "Foundations of data wrangling, exploratory analysis, regression and classification with Python.",
    los: [
      "Wrangle tabular data using Python and pandas",
      "Perform exploratory data analysis and produce visualisations",
      "Build linear and logistic regression models",
      "Evaluate models with appropriate metrics and cross-validation",
    ],
    assessment: [
      { kind: "Lab assignments", weight: 30 },
      { kind: "Group project",   weight: 30 },
      { kind: "Final exam",      weight: 40 },
    ],
  },
  {
    id: "uts-48024",
    inst: "uts",
    code: "48024",
    title: "Applications Programming",
    creditPoints: 6,
    contactHours: 48,
    semester: "Autumn",
    level: "Undergraduate, Year 1",
    description:
      "Object-oriented programming with Java; abstraction, inheritance, polymorphism and design patterns.",
    los: [
      "Write object-oriented programs in Java",
      "Apply inheritance and polymorphism appropriately",
      "Use common design patterns (Strategy, Observer, Factory)",
      "Implement collections, generics and exception handling",
    ],
    assessment: [
      { kind: "Programming assignments", weight: 50 },
      { kind: "Final exam",              weight: 50 },
    ],
  },
];

// Matches keyed by home-subject id. Each match references a host subject + AI verdict.
const MATCHES = {
  "uts-37233": [
    {
      id: "m-3723301",
      hostInst: "nus",
      host: {
        code: "MA1101R",
        title: "Linear Algebra I",
        contactHours: 52,
        creditPoints: 4,
        los: [
          "Solve linear systems by row reduction and matrix methods",
          "Determine bases, dimension and rank of vector spaces",
          "Compute determinants and apply Cramer's rule",
          "Compute eigenvalues, eigenvectors and diagonalise matrices",
          "Apply orthogonality and Gram–Schmidt procedure",
        ],
        assessment: [
          { kind: "Tutorials & quizzes", weight: 20 },
          { kind: "Midterm",             weight: 30 },
          { kind: "Final exam",          weight: 50 },
        ],
      },
      score: 0.94,
      tier: "strong",
      dims: { learning: 95, content: 96, hours: 92, assessment: 90 },
      narrative:
        "An almost direct equivalent. Topic coverage is identical through SVD-adjacent material; assessment weighting and contact hours align closely.",
      strengths: [
        "All five UTS learning outcomes are covered with comparable depth",
        "Final-exam-weighted, similar to UTS pattern",
        "Contact-hour gap is within 8% (52 vs 48)",
      ],
      risks: [
        "MA1101R does not formally cover SVD; that material lives in MA2101",
      ],
      missing: [
        "SVD applications to data/image problems (UTS LO 5)",
      ],
      status: "approved",
    },
    {
      id: "m-3723302",
      hostInst: "ntu",
      host: {
        code: "MH1200",
        title: "Linear Algebra II",
        contactHours: 39,
        creditPoints: 3,
        los: [
          "Vector spaces, subspaces and linear independence",
          "Linear transformations and change of basis",
          "Inner product spaces and orthogonalisation",
          "Eigentheory and applications",
        ],
        assessment: [
          { kind: "CAs",       weight: 40 },
          { kind: "Final exam", weight: 60 },
        ],
      },
      score: 0.81,
      tier: "strong",
      dims: { learning: 84, content: 86, hours: 71, assessment: 78 },
      narrative:
        "Strong content overlap but contact hours run roughly 18% lower than UTS. SVD coverage is partial.",
      strengths: [
        "Inner product spaces and orthogonalisation explicitly listed",
        "Eigentheory covered with applications",
      ],
      risks: [
        "Lower contact hours (39 vs 48)",
        "SVD is mentioned but not formally assessed",
      ],
      missing: [
        "Diagonalisation of symmetric matrices via orthogonal transformations (partial)",
      ],
      status: "needs-review",
    },
    {
      id: "m-3723303",
      hostInst: "imp",
      host: {
        code: "MATH40002",
        title: "Linear Algebra and Groups",
        contactHours: 60,
        creditPoints: 7.5,
        los: [
          "Vector spaces over R and C",
          "Determinants, eigenvalues and diagonalisation",
          "Inner product spaces and spectral theorem",
          "Introduction to group theory",
        ],
        assessment: [
          { kind: "Problem sheets", weight: 10 },
          { kind: "Final exam",     weight: 90 },
        ],
      },
      score: 0.72,
      tier: "partial",
      dims: { learning: 78, content: 70, hours: 88, assessment: 52 },
      narrative:
        "Solid linear-algebra core but ~30% of the unit covers group theory not present in UTS 37233. Heavily exam-weighted.",
      strengths: [
        "Covers spectral theorem (deeper than UTS)",
        "Greater contact hours than UTS",
      ],
      risks: [
        "Group theory content has no UTS equivalent",
        "90% final exam weighting differs sharply from UTS",
      ],
      missing: [
        "Hands-on SVD / data applications",
      ],
      status: "needs-review",
    },
    {
      id: "m-3723304",
      hostInst: "ucb",
      host: {
        code: "MATH 54",
        title: "Linear Algebra and Differential Equations",
        contactHours: 45,
        creditPoints: 4,
        los: [
          "Matrix algebra and linear systems",
          "Vector spaces, eigenvalues, diagonalisation",
          "First and second-order ODEs",
          "Systems of differential equations",
        ],
        assessment: [
          { kind: "Homework",    weight: 15 },
          { kind: "Two midterms", weight: 35 },
          { kind: "Final exam",  weight: 50 },
        ],
      },
      score: 0.58,
      tier: "partial",
      dims: { learning: 60, content: 55, hours: 72, assessment: 80 },
      narrative:
        "Roughly half the unit is differential equations not present in UTS. Linear-algebra portion is strong but compressed.",
      strengths: [
        "Assessment pattern aligns well with UTS",
      ],
      risks: [
        "ODE content is out-of-scope for the UTS subject",
        "Linear-algebra depth reduced to fit the combined unit",
      ],
      missing: [
        "Stand-alone SVD coverage",
        "Pure linear-algebra mid-semester exam scope",
      ],
      status: "draft",
    },
    {
      id: "m-3723305",
      hostInst: "tsi",
      host: {
        code: "10421094",
        title: "Linear Algebra (H)",
        contactHours: 64,
        creditPoints: 4,
        los: [
          "Abstract vector spaces and linear maps",
          "Canonical forms and Jordan decomposition",
          "Bilinear and quadratic forms",
          "Spectral theory of operators",
        ],
        assessment: [
          { kind: "Assignments", weight: 30 },
          { kind: "Final exam",   weight: 70 },
        ],
      },
      score: 0.41,
      tier: "weak",
      dims: { learning: 55, content: 40, hours: 95, assessment: 50 },
      narrative:
        "Honours-track unit pitched well above UTS 37233. Considerable proof-based content; computational/applied portion is small.",
      strengths: [
        "Comprehensive theoretical foundation",
      ],
      risks: [
        "Significantly higher conceptual prerequisite",
        "Limited applied / computational treatment",
      ],
      missing: [
        "Applied data examples (UTS LO 5)",
        "Introductory-level pacing",
      ],
      status: "rejected",
    },
  ],
  "uts-21129": [
    {
      id: "m-2112901",
      hostInst: "smu",
      host: {
        code: "OBHR101",
        title: "Organisational Behaviour & Human Resources",
        contactHours: 39,
        creditPoints: 1,
        los: [
          "Motivation and individual differences",
          "Group dynamics and team effectiveness",
          "Leadership and organisational culture",
          "HR practices in cross-cultural contexts",
        ],
        assessment: [
          { kind: "Class participation", weight: 20 },
          { kind: "Group project",       weight: 35 },
          { kind: "Final exam",          weight: 45 },
        ],
      },
      score: 0.88,
      tier: "strong",
      dims: { learning: 92, content: 88, hours: 84, assessment: 86 },
      narrative:
        "Closely matches UTS in topics and assessment philosophy; SMU's seminar format aligns with reflective coursework.",
      strengths: [
        "All four UTS LOs covered explicitly",
        "Cross-cultural emphasis matches UTS framing",
      ],
      risks: [
        "Slightly fewer contact hours",
      ],
      missing: [],
      status: "approved",
    },
    {
      id: "m-2112902",
      hostInst: "ucl",
      host: {
        code: "MSIN0010",
        title: "People and Organisations",
        contactHours: 30,
        creditPoints: 15,
        los: [
          "Theories of motivation and engagement",
          "Power, conflict and politics in organisations",
          "Leadership across contexts",
        ],
        assessment: [
          { kind: "Essay",       weight: 60 },
          { kind: "Group report", weight: 40 },
        ],
      },
      score: 0.74,
      tier: "partial",
      dims: { learning: 80, content: 78, hours: 60, assessment: 65 },
      narrative:
        "Topic coverage is good but contact hours are notably lower; assessment is essay-heavy with no exam.",
      strengths: [
        "Strong theoretical grounding",
      ],
      risks: [
        "No final exam (UTS pattern includes one)",
        "Lower contact hours",
      ],
      missing: [
        "Ethical decision-making framework (UTS LO 4)",
      ],
      status: "needs-review",
    },
  ],
  "uts-31250": [
    {
      id: "m-3125001",
      hostInst: "nus",
      host: {
        code: "DSA1101",
        title: "Introduction to Data Science",
        contactHours: 52,
        creditPoints: 4,
        los: [
          "Data wrangling and visualisation in R",
          "Regression and classification fundamentals",
          "Model selection and evaluation",
          "Reproducible analysis workflows",
        ],
        assessment: [
          { kind: "Labs",        weight: 30 },
          { kind: "Project",     weight: 30 },
          { kind: "Final exam",   weight: 40 },
        ],
      },
      score: 0.86,
      tier: "strong",
      dims: { learning: 90, content: 84, hours: 92, assessment: 95 },
      narrative:
        "Strong overall match. Tooling differs (R vs Python) but learning outcomes and assessment alignment are excellent.",
      strengths: [
        "Identical assessment weighting to UTS",
        "All four UTS LOs covered",
      ],
      risks: [
        "Different language ecosystem (R rather than Python)",
      ],
      missing: [],
      status: "approved",
    },
    {
      id: "m-3125002",
      hostInst: "uw",
      host: {
        code: "INFO 201",
        title: "Technical Foundations of Informatics",
        contactHours: 44,
        creditPoints: 5,
        los: [
          "Data manipulation in R/Python",
          "Statistical exploration and visualisation",
          "Version control and collaborative coding",
        ],
        assessment: [
          { kind: "Weekly assignments", weight: 50 },
          { kind: "Final project",      weight: 50 },
        ],
      },
      score: 0.69,
      tier: "partial",
      dims: { learning: 70, content: 66, hours: 88, assessment: 58 },
      narrative:
        "Solid foundation but no formal regression/classification component; project-only assessment differs from UTS.",
      strengths: [
        "Direct overlap on data wrangling and visualisation",
      ],
      risks: [
        "No exam in assessment plan",
        "Modelling content is light",
      ],
      missing: [
        "Logistic regression",
        "Cross-validation metrics",
      ],
      status: "needs-review",
    },
  ],
  "uts-48024": [
    {
      id: "m-4802401",
      hostInst: "ntu",
      host: {
        code: "CZ1007",
        title: "Introduction to Computational Thinking",
        contactHours: 52,
        creditPoints: 3,
        los: [
          "Programming in C with control flow",
          "Functions, arrays and pointers",
          "Recursion and basic algorithms",
        ],
        assessment: [
          { kind: "Lab assignments", weight: 40 },
          { kind: "Final exam",       weight: 60 },
        ],
      },
      score: 0.42,
      tier: "weak",
      dims: { learning: 38, content: 32, hours: 88, assessment: 70 },
      narrative:
        "Different language paradigm (procedural C vs OO Java) and no design-pattern content.",
      strengths: [
        "Covers fundamental programming concepts",
      ],
      risks: [
        "No object-oriented coverage",
        "No design patterns or polymorphism",
      ],
      missing: [
        "OOP, inheritance, polymorphism (UTS LOs 1–2)",
        "Design patterns (UTS LO 3)",
      ],
      status: "draft",
    },
  ],
};

// Reviewer queue (institution side)
const QUEUE = [
  { id: "q-001", subject: "Linear Algebra I",                     hostCode: "MA1101R", hostInst: "nus",  pair: "UTS 37233", confidence: 0.94, status: "needs-review", submitted: "2026-04-22", reviewer: null },
  { id: "q-002", subject: "Linear Algebra II",                    hostCode: "MH1200",  hostInst: "ntu",  pair: "UTS 37233", confidence: 0.81, status: "needs-review", submitted: "2026-04-22", reviewer: "M. Tran" },
  { id: "q-003", subject: "Organisational Behaviour & HR",        hostCode: "OBHR101", hostInst: "smu",  pair: "UTS 21129", confidence: 0.88, status: "approved",     submitted: "2026-04-19", reviewer: "K. Singh" },
  { id: "q-004", subject: "People and Organisations",             hostCode: "MSIN0010",hostInst: "ucl",  pair: "UTS 21129", confidence: 0.74, status: "needs-review", submitted: "2026-04-21", reviewer: null },
  { id: "q-005", subject: "Introduction to Data Science",         hostCode: "DSA1101", hostInst: "nus",  pair: "UTS 31250", confidence: 0.86, status: "approved",     submitted: "2026-04-18", reviewer: "K. Singh" },
  { id: "q-006", subject: "Technical Foundations of Informatics", hostCode: "INFO 201",hostInst: "uw",   pair: "UTS 31250", confidence: 0.69, status: "needs-review", submitted: "2026-04-23", reviewer: null },
  { id: "q-007", subject: "Linear Algebra and Groups",            hostCode: "MATH40002",hostInst:"imp", pair: "UTS 37233", confidence: 0.72, status: "needs-review", submitted: "2026-04-21", reviewer: "M. Tran" },
  { id: "q-008", subject: "Linear Algebra (H)",                   hostCode: "10421094",hostInst:"tsi", pair: "UTS 37233", confidence: 0.41, status: "rejected",     submitted: "2026-04-15", reviewer: "K. Singh" },
  { id: "q-009", subject: "Linear Algebra and Diff Equations",    hostCode: "MATH 54", hostInst: "ucb",  pair: "UTS 37233", confidence: 0.58, status: "needs-review", submitted: "2026-04-23", reviewer: null },
  { id: "q-010", subject: "Introduction to Computational Thinking",hostCode:"CZ1007", hostInst: "ntu",  pair: "UTS 48024", confidence: 0.42, status: "needs-review", submitted: "2026-04-24", reviewer: null },
];

// Sample raw outline for the upload-parse demo
const SAMPLE_OUTLINE = `MA1101R LINEAR ALGEBRA I
National University of Singapore — Department of Mathematics
Modular Credits: 4
Semester: 1, AY 2025/26

Pre-requisites: Singapore-Cambridge GCE 'A' Level Mathematics or equivalent.

Aims & Objectives
The module is a first introduction to vector spaces, linear maps and their
matrix representations, with applications drawn from data analysis,
geometry and the natural sciences.

Learning Outcomes
On completion of this module, students will be able to:
  1. Solve linear systems by row reduction and matrix methods.
  2. Determine bases, dimension and rank of finite-dimensional vector
     spaces.
  3. Compute determinants and apply Cramer's rule.
  4. Compute eigenvalues, eigenvectors and diagonalise matrices.
  5. Apply orthogonality, projections and the Gram–Schmidt procedure.

Topics covered
- Linear systems and Gaussian elimination
- Matrix algebra, inverses, LU decomposition
- Vector spaces, subspaces, basis and dimension
- Linear transformations
- Determinants
- Eigenvalues and eigenvectors; diagonalisation
- Inner product spaces and orthogonality

Contact Hours
- Lectures: 3 hours/week × 13 weeks
- Tutorials: 1 hour/week × 13 weeks
Total: 52 contact hours

Assessment
- Tutorials & quizzes ........... 20%
- Midterm test .................. 30%
- Final examination ............. 50%

Textbook: Friedberg, Insel & Spence, Linear Algebra (5th ed.)`;

window.CB_DATA = { INSTITUTIONS, HOME_SUBJECTS, MATCHES, QUEUE, SAMPLE_OUTLINE };
