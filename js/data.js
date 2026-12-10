/*
  ============================================================
  YOUR PORTFOLIO CONTENT LIVES HERE.
  Edit this file to add projects, updates, skills or jobs.
  You never need to touch index.html, style.css or main.js.
  See README.md for copy-paste templates.
  ============================================================
*/
window.PORTFOLIO = {
  profile: {
    name: "Manisankar Reddy Ravi",
    shortName: "Manisankar",
    role: "Data Scientist · ML Engineer",
    // Typed one after another in the hero.
    roles: ["Data Scientist", "ML Engineer", "GenAI Builder", "Document Intelligence", "Fraud Analytics"],
    location: "Hyderabad, India",
    // Shown as a green chip in the hero. Set to "" to hide it.
    availability: "Open to Data Science & ML roles",
    headline: "I turn messy insurance documents into decisions a model can explain.",
    intro:
      "Data Science & ML Associate at ValueMomentum. I build document intelligence pipelines with Claude LLM and regex on Databricks, engineer fraud-scoring features for P&C insurance, and ship Streamlit demos that clients can click through.",
    email: "manisankarreddyravi@gmail.com",
    linkedin: "https://www.linkedin.com/in/manisankar-reddy-ravi-33136b276",
    github: "https://github.com/Manisank",
    resume: "assets/Manisankar_Reddy_Ravi_Resume.pdf",
    photo: "assets/mani_pic.jpg",
    about: [
      "I graduated in April 2025 with a B.Tech (Honors) in Data Science from Bapatla Engineering College with a 9.4 CGPA, and went straight into building production ML for insurance.",
      "Most of my work starts with data nobody wants to touch: scanned claim files, free-text adjuster notes, policy PDFs. I like the part where that becomes clean Delta tables, honest features and a score someone can defend in a meeting.",
      "Before ValueMomentum I built a voice assistant for farmers at Niruthi Climate and a sarcasm classifier at Infosys Springboard. Outside work I grind NeetCode problems and ship side projects."
    ]
  },

  // Small facts shown under the hero. Keep 4-5, all real.
  highlights: [
    { value: "9.4", unit: "/10", label: "B.Tech CGPA, Data Science (Honors)" },
    { value: "92", unit: "%", label: "Loan status prediction accuracy" },
    { value: "19k", unit: "+", label: "Comments in the sarcasm NLP model" },
    { value: "20", unit: "%", label: "Lower latency on the voice assistant" }
  ],

  /*
    PROJECTS — newest / most important first.
    featured: true  → shown large at the top.
    tags            → used by the filter buttons.
    links           → any of: code, demo, article. Leave out what you don't have.
    confidential    → shows a "Client work · code private" note instead of a code link.
  */
  projects: [
    {
      title: "Document Intelligence & Fraud Analytics Platform",
      org: "ValueMomentum · P&C insurance client",
      period: "May 2025 – Present",
      featured: true,
      confidential: true,
      tags: ["GenAI", "Data Engineering", "ML"],
      stack: ["Python", "PySpark", "Databricks", "Delta Lake", "Claude LLM", "Regex", "XGBoost", "SHAP", "AWS S3"],
      problem:
        "Claim files, adjuster notes and policy documents arrive as unstructured text, so fraud signals stay buried and analysts read every file by hand.",
      approach: [
        "Hybrid extraction: regex parses document headers, Claude LLM pulls semantic fields from free text.",
        "PySpark pipelines on Databricks land curated outputs in Delta tables for analytics and reporting.",
        "Rule-based fraud scoring on engineered claim features, with data integrity checks from Databricks to AWS S3."
      ],
      impact: "Turns raw claim documents into structured, queryable features that drive fraud scoring and risk reporting.",
      links: {}
    },
    {
      title: "Smart Churn Prediction",
      org: "Side project",
      period: "2026",
      featured: false,
      tags: ["ML", "GenAI", "Apps"],
      stack: ["XGBoost", "SHAP", "Gemini", "Streamlit", "Plotly"],
      problem: "Retention teams know who left, but not who is about to leave or what to do about it.",
      approach: [
        "XGBoost model scores each e-commerce customer's churn risk.",
        "SHAP plots explain which factors drive every individual prediction.",
        "An LLM writes a retention strategy per customer; an analytics page shows historical churn patterns."
      ],
      impact: "Goes from a prediction to an explanation to a next action in one app.",
      links: { code: "https://github.com/Manisank/smart-churn-prediction" }
    },
    {
      title: "Live Voice-Based Farmer Assistant",
      org: "Niruthi Climate & Ecosystem Services",
      period: "Feb 2025 – Apr 2025",
      featured: false,
      tags: ["GenAI", "Apps"],
      stack: ["Google Speech-to-Text", "Google TTS", "Hugging Face Falcon-7B", "Streamlit"],
      problem: "Farmers need quick spoken answers about crops and agriculture, often without typing.",
      approach: [
        "Speech-to-text turns a spoken question into text in real time.",
        "Common questions hit a curated answer set; everything else falls back to an LLM.",
        "Text-to-speech reads the answer back. An earlier PDF-embedding approach was dropped after it proved unstable."
      ],
      impact: "Cut response latency by 20%.",
      links: { code: "https://github.com/Manisank/Live-Voice-Based-Farmer-Assistant" }
    },
    {
      title: "Sarcasm Detection with Deep Learning",
      org: "Infosys Springboard",
      period: "May 2024 – Jul 2024",
      featured: false,
      tags: ["NLP", "ML"],
      stack: ["Python", "Deep Learning", "NLP"],
      problem: "Sentiment models misread sarcastic YouTube comments as positive.",
      approach: [
        "Neural network trained on 19,000+ labelled YouTube comments.",
        "Dropout and L2 regularisation improved generalisation by 12%.",
        "Led a 2-member Agile team and cut delivery time by 15%."
      ],
      impact: "81% accuracy on held-out comments.",
      links: {}
    },
    {
      title: "Loan Status Prediction",
      org: "Personal project",
      period: "May 2023 – Jun 2023",
      featured: false,
      tags: ["ML"],
      stack: ["Python", "Random Forest", "XGBoost"],
      problem: "Lenders need a fast first read on whether an application will be approved.",
      approach: [
        "Cleaned and engineered features from 10,000+ applicant records.",
        "Compared Random Forest and XGBoost ensembles."
      ],
      impact: "92% prediction accuracy.",
      links: { code: "https://github.com/Manisank/Loan_Status_Prediction" }
    }
  ],

  experience: [
    {
      role: "Data Science & Machine Learning Associate",
      company: "ValueMomentum, Inc",
      place: "Hyderabad",
      period: "May 2025 – Present",
      points: [
        "Built Databricks pipelines that turn unstructured claim documents, adjuster notes and policy files into structured Delta tables.",
        "Developed a hybrid document intelligence workflow: Claude LLM for semantic extraction, regex for header parsing.",
        "Built a rule-based fraud scoring framework on engineered claim features for risk analytics and reporting.",
        "Built Streamlit GenAI demos on synthetic data for churn prediction, coverage gap recommendations and risk management client presentations."
      ]
    },
    {
      role: "AI/ML Intern",
      company: "Niruthi Climate & Ecosystem Services",
      place: "Hyderabad",
      period: "Feb 2025 – Apr 2025",
      points: [
        "Built a voice-based farmer assistant with Google Cloud speech APIs and a Hugging Face LLM; reduced response latency by 20%."
      ]
    },
    {
      role: "Artificial Intelligence Intern",
      company: "Infosys Springboard",
      place: "Remote",
      period: "May 2024 – Jul 2024",
      points: [
        "Built a sarcasm detection network on 19,000+ samples, improving accuracy by 20% and NLP classification performance by 25%.",
        "Led a 2-member Agile team, reducing delivery time by 15%."
      ]
    }
  ],

  skills: [
    { group: "Languages", items: ["Python", "SQL", "PySpark", "R", "C", "Java (basic)", "JavaScript (basic)", "HTML/CSS"] },
    { group: "ML & GenAI", items: ["Scikit-learn", "XGBoost", "SHAP / XAI", "Deep Learning", "Hugging Face", "Claude LLM", "AWS Bedrock", "NLTK", "SpaCy"] },
    { group: "Data & Platforms", items: ["Databricks", "Delta Lake", "AWS S3", "Google Cloud", "ETL", "Pandas", "NumPy"] },
    { group: "Applied work", items: ["Document Intelligence", "Fraud Scoring", "Feature Engineering", "Regex Parsing", "Statistical Analysis", "Unstructured Data"] },
    { group: "Ship & show", items: ["Streamlit", "Docker", "Git", "Jenkins / CI-CD", "Tableau", "Power BI"] }
  ],

  // Things you're learning right now, shown under the skills. Leave empty to hide.
  learning: [],

  /*
    UPDATES — your running log. Add new items at the TOP.
    Use it for: a new project, a blog post, a cert, a new tech you learned.
    link is optional.
  */
  updates: [
    { date: "2026-03", title: "Shipped Smart Churn Prediction, an explainable churn app with SHAP and LLM retention plans", link: "https://github.com/Manisank/smart-churn-prediction" },
    { date: "2025-05", title: "Joined ValueMomentum as a Data Science & ML Associate" },
    { date: "2025-04", title: "Graduated B.Tech in Data Science (Honors), 9.4 CGPA" },
    { date: "2025-02", title: "Started AI/ML internship at Niruthi Climate & Ecosystem Services" },
    { date: "2024-05", title: "AI internship at Infosys Springboard: sarcasm detection" }
  ],

  education: {
    degree: "B.Tech in Data Science (Honors)",
    school: "Bapatla Engineering College, Andhra Pradesh",
    period: "Graduated April 2025",
    detail: "CGPA 9.4/10 · Honors in Artificial Intelligence, Big Data, Data Visualization, Algorithms, Computer Architecture"
  },
  certifications: [
    "Google Advanced Data Analytics (Coursera)",
    "Google IT Automation with Python (Coursera)"
  ]
};
