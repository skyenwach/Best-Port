"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    text: "I've seen a huge difference in my online presence since she took over, and I've gotten tons of compliments from friends, family, and even clients. You can literally set it and forget it with Bestchoice. She is the ultimate social media sidekick, and I couldn't recommend her more highly!",
    author: "Adedoyin Omotara",
    role: "Founder & Coach",
  },
  {
    text: "I didn't have to think about social media at all. It just got done, and it got done right. If you're on the fence about hiring Bestchoice, don't be. She’s not just about throwing some posts up and calling it a day.",
    author: "Lammy Abels",
    role: "Real Estate Agent",
  },
  {
    text: "My artistry finally had the presence it deserved. BestChoice made my socials look alive—even on days I wasn't. Bookings went up, engagement went crazy, and people kept asking what changed.",
    author: "Fola Akintoye",
    role: "Musician & MC",
  },
];

export default function RotatingTestimonial() {
  const testimonials = [
    {
      text: "I've seen a huge difference in my online presence since she took over, and I've gotten tons of compliments from friends, family, and even clients. You can literally set it and forget it with Bestchoice. She is the ultimate social media sidekick, and I couldn't recommend her more highly!",
      author: "Adedoyin Omotara",
      role: "Founder & Coach",
    },
    {
      text: "I didn't have to think about social media at all. It just got done, and it got done right. If you're on the fence about hiring Bestchoice, don't be. She’s not just about throwing some posts up and calling it a day.",
      author: "Lammy Abels",
      role: "Real Estate Agent",
    },
    {
      text: "My artistry finally had the presence it deserved. BestChoice made my socials look alive—even on days I wasn't. Bookings went up, engagement went crazy, and people kept asking what changed.",
      author: "Fola Akintoye",
      role: "Musician & MC",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setIsVisible(true);
      }, 300);
    }, 7000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const current = testimonials[currentIndex];

  return (
    <div className="glass-card dark:bg-white/10 bg-gray-100/80 dark:border-white/20 border-gray-300/50 light-glass light-glass p-8 rounded-lg text-center min-h-[220px]">
      <div
        className={`transition-all duration-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <p className="text-lg italic mb-6 text-gray-700 dark:text-gray-300">
          &quot;{current.text}&quot;
        </p>
        <div className="text-accent font-semibold">{current.author}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {current.role}
        </div>
      </div>
    </div>
  );
}
