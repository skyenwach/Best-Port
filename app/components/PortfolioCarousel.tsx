"use client";

import { useRef } from "react";
import Image from "next/image";

const cases = [
  {
    handle: "TruetalkwithTED",
    url: "https://www.instagram.com/truetalkwithted?igsh=bGZnbDc1czM4cmx4",
    headerImg: "/images/portfolio/case 1.webp",
    result:
      "I handled content creation, editing, and audience engagement for TrueTalkWithTed, producing videos and graphics tailored to the brand’s message.",
  },
  {
    handle: "Adoniaa Real Estate",
    url: "https://www.instagram.com/adoniaa_realestate?igsh=b3ZoeDY1OWJ3c2Fy",
    headerImg: "/images/portfolio/case 2.webp",
    result:
      "I kept their real estate brand consistently active with high-quality content that boosted visibility and engagement.",
  },
  {
    handle: "Olive Green Nutrition",
    url: "https://www.instagram.com/olivegreene_nutrition?igsh=dmI5Y2FqdjVsdm4&utm_source=qr",
    headerImg: "/images/portfolio/case 3.webp",
    result:
      "I crafted clear, educational wellness content that boosted audience trust and drove stronger engagement on every post.",
  },
  {
    handle: "The Diary of a Naija Immigrant",
    url: "https://www.instagram.com/thediaryofanaijaimmigrant?igsh=ZGZhaGp6djFsZGYy",
    headerImg: "/images/portfolio/case 4.webp",
    result:
      "Refined their storytelling and visuals, bringing the feed together in a way that boosted engagement and helped the audience feel more connected to the brand.",
  },
];

export default function PortfolioCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-primary dark:text-white">
        Pages I’ve Helped Grow
      </h2>

      {/* Carousel track */}
      <div className="relative">
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto scroll-smooth md:overflow-hidden"
        >
          {cases.map((c, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-80 bg-gray-100 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-300 dark:border-white/20 rounded-lg p-4 hover:border-accent/50 hover:gold-glow transition-all duration-300"
            >
              <Image
                src={c.headerImg}
                alt={`${c.handle} header`}
                className="w-full h-32 object-cover rounded-md mb-3 cursor-pointer"
                width={400}
                height={200}
              />
              <div className="text-center">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-accent hover:underline"
                >
                  {c.handle}
                </a>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                  {c.result}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Manual buttons */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={scrollLeft}
            className="bg-accent text-primary px-4 py-2 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            ← Previous
          </button>
          <button
            onClick={scrollRight}
            className="bg-accent text-primary px-4 py-2 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
