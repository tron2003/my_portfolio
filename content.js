// All site content lives here. Edit this file to update the portfolio.
window.SITE = {
  name: "Kanish Mahato",
  first: "Kanish",
  last: "Mahato",
  kana: "カニシュ・マハト",
  role: "I build AI agents that do useful work, and I measure whether they really do.",
  bio: "I'm Kanish, an AI engineer from Chandigarh. I build LLM agents that cite their sources, ask before they act, and get measured, not just demoed.",
  location: "Chandigarh, India",
  email: "kanishm245@gmail.com",
  github: "https://github.com/tron2003",
  linkedin: "https://www.linkedin.com/in/kanish-mahato-26a445223",

  // Strongest first. Each link points to the project's own repo.
  projects: [
    { name: "RepoAtlas", year: "2026", desc: "I wanted to ask questions about a codebase and actually trust the answers. RepoAtlas turns a Python repo into a map of its code, and an agent answers questions with the exact file and line it got them from, each one checked against the real code. I tested it on 64 questions I labelled by hand across Flask, Requests and Click.", tags: ["LangGraph", "tree-sitter", "FastAPI", "Next.js", "Ollama", "vLLM"], link: "https://github.com/tron2003/RepoAtlas" },
    { name: "Database Optimizer", year: "2026", desc: "A tool that watches a PostgreSQL database, finds the slow queries and missing indexes, and suggests fixes. An LLM helps explain what's wrong, but it never writes SQL itself, and nothing touches the database until you approve it. On the test database, one suggested index made a slow query more than 150 times faster.", tags: ["FastAPI", "Next.js", "PostgreSQL", "pglast", "Ollama"], link: "https://github.com/tron2003/Database-Optimzer" },
    { name: "Reittiä agentic chatbot", year: "2026", desc: "My take on a personal assistant. For each message it decides whether to just chat, look through your documents, or go off and research the web, and it remembers things about you between conversations. It does real calculations on the spreadsheets you upload instead of guessing, and it always asks before acting on your behalf.", tags: ["LangGraph", "FastAPI", "React", "pgvector", "DuckDB", "MCP"], link: "https://github.com/tron2003/Agentic_Chatbot_2" },
    { name: "fairflow traffic control", year: "2026", desc: "A research project on traffic lights. I reproduced a published method that stops quiet side streets from being starved of green time, then asked whether it still works when the data comes from a camera instead of perfect sensors. It turns out camera errors that get worse as queues grow do far more damage than random gaps in the data.", tags: ["Python", "SUMO", "OpenCV", "YOLO", "Docker"], link: "https://github.com/tron2003/traffic-control-project" },
    { name: "Margin of Safety", year: "2026", desc: "A stock research app for Indian companies. It runs Benjamin Graham's classic value-investing checks on a company's financials and gives a price range for the weeks ahead. It's honest about uncertainty: a forecast only counts if it beat a simple \"price stays the same\" guess on years the model never saw.", tags: ["Python", "LightGBM", "Chronos-2", "FastAPI", "React"], link: "https://github.com/tron2003/stock-predictor" },
  ],

  // Newest first.
  jobs: [
    {
      title: "AI Engineer",
      org: "Binary Work, Chandigarh",
      date: "Jan – Aug 2026",
      points: [
        "Built a user-facing AI app that writes personalised replies and reads them aloud with text-to-speech.",
        "Fed application-form and geo-location data into the generation step, so each response fit the user's context.",
        "Wrote Go middleware for a banking app, handling secure API routing and real-time transaction workflows.",
      ],
    },
    {
      title: "AI Engineer Intern",
      org: "DTLS, Mohali",
      date: "Jul – Dec 2025",
      points: [
        "Trained a cGAN with a U-Net generator to turn MRI scans into synthetic CT images, using 18,000 paired samples.",
        "Built a neural recommendation system from user and product embeddings to personalise suggestions.",
        "Cleaned and filtered 4.8M+ Amazon ratings, covering 540K+ users and 54K+ products, for training and evaluation.",
      ],
    },
  ],

  skills: [
    { group: "Languages", items: "Python, TypeScript, JavaScript, C++, C, SQL, Go, Bash" },
    { group: "LLMs and agents", items: "LangGraph, LangChain, RAG (Self-RAG, CRAG, advanced RAG), MCP, Ollama, vLLM, OpenRouter, Hugging Face, LangSmith" },
    { group: "Machine learning", items: "PyTorch, TensorFlow, Keras, scikit-learn, LightGBM, CNNs, GANs, U-Net, Transformers, NLP, OpenCV, recommender systems, NumPy, Pandas" },
    { group: "Web and data", items: "React, Next.js, FastAPI, Express, REST APIs, PostgreSQL, pgvector, DuckDB, MongoDB, HTML, CSS" },
    { group: "MLOps and tools", items: "Git, Docker, MLflow, DVC, DagsHub, Airflow, Astronomer, Grafana, Bun, Vim, AWS (EC2, S3, IAM)" },
    { group: "Spoken", items: "English, Hindi, Punjabi" },
  ],

  education: { degree: "B.Tech in Computer Science and Engineering", school: "Punjab Engineering College (PEC)", place: "Chandigarh", date: "2021 – 2025", cgpa: "7.18/10" },

  certifications: [
    { name: "Complete MLOps Bootcamp", by: "Udemy", date: "Jan 2026" },
    { name: "Data Analytics", by: "Udemy", date: "Jul 2023" },
    { name: "Web Development Bootcamp", by: "Udemy", date: "Jul 2023" },
    { name: "Data Structures and Algorithms", by: "GeeksforGeeks", date: "Jun 2023" },
  ],

  achievements: [
    "Solved 1,000+ data structures and algorithms problems across LeetCode, GeeksforGeeks and CodeStudio",
    "Kept a 200-day continuous LeetCode streak",
    "Contributed to open source in Hacktoberfest 2022 and 2023",
  ],

  // Contact form. Fill these in from your EmailJS dashboard (https://dashboard.emailjs.com)
  // to make the form send. Left empty, the form asks visitors to email you directly.
  emailjs: { serviceId: "service_6216w6r", templateId: "template_dj2st43", publicKey: "vzs_xhNEMcrF_tztj" },
};
