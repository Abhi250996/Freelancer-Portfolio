import React from "react";
import { experience } from "./experienceData"; // adjust path if needed

export default function Experience() {
  return (
    <section id="experience" className="py-16 bg-white scroll-mt-10">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Experience</h2>
          <div className="w-12 h-1 bg-blue-500 mt-3 rounded-full" />
        </div>

        {/* Experience Card */}
        <div className="border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm hover:shadow-md transition">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
            <h3 className="text-xl font-semibold text-gray-900">
              {experience.title}
            </h3>
            <span className="text-sm text-gray-500">{experience.duration}</span>
          </div>

          {/* Summary */}
          <p className="text-gray-600 leading-relaxed mb-6">
            {experience.summary}
          </p>

          {/* Responsibilities */}
          <ul className="space-y-3">
            {experience.responsibilities.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-700">
                <span className="mt-1 h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
