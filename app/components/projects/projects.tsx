"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/container";
import { SectionTitle } from "../ui/section-title";

const projects = [
  {
    id: 1,
    title: "AC Milan App",
    description:
      "An official mobile experience crafted to bring fans closer to the club through performance-driven design and intuitive interaction.",
    label: "Official App Milan",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "Piattaforma e-commerce scalabile, progettata per offrire un'esperienza utente fluida e pagamenti sicuri.",
    label: "E-Commerce",
  },
];

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeProject = projects[currentIndex];

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="progetti" className="scroll-mt-24 md:scroll-mt-32 py-12 bg-gray-50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-12">
          <SectionTitle className="mb-2 md:mb-12">Progetti digitali di cui siamo orgogliosi</SectionTitle>
          <p className="text-xl text-gray-500 md:max-w-3/12 leading-relaxed">
            Piattaforma e-commerce scalabile, progettata per offrire un&apos;esperienza utente fluida e pagamenti sicuri.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="flex flex-col justify-between md:min-h-[260px]">
            <article>
              <h3 className="text-2xl font-bold mb-4">{activeProject.title}</h3>
              <p className="text-xl text-gray-500 leading-relaxed">
                {activeProject.description}
              </p>
            </article>

            <div className="flex items-center gap-4 pt-6">
              <span className="text-sm text-gray-600 border bg-[#F1F1F1] border-gray-100 px-4 py-2 rounded-full">
                {activeProject.label}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={goPrev}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                  aria-label="Previous project"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={goNext}
                  className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
                  aria-label="Next project"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <Image
              src="/ac_milan_app.svg"
              alt="Project showcase"
              width={400}
              height={500}
              className="relative z-10"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
