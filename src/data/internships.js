export const INTERNSHIPS_DATA = [
  {
    id: "int-1",
    title: "AI Alignment & Research Engineering Intern",
    company: "Anthropic",
    companyLogoText: "AN",
    department: "Frontier Safety & LLM Evaluation",
    location: "San Francisco, CA",
    workMode: "Hybrid",
    stipend: "$60 – $72 / hr",
    duration: "12 Weeks (Summer 2026)",
    minCgpa: 3.50,
    targetMajors: ["Computer Science", "Artificial Intelligence", "Data Science", "Mathematics"],
    graduationYears: [2025, 2026, 2027],
    domains: ["Data Science & AI", "Computer Vision & NLP", "Research"],
    requiredSkills: ["Python", "PyTorch", "Transformers", "NLP", "Git", "Deep Learning"],
    preferredSkills: ["CUDA", "WandB", "RLHF", "Distributed Systems", "Hugging Face"],
    description: `Join Anthropic's Safety and Interpretability research team to study large language models, mechanistic interpretability, and steerability. You will design synthetic evaluation suites, implement distributed PyTorch training loops, profile model activations across multi-billion parameter architectures, and collaborate with leading AI safety researchers to build steerable, transparent AI systems. Strong foundational knowledge in deep learning, linear algebra, tokenization, transformer architectures, and python scientific computing is essential.`,
    keyResponsibilities: [
      "Implement and test interpretability probes and activation interventions in PyTorch.",
      "Analyze behavioral variations across frontier transformer models on safety benchmarks.",
      "Profile and optimize memory usage for large distributed evaluation pipelines.",
      "Present experimental findings to cross-functional alignment and safety teams."
    ],
    learningPaths: {
      "PyTorch": { course: "Deep Learning with PyTorch (Fast.ai / NYU)", estHours: "25 hrs", level: "Core Foundation" },
      "Transformers": { course: "Hugging Face NLP Course & Attention Mechanisms", estHours: "18 hrs", level: "Specialized" },
      "NLP": { course: "CS224N: Natural Language Processing with Deep Learning (Stanford)", estHours: "35 hrs", level: "Advanced" },
      "Distributed Training": { course: "PyTorch DDP & Megatron-LM Distributed Architecture", estHours: "15 hrs", level: "Systems" },
      "CUDA": { course: "Accelerated Computing with CUDA C/C++ (NVIDIA DLI)", estHours: "20 hrs", level: "High Performance" },
      "RLHF": { course: "Reinforcement Learning from Human Feedback Practicum (Coursera/DeepLearning.AI)", estHours: "14 hrs", level: "Frontier" }
    }
  },
  {
    id: "int-2",
    title: "Core Infrastructure & Backend SWE Intern",
    company: "Stripe",
    companyLogoText: "ST",
    department: "Financial Infrastructure & Payments Core",
    location: "Seattle, WA",
    workMode: "Remote",
    stipend: "$58 – $68 / hr",
    duration: "12 Weeks (Flexible Start)",
    minCgpa: 3.30,
    targetMajors: ["Computer Science", "Software Engineering", "Computer Engineering"],
    graduationYears: [2025, 2026, 2027, 2028],
    domains: ["Full-Stack Development", "Cloud & DevOps", "Distributed Systems"],
    requiredSkills: ["TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Git", "Docker"],
    preferredSkills: ["Go", "Distributed Systems", "Redis", "Kafka", "Microservices"],
    description: `Stripe's Payments Infrastructure team is looking for a software engineering intern to scale payment processing engines that handle billions of dollars in daily gross volume. You will build high-availability microservices, design idempotent database schemas, optimize low-latency API contracts, and deploy resilient asynchronous event queues. Candidates should be proficient in typed web services, relational database fundamentals, concurrency control, and clean unit/integration test architecture.`,
    keyResponsibilities: [
      "Architect idempotent REST & gRPC API endpoints for mission-critical payment workflows.",
      "Optimize PostgreSQL query execution plans, indexes, and write locks under heavy traffic.",
      "Build resilient event-driven workers using asynchronous queues and Dead-Letter processing.",
      "Participate in high-severity incident drills, code reviews, and production observability."
    ],
    learningPaths: {
      "Docker": { course: "Docker & Containerization Mastery (KodeKloud)", estHours: "12 hrs", level: "DevOps" },
      "PostgreSQL": { course: "High-Performance SQL & Relational Schema Design (PostgresGuide)", estHours: "16 hrs", level: "Database" },
      "TypeScript": { course: "Production TypeScript & Type-Level Programming (ExecuteProgram)", estHours: "14 hrs", level: "Core Stack" },
      "Go": { course: "Distributed Services with Go (Travis Jeffery / Pragmatic)", estHours: "22 hrs", level: "Systems" },
      "Distributed Systems": { course: "Distributed Systems Fundamentals (MIT 6.824 Notes)", estHours: "30 hrs", level: "Advanced Architecture" }
    }
  },
  {
    id: "int-3",
    title: "Cloud Data Analytics & BI Engineering Intern",
    company: "Snowflake",
    companyLogoText: "SN",
    department: "Enterprise Analytics & Data Cloud",
    location: "New York, NY",
    workMode: "Hybrid",
    stipend: "$52 – $62 / hr",
    duration: "10–12 Weeks",
    minCgpa: 3.20,
    targetMajors: ["Data Science", "Information Systems", "Computer Science", "Business Analytics"],
    graduationYears: [2025, 2026, 2027, 2028],
    domains: ["Data Science & AI", "Business Intelligence", "FinTech / Quant"],
    requiredSkills: ["SQL", "Python", "Tableau", "Pandas", "Data Modeling", "Git"],
    preferredSkills: ["dbt", "Snowflake", "Power BI", "Airflow", "A/B Testing"],
    description: `Snowflake's Enterprise Analytics organization is seeking a Data Analytics and BI Engineering intern to turn Petabytes of platform telemetry into actionable business and product insights. You will develop complex dimensional data models, build automated dbt transform pipelines, create executive dashboards, and design statistical hypotheses testing frameworks to measure customer adoption and consumption velocity. Excellent SQL proficiency and data storytelling acumen are vital.`,
    keyResponsibilities: [
      "Construct dimensional Star Schema data models and automated dbt transforms in Snowflake.",
      "Design real-time Tableau and Metabase telemetry dashboards tracking key KPI cohorts.",
      "Write automated Python data quality assertions to identify pipeline anomalies.",
      "Conduct cohort analysis and statistical significance checks on platform feature releases."
    ],
    learningPaths: {
      "SQL": { course: "Advanced SQL for Analytics: Window Functions & CTEs (Mode Analytics)", estHours: "15 hrs", level: "Core Foundation" },
      "Tableau": { course: "Visual Data Storytelling & Dashboard Design (Tableau Desktop Spec)", estHours: "12 hrs", level: "Visualization" },
      "dbt": { course: "dbt Fundamentals & Analytics Engineering (dbt Labs Certification)", estHours: "10 hrs", level: "Analytics Engineering" },
      "Snowflake": { course: "Snowflake Architecture & Virtual Warehouses (SnowPro Associate)", estHours: "14 hrs", level: "Cloud Platform" },
      "Pandas": { course: "Data Wrangling & Statistical Analysis with Python Pandas (Kaggle/DataCamp)", estHours: "16 hrs", level: "Data Science" }
    }
  },
  {
    id: "int-4",
    title: "Autonomous Systems & Computer Vision Intern",
    company: "Tesla",
    companyLogoText: "TS",
    department: "Autopilot & Vision Foundation Models",
    location: "Palo Alto, CA",
    workMode: "In-Person",
    stipend: "$55 – $65 / hr",
    duration: "12–16 Weeks",
    minCgpa: 3.50,
    targetMajors: ["Computer Science", "Robotics", "Computer Engineering", "Electrical Engineering"],
    graduationYears: [2025, 2026, 2027],
    domains: ["Computer Vision & Robotics", "Data Science & AI", "Embedded Systems"],
    requiredSkills: ["C++", "Python", "OpenCV", "Deep Learning", "PyTorch", "Linux"],
    preferredSkills: ["CUDA", "ROS2", "TensorRT", "3D Reconstruction", "SLAM"],
    description: `Join the Tesla Autopilot team to develop next-generation neural networks for vision-only real-time semantic segmentation, 3D occupancy prediction, and temporal video fusion. You will work on embedded C++ inference engines running at 60 FPS, train multi-camera attention networks on fleet datasets, optimize neural network kernels for Tesla's Full Self-Driving computer, and solve edge-case perception anomalies across complex urban traffic scenarios.`,
    keyResponsibilities: [
      "Develop and benchmark deep neural network heads for 3D object detection and depth estimation.",
      "Profile latency and memory footprint of vision models on specialized edge hardware.",
      "Curate auto-labeling pipelines across millions of diverse driving video clips.",
      "Write high-throughput C++ data loaders and hardware-accelerated computer vision routines."
    ],
    learningPaths: {
      "OpenCV": { course: "Mastering Computer Vision with OpenCV and Deep Learning (PyImageSearch)", estHours: "20 hrs", level: "Vision Foundation" },
      "C++": { course: "Modern C++ (C++17/20) for High-Performance Systems (Udemy / Cherno)", estHours: "28 hrs", level: "Core Language" },
      "TensorRT": { course: "High-Performance Deep Learning Inference with NVIDIA TensorRT", estHours: "16 hrs", level: "Edge AI" },
      "ROS2": { course: "ROS2 for Autonomous Robotics & Simulation (ConstructSim)", estHours: "22 hrs", level: "Robotics" }
    }
  },
  {
    id: "int-5",
    title: "Cloud Reliability & Platform Systems Intern",
    company: "Datadog",
    companyLogoText: "DD",
    department: "Container Orchestration & Cloud Platform",
    location: "Austin, TX",
    workMode: "Remote",
    stipend: "$54 – $64 / hr",
    duration: "12 Weeks",
    minCgpa: 3.20,
    targetMajors: ["Computer Science", "Software Engineering", "Cybersecurity", "Information Technology"],
    graduationYears: [2025, 2026, 2027, 2028],
    domains: ["Cloud & DevOps", "Distributed Systems", "Full-Stack Development"],
    requiredSkills: ["Docker", "Kubernetes", "Linux", "Python", "Git", "Cloud Infrastructure"],
    preferredSkills: ["Go", "AWS", "Terraform", "Prometheus", "CI/CD"],
    description: `Datadog's Platform Engineering group manages tens of thousands of compute instances and Kubernetes clusters processing trillions of telemetry events daily. As a cloud systems intern, you will develop infrastructure-as-code automation, build custom Kubernetes controllers, optimize node provisioning algorithms, implement zero-downtime canary deployment pipelines, and harden Linux kernel configurations against network bottlenecks.`,
    keyResponsibilities: [
      "Implement custom Kubernetes operators and CRDs for automated cluster self-healing.",
      "Codify AWS/GCP cloud resources using declarative Terraform and GitOps practices.",
      "Build automated CI/CD security scanning gates for container image artifacts.",
      "Write Prometheus instrumentation metrics and Grafana alerts for distributed cluster services."
    ],
    learningPaths: {
      "Kubernetes": { course: "Certified Kubernetes Application Developer (CKAD) Prep (Mumshad / KodeKloud)", estHours: "25 hrs", level: "Cloud Platform" },
      "Terraform": { course: "HashiCorp Certified Terraform Associate Hands-On (Bryan Krausen)", estHours: "14 hrs", level: "IaC" },
      "Linux": { course: "Linux System Administration & Kernel Networking Internals (Linux Foundation)", estHours: "20 hrs", level: "Systems" },
      "Prometheus": { course: "Observability with Prometheus and Grafana (Sysdig Academy)", estHours: "12 hrs", level: "SRE / Reliability" }
    }
  },
  {
    id: "int-6",
    title: "Quantitative Research & Algorithm Developer Intern",
    company: "Citadel Securities",
    companyLogoText: "CS",
    department: "Systematic Trading & Market Making",
    location: "New York, NY",
    workMode: "In-Person",
    stipend: "$75 – $90 / hr",
    duration: "11 Weeks",
    minCgpa: 3.70,
    targetMajors: ["Computer Science", "Mathematics", "Statistics", "Physics", "Financial Engineering"],
    graduationYears: [2025, 2026, 2027],
    domains: ["FinTech / Quant", "Data Science & AI", "High Performance Computing"],
    requiredSkills: ["C++", "Python", "Data Structures & Algorithms", "Linear Algebra", "Statistics", "Git"],
    preferredSkills: ["Low Latency", "NumPy", "Time Series Analysis", "Multithreading", "Stochastic Calculus"],
    description: `Citadel Securities is a premier algorithmic market maker providing institutional liquidity globally. We seek exceptional software and quantitative developer interns to research, backtest, and deploy high-frequency trading models. You will analyze nanosecond-precision market order books, build ultra-low-latency C++ cache-friendly data structures, simulate transaction execution slippage using stochastic processes, and write distributed matrix math pipelines.`,
    keyResponsibilities: [
      "Design zero-allocation, lock-free C++ data structures for tick-by-tick order book matching.",
      "Conduct quantitative hypothesis testing and backtesting over Petabytes of Level 3 order data.",
      "Optimize SIMD vector instructions and CPU cache alignment to shave microsecond latencies.",
      "Work alongside Senior Quants to deploy predictive pricing models to live exchanges."
    ],
    learningPaths: {
      "Data Structures & Algorithms": { course: "Competitive Programming & Advanced Algorithms (LeetCode / Codeforces / CLRS)", estHours: "35 hrs", level: "Foundational" },
      "C++": { course: "Low-Latency High-Frequency Trading in C++ (Fedor Pikus / O'Reilly)", estHours: "30 hrs", level: "High Performance" },
      "Statistics": { course: "Statistical Inference & Time Series Econometrics (MIT OpenCourseWare)", estHours: "24 hrs", level: "Quantitative" },
      "NumPy": { course: "Vectorized Scientific Computing & Numerical Linear Algebra (Stanford)", estHours: "16 hrs", level: "Scientific Computing" }
    }
  },
  {
    id: "int-7",
    title: "Product Engineering & Frontend Systems Intern",
    company: "Figma",
    companyLogoText: "FG",
    department: "Design Systems & Canvas Performance",
    location: "San Francisco, CA",
    workMode: "Hybrid",
    stipend: "$56 – $66 / hr",
    duration: "12 Weeks",
    minCgpa: 3.20,
    targetMajors: ["Computer Science", "Software Engineering", "Human-Computer Interaction", "Design & Tech"],
    graduationYears: [2025, 2026, 2027, 2028],
    domains: ["Full-Stack Development", "UI/UX & Frontend", "Graphics"],
    requiredSkills: ["TypeScript", "React", "HTML/CSS", "JavaScript", "UI/UX", "Git"],
    preferredSkills: ["WebGL", "WebAssembly", "State Management", "Design Systems", "Canvas API"],
    description: `Figma's Canvas and Web Platform teams are pushing the boundary of what browser-based creative software can deliver. We are seeking a Product Engineering intern passionate about responsive interactive ergonomics, micro-interactions, canvas rendering pipelines, and accessible component libraries. You will craft fluid collaborative UI features, profile DOM reflows and memory leaks, and contribute reusable design system primitives consumed by millions of designers and engineers worldwide.`,
    keyResponsibilities: [
      "Build pixel-perfect, accessible React components conforming to strict design system specs.",
      "Profile 60 FPS rendering performance, browser repaints, and memory allocations.",
      "Implement keyboard shortcuts, drag-and-drop gesture handlers, and responsive layout grids.",
      "Collaborate intimately with product designers to prototype and A/B test UX refinements."
    ],
    learningPaths: {
      "React": { course: "Advanced React Component Patterns & Performance Optimization (Kent C. Dodds)", estHours: "20 hrs", level: "Frontend Core" },
      "TypeScript": { course: "Production TypeScript & Type-Safe Architecture (Frontend Masters)", estHours: "14 hrs", level: "Core Stack" },
      "UI/UX": { course: "Refactoring UI & Accessible Micro-Interactions (Steve Schoger / W3C WAI)", estHours: "15 hrs", level: "Design Systems" },
      "WebGL": { course: "Interactive 3D Graphics & Canvas API on the Web (Three.js Journey)", estHours: "25 hrs", level: "Graphics" }
    }
  },
  {
    id: "int-8",
    title: "Forward Deployed Software Engineer (FDSE) Intern",
    company: "Palantir Technologies",
    companyLogoText: "PL",
    department: "Government & Enterprise Foundry Solutions",
    location: "Washington, DC",
    workMode: "Hybrid",
    stipend: "$55 – $65 / hr",
    duration: "12 Weeks",
    minCgpa: 3.40,
    targetMajors: ["Computer Science", "Software Engineering", "Data Science", "Information Systems"],
    graduationYears: [2025, 2026, 2027],
    domains: ["Full-Stack Development", "Data Science & AI", "Cloud & DevOps"],
    requiredSkills: ["Python", "Java", "SQL", "React", "REST APIs", "Git"],
    preferredSkills: ["Spark", "Cloud Architecture", "Distributed Systems", "Graph Databases", "Docker"],
    description: `Palantir's Forward Deployed Software Engineers work on real-world mission-critical problems alongside engineers, defense analysts, and industrial supply chain directors. As an FDSE intern, you will build data pipelines connecting siloed enterprise architectures to the Palantir Foundry platform, develop intuitive analytical workflows, write robust backend transformations, and deploy production software directly into operational customer environments.`,
    keyResponsibilities: [
      "Develop custom data ingestion connectors and transformation pipelines using Python and Java.",
      "Build tailored operational dashboards and analytical views in TypeScript and React.",
      "Interface directly with client technical stakeholders to define software requirements.",
      "Architect secure data lineage graphs adhering to enterprise role-based access control."
    ],
    learningPaths: {
      "Java": { course: "Modern Java (Java 17/21) & Spring Boot Microservices (Baeldung)", estHours: "24 hrs", level: "Backend" },
      "SQL": { course: "Data Engineering with SQL & Analytical Schemas (Databricks)", estHours: "15 hrs", level: "Data Engineering" },
      "Spark": { course: "Apache Spark & Big Data Distributed Processing (Taming Big Data with Spark)", estHours: "20 hrs", level: "Big Data" },
      "Python": { course: "Python for Enterprise Systems & Pipeline Orchestration (Real Python)", estHours: "16 hrs", level: "Core" }
    }
  }
];

export const ALL_DOMAINS = [
  "Data Science & AI",
  "Full-Stack Development",
  "Cloud & DevOps",
  "Computer Vision & Robotics",
  "FinTech / Quant",
  "UI/UX & Frontend",
  "Distributed Systems",
  "Cybersecurity"
];

export const ALL_LOCATIONS = [
  "San Francisco, CA",
  "Seattle, WA",
  "New York, NY",
  "Palo Alto, CA",
  "Austin, TX",
  "Washington, DC",
  "Remote",
  "Boston, MA",
  "Chicago, IL"
];

export const COMMON_SKILLS_TAXONOMY = [
  "Python", "PyTorch", "Transformers", "NLP", "Deep Learning", "TensorFlow", "Scikit-Learn",
  "TypeScript", "JavaScript", "React", "Node.js", "Next.js", "HTML/CSS", "UI/UX", "Tailwind CSS",
  "SQL", "PostgreSQL", "Tableau", "Pandas", "NumPy", "Snowflake", "dbt", "Power BI",
  "C++", "C", "OpenCV", "CUDA", "Linux", "ROS2", "Robotics", "Embedded Systems",
  "Docker", "Kubernetes", "AWS", "Terraform", "Git", "REST APIs", "GraphQL", "CI/CD",
  "Go", "Java", "Distributed Systems", "Data Structures & Algorithms", "Statistics", "Linear Algebra"
];
