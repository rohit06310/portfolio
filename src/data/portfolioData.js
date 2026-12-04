import rawData from './portfolioContent.json';

/**
 * PORTFOLIO DATA PROVIDER WITH SAFE DEFAULTS
 * 
 * All components read safely from this exported `portfolioData` object.
 */
export const portfolioData = {
  personal: {
    name: rawData.personal?.name || "Rohit K",
    shortName: rawData.personal?.shortName || "Rohit",
    monogram: rawData.personal?.monogram || "RK",
    role: rawData.personal?.role || "Backend Developer | AI/RAG & QA Automation",
    statusPill: rawData.personal?.statusPill || "Currently building: Event-Driven Serverless Anomaly Detection & RAG Pipelines",
    isOpenToWork: rawData.personal?.isOpenToWork ?? true,
    statusBadge: rawData.personal?.statusBadge || "Open to Roles",
    headline: rawData.personal?.headline || "Building scalable REST APIs, RAG AI pipelines, and event-driven serverless systems with automated test rigor.",
    subheadline: rawData.personal?.subheadline || "Computer Science and Engineering graduate experienced in FastAPI, Python, FAISS vector search, AWS serverless pipelines, and Playwright end-to-end test automation.",
    about: rawData.personal?.about || "",
    location: rawData.personal?.location || "Coimbatore, India",
    openToRelocate: rawData.personal?.openToRelocate ?? true,
    email: rawData.personal?.email || "rohitk06102005@gmail.com",
    phone: rawData.personal?.phone || "+91 63854 79625",
    github: rawData.personal?.github || "https://github.com/rohit06310",
    leetcode: rawData.personal?.leetcode || "https://leetcode.com/u/Rohitvishal/",
    hackerrank: rawData.personal?.hackerrank || "https://www.hackerrank.com/profile/rohitk06102005",
    linkedin: rawData.personal?.linkedin || "https://www.linkedin.com/in/rohit-k-a980a8391",
    avatarUrl: rawData.personal?.avatarUrl || "",
    resumeUrl: rawData.personal?.resumeUrl || "#contact"
  },
  resumes: rawData.resumes || [],
  keyMetrics: rawData.keyMetrics || [],
  architecturePipeline: rawData.architecturePipeline || [],
  competencies: rawData.competencies || [],
  skillsByCategory: rawData.skillsByCategory || [],
  techStackMarquee: rawData.techStackMarquee || [],
  featuredProjects: rawData.featuredProjects || [],
  archivedProjects: rawData.archivedProjects || [],
  experience: rawData.experience || [],
  education: rawData.education || {},
  certifications: rawData.certifications || [],
  problemSolving: rawData.problemSolving || {}
};

export default portfolioData;
