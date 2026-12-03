import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import StatusBanner from './components/StatusBanner';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import PipelineTicker from './components/PipelineTicker';
import Competencies from './components/Competencies';
import Projects from './components/Projects';
import SkillsMatrix from './components/SkillsMatrix';
import ExperienceEducation from './components/ExperienceEducation';
import Resumes from './components/Resumes';
import LeetCodeStrip from './components/LeetCodeStrip';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-paper text-ink dot-grid transition-colors duration-200">
        <a className="skip-link" href="#projects">
          Skip to featured systems
        </a>
        <Navbar />
        <StatusBanner />
        <main id="main-content">
          <Hero />
          <StatsStrip />
          <PipelineTicker />
          <Competencies />
          <Projects />
          <SkillsMatrix />
          <ExperienceEducation />
          <Resumes />
          <LeetCodeStrip />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
