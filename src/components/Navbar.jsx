import React, { useState, useEffect } from 'react';
import { Check, Copy, Moon, Sun, Menu, X, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const navLinks = [
    { name: 'Pillars', href: '#pillars' },
    { name: 'Featured Systems', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Problem Solving', href: '#problem-solving' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-panel/90 backdrop-blur-md border-rule shadow-sm'
          : 'bg-panel/60 backdrop-blur-sm border-rule/70'
      }`}
    >
      <div className="wrap flex items-center justify-between py-3.5 gap-4">
        {/* Brand / Logo */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Go to home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pine text-white font-mono text-sm font-bold shadow-sm transition-transform group-hover:scale-105">
            {personal.monogram}
          </div>
          <div className="flex flex-col">
            <span className="text-[0.95rem] font-bold text-ink leading-tight">
              {personal.shortName}
            </span>
            <span className="text-[0.75rem] text-slate font-medium leading-tight">
              Backend & AI-Fullstack
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Quick Copy Email Pill */}
          <button
            type="button"
            onClick={copyEmail}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md bg-wash hover:bg-rule/70 text-slate hover:text-ink border border-rule transition-colors"
            title="Click to copy email address"
            aria-label={copied ? 'Email copied' : `Copy email ${personal.email}`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-pine" aria-hidden="true" />
                <span className="text-pine font-medium">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate" aria-hidden="true" />
                <span className="max-w-[150px] truncate">{personal.email}</span>
              </>
            )}
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-wash text-slate hover:text-ink hover:border-slate/40 transition-colors"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-rule bg-wash text-slate hover:text-ink transition-colors"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-rule bg-panel px-6 py-4 shadow-lg animate-fadeIn">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-medium text-slate hover:text-ink hover:bg-wash rounded-md transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-rule flex flex-col gap-2.5">
            <button
              type="button"
              onClick={copyEmail}
              className="flex items-center justify-center gap-2 w-full py-2 text-xs font-mono rounded-md bg-wash text-slate hover:text-ink border border-rule"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-pine" />
                  <span className="text-pine font-medium">Email Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{personal.email}</span>
                </>
              )}
            </button>
            <div className="flex items-center justify-around text-xs text-slate pt-1">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink flex items-center gap-1">
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href={personal.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-ink flex items-center gap-1">
                LeetCode <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink flex items-center gap-1">
                LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
