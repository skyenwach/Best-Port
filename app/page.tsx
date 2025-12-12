/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState, useRef } from "react";
import DarkModeToggle from "./components/DarkModeToggle";
import AnimatedCounters from "./components/AnimatedCounters";
import RotatingTestimonial from "./components/RotatingTestimonial";
import ContactForm from "./components/ContactForm";
import PortfolioCarousel from "./components/PortfolioCarousel";

const TargetIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-accent"
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const RocketIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-accent"
  >
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

const BoltIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-accent"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const ChartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-accent"
  >
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-primary dark:text-white">
              Olukoju BestChoice
            </div>
            <DarkModeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero.webp"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay"></div>
        </div>

        <div className="absolute inset-0 flex items-end justify-center px-4 sm:px-6 lg:px-8 pb-12">
          <div className="text-center max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white whitespace-nowrap">
              Engage. Convert. Repeat.
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Olukoju BestChoice | Social Media Strategist | Mass-Comm BSc
            </p>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text block */}
          <div>
            <h2 className="text-4xl font-bold mb-6 text-primary dark:text-white">
              I grow your brand while you sleep.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              I build social machines that run while you sleep: data-driven
              strategies, thumb-stopping creatives, and community conversations
              that convert. From beauty counters to real-estate listings, food
              platters to podcast mics, I’ve helped founders reclaim their time
              and amplify their voice without sounding like everyone else. Your
              page grows, your inbox dings, and you stay focused on the bigger
              picture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://drive.google.com/file/d/1ZU6VhNzuEutGrdsEnox_J-uP146i8pM_/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors inline-block"
              >
                Download CV ↓
              </a>
              <a
                href="#contact"
                className="border-2 border-accent text-accent px-6 py-3 rounded-lg font-semibold hover:bg-accent hover:text-primary transition-colors inline-block"
              >
                Let’s talk growth →
              </a>
            </div>
          </div>

          {/* Profile card */}
          <div className="relative">
            <div className="glass-card p-6 max-w-md mx-auto">
              <img
                src="/images/profile.webp"
                alt="Olukoju BestChoice"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Competencies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary dark:text-white">
          Core Competencies
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Paid Social & Campaign Management",
              image:
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/1-1765468344314.jpg?width=8000&height=8000&resize=contain",
            },
            {
              title: "Content Strategy & Editorial Planning",
              image:
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/2-1765468344229.jpg?width=8000&height=8000&resize=contain",
            },
            {
              title: "Brand Messaging & Audience Engagement",
              image:
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/3-1765468344235.jpg?width=8000&height=8000&resize=contain",
            },
            {
              title: "Creative Copywriting + Visual Storytelling",
              image: "/images/competencies/copywriting.webp",
            },
            {
              title: "Analytics & Performance Optimisation",
              image: "/images/competencies/analytics.webp",
            },
          ].map((competency, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg h-64"
            >
              <img
                src={competency.image}
                alt={competency.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 competency-overlay"></div>
              <div className="absolute inset-0 flex items-end justify-start p-6 text-left">
                <h3 className="text-xl font-bold text-white">
                  {competency.title}
                </h3>
              </div>
              <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 group-hover:gold-glow transition-all duration-300 rounded-lg"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Results */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary dark:text-white">
          Selected Results
        </h2>
        <AnimatedCounters />
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <RotatingTestimonial />
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary dark:text-white">
          My Services
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Done-For-You Management",
              icon: <TargetIcon />,
              bullets: [
                "Content creation & scheduling",
                "Community management",
                "Performance tracking",
                "Monthly reporting",
              ],
            },
            {
              title: "Launch Campaigns",
              icon: <RocketIcon />,
              bullets: [
                "Campaign strategy",
                "Creative development",
                "Ad optimization",
                "Launch support",
              ],
            },
            {
              title: "Content Sprints",
              icon: <BoltIcon />,
              bullets: [
                "30-day content calendar",
                "Visual asset creation",
                "Copywriting",
                "Hashtag research",
              ],
            },
            {
              title: "Ad Audit & Optimisation",
              icon: <ChartIcon />,
              bullets: [
                "Performance analysis",
                "Audience insights",
                "Creative recommendations",
                "ROI optimization",
              ],
            },
          ].map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-primary dark:text-white">
                {service.title}
              </h3>
              <ul className="space-y-2">
                {service.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span className="text-gray-600 dark:text-gray-300">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* My Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary dark:text-white">
          My Process
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Discover",
              week: "Week 1",
              description: "audit, benchmarks, voice workshop",
              details: [
                "Comprehensive social media audit",
                "Competitor analysis & benchmarks",
                "Brand voice & messaging workshop",
                "Goal setting & KPI definition",
              ],
              icon: "🔍",
            },
            {
              title: "Deploy",
              week: "Week 2",
              description: "calendar, creatives, automations live",
              details: [
                "Content calendar development",
                "Visual asset creation",
                "Automation setup & testing",
                "Campaign launch preparation",
              ],
              icon: "⚡",
            },
            {
              title: "Dominate",
              week: "Ongoing",
              description: "weekly data loops, A/B tests, scaling",
              details: [
                "Weekly performance analysis",
                "A/B testing & optimization",
                "Scaling successful campaigns",
                "Continuous strategy refinement",
              ],
              icon: "🏆",
            },
          ].map((step, idx) => (
            <div
              key={idx}
              className="p-6 bg-white/80 dark:bg-gray-800 rounded-lg shadow-sm"
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold mb-1 text-primary dark:text-white">
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-300 mb-3">
                {step.week} — {step.description}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-300">
                {step.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Ready to Start CTA */}
        <div className="text-center mt-16">
          <h2 className="text-4xl font-bold mb-4 text-primary dark:text-white">
            Ready to start?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            This proven 3-step process has helped 15+ brands achieve sustainable
            social media growth. Let&apos;s see what it can do for you.
          </p>
        </div>
      </section>

      {/* Portfolio Carousel */}
      <PortfolioCarousel />

      {/* Call to Action */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-primary dark:text-white">
            Your audience is waiting. Shall we begin?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Book a free 20-minute strategy call.
          </p>
        </div>
        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg mb-4">
            Clarity-driven socials for your personal brands
          </p>
          <p className="mb-4">
            <a
              href="tel:+2348117756100"
              className="text-accent hover:text-accent/80 transition-colors"
            >
              +234 811 775 6100
            </a>
            {" | "}
            <a
              href="mailto:sunshinesocialss@gmail.com"
              className="text-accent hover:text-accent/80 transition-colors"
            >
              sunshinesocialss@gmail.com
            </a>
            {" | "}
            <a
              href="https://www.instagram.com/thesunshinesocials_"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors"
            >
              @thesunshinesocials_
            </a>
          </p>
          <a
            href="https://drive.google.com/file/d/1ZU6VhNzuEutGrdsEnox_J-uP146i8pM_/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent/80 transition-colors inline-block mb-4"
          >
            Download CV
          </a>
          <p className="text-sm text-gray-400">
            © 2025 Olukoju BestChoice. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
