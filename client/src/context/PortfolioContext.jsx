
import { createContext, useContext } from "react";

const PortfolioContext = createContext(null);

const portfolio = {
  hero: {
    name: "Bhavik Marvaniya",
    headline: "AI/ML Developer  |  Data Scientist  |  Python Developer",
    subtitle:
      "I turn complex information into clear decisions, intelligent systems, and thoughtful digital experiences.",
    profileImage: "",
    resumeUrl: "/Bhavik_Marvaniya_DataAnalyst.pdf",
    availability: "Available for Opportunities",
  },
  about: {
    title: "Turning Ideas Into Intelligent Solutions.",
    description:
      "I'm Bhavik Marvaniya, an aspiring AI/ML Developer and Python Developer with a strong interest in building intelligent applications and solving real-world problems through technology.\n\nI'm currently pursuing my Master's in Artificial Intelligence and Machine Learning at L.J. University. My journey revolves around understanding how data, algorithms, and modern AI technologies can work together to create practical solutions.\n\nMy experience includes working with Python, Machine Learning, Deep Learning fundamentals, RAG systems, LLM integrations, and MERN stack development. I've built projects such as an AI Interview and Aptitude Platform, a RAG-based Document Q&A System, and a MERN Travel Planner, where I've explored everything from backend architecture and API integration to AI-powered features and user experience.\n\nI believe good development is not just about writing code. It's about understanding the problem, choosing the right approach, learning through experimentation, and building something that genuinely works.\n\nI'm continuously improving my technical skills, exploring emerging AI technologies, and looking for opportunities to contribute to meaningful projects while growing as an AI/ML professional.",
    beyondTitle: "Beyond the Code",
    beyondDescription: "I enjoy exploring new technologies, solving challenging problems, understanding how intelligent systems work, and turning ideas into working products.",
    beyondGoal: "My goal is simple: Keep learning, build with purpose, and create technology that makes a difference.",
    profileImage: "",
  },
  socialLinks: {
    github: "https://github.com/bhavikmarvaniya06",
    linkedin: "https://www.linkedin.com/in/bhavik-marvaniya/",
    email: "marvaniyabhavik@gmail.com",
    phone: "+91 81286 50667",
  },
  skills: [
    { _id: "python", name: "Python", category: "Programming", description: "Used for data analysis, machine learning workflows, automation and application development." },
    { _id: "sql", name: "SQL", category: "Programming", description: "Used to query, filter and analyze structured datasets stored in relational databases." },
    { _id: "javascript", name: "JavaScript", category: "Programming", description: "Used to build interactive web interfaces and application logic." },
    { _id: "numpy", name: "NumPy", category: "Python Ecosystem", description: "Used for numerical arrays and efficient vector operations in RAG retrieval." },
    { _id: "pandas", name: "Pandas", category: "Python Ecosystem", description: "Used for data preparation, filtering and exploratory analysis." },
    { _id: "sklearn", name: "Scikit-learn", category: "Python Ecosystem", description: "Used for machine-learning workflows and the travel recommendation service." },
    { _id: "matplotlib", name: "Matplotlib", category: "Python Ecosystem", description: "Used for clear charts and analytical visualizations." },
    { _id: "seaborn", name: "Seaborn", category: "Python Ecosystem", description: "Used for statistical and comparative data visualization." },
    { _id: "machine-learning", name: "Machine Learning", category: "AI / ML", description: "Builds practical models and analytical workflows that learn patterns from structured data." },
    { _id: "deep-learning", name: "Deep Learning", category: "AI / ML", description: "Knowledge of neural-network concepts and deep learning fundamentals." },
    { _id: "generative-ai", name: "Generative AI", category: "AI / ML", description: "Uses generative AI APIs and prompts to build intelligent application features." },
    { _id: "llms", name: "LLMs", category: "AI / ML", description: "Experience integrating language-model APIs into application workflows." },
    { _id: "rag", name: "RAG", category: "AI / ML", description: "Implemented document retrieval and question answering with embeddings and vector search." },
    { _id: "nlp", name: "NLP", category: "AI / ML", description: "Applied text processing and semantic retrieval for document intelligence workflows." },
    { _id: "prompt-engineering", name: "Prompt Engineering", category: "AI / ML", description: "Creates structured prompts for context-aware AI responses and provider integrations." },
    { _id: "mongodb", name: "MongoDB", category: "Database", description: "Stores and manages application data using flexible document-based structures." },
    { _id: "mysql", name: "MySQL", category: "Database", description: "Supports structured data storage, querying and relational application workflows." },
    { _id: "faiss", name: "FAISS", category: "Database", description: "Used to build and search a vector index for document retrieval." },
    { _id: "html", name: "HTML", category: "Frontend", description: "Provides semantic structure for accessible web applications." },
    { _id: "css", name: "CSS", category: "Frontend", description: "Defines responsive layouts, visual presentation and interface behavior." },
    { _id: "react", name: "React.js", category: "Frontend", description: "Builds component-based, interactive frontend experiences." },
    { _id: "ui-ux", name: "UI/UX Design", category: "Frontend", description: "Creates focused, accessible interfaces with clear visual hierarchy and interactions." },
    { _id: "responsive-design", name: "Responsive Design", category: "Frontend", description: "Develops layouts that remain usable across desktop, tablet and mobile devices." },
    { _id: "component-design", name: "Component Design", category: "Frontend", description: "Builds reusable interface components with consistent states and behavior." },
    { _id: "node", name: "Node.js", category: "Backend", description: "Runs server-side JavaScript applications and API services." },
    { _id: "express", name: "Express.js", category: "Backend", description: "Developed structured backend routes and REST APIs in the MERN travel application." },
    { _id: "flask", name: "Flask", category: "Backend", description: "Used to build the RAG Document Q&A web application and API workflow." },
    { _id: "rest-api", name: "REST APIs", category: "Backend", description: "Connects frontend applications with backend services through HTTP-based interfaces." },
    { _id: "github", name: "GitHub", category: "Cloud & Deployment", description: "Hosts repositories and supports source control and project documentation." },
    { _id: "vercel", name: "Vercel", category: "Cloud & Deployment", description: "Used to deploy the Travel Planner frontend." },
    { _id: "render", name: "Render", category: "Cloud & Deployment", description: "Used to deploy the RAG Document Q&A application." },
    { _id: "jupyter", name: "Jupyter Notebook", category: "Tools", description: "Supports interactive experimentation, data analysis and model development." },
    { _id: "colab", name: "Google Colab", category: "Tools", description: "Provides cloud-based Python notebooks for analysis and machine learning experiments." },
    { _id: "vscode", name: "VS Code", category: "Tools", description: "Used for source code development, debugging and project management." },
    { _id: "git", name: "Git", category: "Tools", description: "Tracks source changes and supports structured version control." },
  ],
  projects: [
    {
      _id: "mern-travel-planner",
      title: "MERN Travel Planner",
      description:
        "A full-stack travel planning platform with authentication, itinerary planning, route optimization, weather monitoring, Razorpay payments, maps and role-based admin management.",
      technologies: ["React.js", "React Router", "Leaflet", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Google OAuth", "Razorpay", "OSRM Routing", "Socket.IO", "REST APIs"],
      imageUrl: "",
      githubUrl: "https://github.com/bhavikmarvaniya06/trawel_planner_frontend",
      liveUrl: "https://trawel-planner-frontend.vercel.app",
    },
    {
      _id: "ai-interview-platform",
      title: "AI Interview and Aptitude Platform",
      description:
        "An intelligent preparation platform designed to make technical practice, aptitude training, and performance review feel focused and measurable.",
      technologies: ["Artificial Intelligence", "Machine Learning", "Web Technologies"],
      imageUrl: "",
      githubUrl: "https://github.com/bhavikmarvaniya06/AI-Interview-Aptitude-Platform",
      liveUrl: "",
    },
    {
      _id: "smart-finance-ai",
      title: "Smart Finance AI",
      description:
        "A verified customer-behavior data analysis project using Python notebooks for data loading, cleaning, analysis and MySQL database integration.",
      technologies: ["Python", "Pandas", "MySQL", "SQLAlchemy", "Jupyter Notebook", "Exploratory Data Analysis"],
      imageUrl: "",
      githubUrl: "",
      liveUrl: "",
    },
    {
      _id: "rag-document-qa",
      title: "RAG Document Question Answering",
      description:
        "A PDF document intelligence application using text chunking, Sentence Transformers, FAISS retrieval and Gemini/Groq generation for grounded answers.",
      technologies: ["Python", "Flask", "pdfplumber", "Sentence Transformers", "all-MiniLM-L6-v2", "FAISS", "LangGraph", "Gemini", "Groq", "Docker", "Render"],
      imageUrl: "",
      githubUrl: "https://github.com/bhavikmarvaniya06/document-qa-rag",
      liveUrl: "https://document-rag-qa.onrender.com",
    },
  ],
  experience: [
    
  ],
  education: [
    {
      _id: "mca-aiml",
      degree: "IMCA",
      institution: "LJ University",
      startDate: "2023",
      endDate: "2028",
      description: "Currently pursuing Integrated Master of Computer Applications (IMCA) with a focus on Artificial Intelligence, Machine Learning and practical software development.",
    },
  ],
  certifications: [],
};

export function PortfolioProvider({ children }) {
  return (
    <PortfolioContext.Provider
      value={{ portfolio, loading: false, refreshPortfolio: () => {} }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
