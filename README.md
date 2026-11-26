# Rohit K — Developer Portfolio

A modern, engineering-first developer portfolio built with **React 19**, **Vite 8**, and **Tailwind CSS v4**, designed around a dark-first `#0b0b0c` dot-grid aesthetic and driven entirely by a single JSON content file.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GitHub](https://img.shields.io/badge/GitHub-rohit06310-181717?style=flat&logo=github)](https://github.com/rohit06310)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rohitk-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/rohitk)

---

## Key Features

- **Dark & Light Theme System** — Defaults to a `#0b0b0c` dark canvas with a subtle radial dot-grid texture and frosted glass cards, with `localStorage` persistence and system preference fallback.
- **Interactive System Architecture Cards** — Each featured project includes four switchable views:
  - **Engineering Highlights** — Concrete implementation details and measurable outcomes.
  - **Pipeline Workflow** — Step-by-step data and request flow visualization.
  - **Architecture Specs** — System overview, data flow, and scalability breakdown.
  - **Tradeoffs & Decisions** — Technical rationale behind key stack and design choices.
- **Searchable Skills Matrix** — Filter technical skills in real time by keyword or domain category.
- **JSON-Driven Content** — All personal info, metrics, projects, experience, and certifications live in `src/data/portfolioContent.json` with safe fallbacks in `src/data/portfolioData.js`.
- **Responsive & Accessible** — Mobile navigation drawer, keyboard-accessible tabs and focus rings, `prefers-reduced-motion` support, and one-click email copy with visual confirmation.

---

## Featured Systems Showcased

| System | Domain | Stack |
| :--- | :--- | :--- |
| **WebMind** | AI / GenAI & RAG | Python, FastAPI, Playwright, BeautifulSoup, PyPDF, FAISS, Sentence-Transformers, Groq API, JWT, React |
| **LogSentinel** | Cloud & Serverless | AWS Lambda, Amazon S3, API Gateway, DynamoDB, SNS, Python, Groq LLM API |
| **VaultlessSecrets** | Security & Microservices | Python, FastAPI, Swagger / OpenAPI, AWS Lambda, DynamoDB |
| **Scalable E2E Framework** | QA Automation & CI/CD | Playwright, Pytest, Page Object Model (POM), GitHub Actions |

---

## Project Structure

```text
portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css                     # Theme tokens, dot-grid texture & utility classes
    ├── context/
    │   └── ThemeContext.jsx          # Dark/light theme state & persistence
    ├── data/
    │   ├── portfolioContent.json     # Single source of truth for all portfolio content
    │   └── portfolioData.js          # Safe data loader with fallback defaults
    └── components/
        ├── Navbar.jsx                # Sticky header, email copy, theme toggle & mobile drawer
        ├── StatusBanner.jsx          # Live availability / current build status strip
        ├── Hero.jsx                  # Intro, headline, focus tags & CTAs
        ├── StatsStrip.jsx            # Key metrics counter cards
        ├── PipelineTicker.jsx        # End-to-end production architecture pipeline
        ├── Competencies.jsx          # Core engineering pillars grid
        ├── Projects.jsx              # Multi-tab featured systems & project archive
        ├── SkillsMatrix.jsx          # Searchable & filterable skills grid
        ├── ExperienceEducation.jsx   # Experience timeline, education & certifications
        ├── LeetCodeStrip.jsx         # DSA & problem-solving showcase
        └── Footer.jsx                # Contact CTA, copy email & social links
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 20`
- **npm** `>= 10`

### Local Development

```bash
# Install dependencies
npm install

# Start Vite dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Customizing Content

To update any section (profile details, projects, skills, experience, education, or social links), edit [`src/data/portfolioContent.json`](src/data/portfolioContent.json) directly—no component edits required.

---

## Contact

- **Author:** Rohit K
- **Email:** [rohitk06102005@gmail.com](mailto:rohitk06102005@gmail.com)
- **GitHub:** [github.com/rohit06310](https://github.com/rohit06310)
- **LinkedIn:** [linkedin.com/in/rohitk](https://linkedin.com/in/rohitk)
