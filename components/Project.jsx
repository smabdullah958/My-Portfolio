"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const Project = () => {
  const Projects = [
    {
      name: "AI Career Assistant",
      image: "/AI_Powered_Career_Assistant.png",
      repo: "https://github.com/smabdullah958/Job_Recommendation",
      link: "https://job-recommendation-sand.vercel.app/",
      desc: `AI-powered career platform:

• ATS-friendly resume generation and PDF analysis
• ATS score, role-readiness rating, strengths & AI suggestions
• Top 6 matching jobs from LinkedIn and Indeed
• AI mock interviews (HR, Technical & CEO)
• Daily credit tracking, usage analytics & push notifications`,
    },
    {
      name: "Tourist Website",
      image: "/Tourist App.png",
      repo: "https://github.com/smabdullah958/Toursite_App",
      link: "https://toursite-app.vercel.app/",
      desc: `Tourism booking platform:

• Browse destinations and travel packages
• Book private car tours or public bus seats
• Select passengers and number of seats
• Automatic 60% discount for children
• Stripe online payments and pay-on-arrival`,
    },
    {
      name: "AI web application",
      image: "/PDFSummary.png",
      repo: "https://github.com/smabdullah958/PdfSummary",
      link: "https://chatsummary.vercel.app/",
      desc: `AI-powered PDF summarization platform:

• Upload PDFs up to 5 MB or 100 pages
• AI-powered document summarization
• Ask follow-up questions about uploaded PDFs
• Multiple languages (Urdu, English, Hindi, Balochi & Pashto)
• Custom summary length and format (short, long, bullets & paragraphs)`,
    },
    {
      name: "Greene County",
      image: "/greene_county.png",
      link: "https://green-county-fertilizer.vercel.app/",
      desc: `B2B company portfolio website:

• Professional portfolio for an agricultural fertilizer business
• Browse fertilizer products and offerings
• Explore company profile and business services
• Product presentation for potential business clients
• Designed to support B2B interactions`,
    },
    {
      name: "Import Export Website",
      image: "/Portfolio.png",
      repo: "https://github.com/smabdullah958/world-link-company-",
      link: "https://world-link-company-orpin.vercel.app/",
      desc: `Import-export company website:

• Company profile and services showcase
• Import and export business presentation
• Product and service information
• Professional interface for international clients`,
    },
    {
      name: "PDF Generator",
      image: "/PDFSummaryGeneratore.png",
      repo: "https://github.com/smabdullah958/PDF_Summary_Generator",
      link: "https://pdf-summary-generator.vercel.app/",
      desc: `AI-powered PDF summarization tool:

• Multi-language PDF summarization
• Short, medium and long summaries
• Structured AI-generated output
• Simplified document content processing`,
    },
  ];

  return (
    <div
      id="Projects"
      className="w-full bg-gray-900 sm:px-16 px-6 py-10 text-white"
    >
      <h1 className="font-extrabold pb-10 text-center text-3xl sm:text-4xl">
        Latest Projects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {Projects.map((items, i) => (
          <div
            key={i}
            className="relative group rounded-2xl border-2 border-blue-200 overflow-hidden hover:scale-105 transition-all duration-500"
          >
            {/* IMAGE BACKGROUND */}
            <div className="relative w-full h-72">
              <Image
                src={items.image}
                alt={items.name}
                fill
                className="object-cover"
              />
            </div>

            {/* TITLE (always visible) */}
            <div className="absolute top-0 left-0 w-full p-3 bg-gradient-to-b from-black/70 to-transparent">
              <h2 className="text-lg font-bold">{items.name}</h2>
            </div>

            {/* OVERLAY */}
            <div
              className="
                absolute inset-0
                bg-black/70 sm:bg-black/80
                flex flex-col justify-center items-center
                px-4 text-left
                opacity-100 sm:opacity-0 sm:group-hover:opacity-100
                transition-all duration-300
              "
            >
              <p className="text-xs text-gray-300 whitespace-pre-line">
                {items.desc}
              </p>

              <div className="flex gap-3 mt-5">
                {items.repo && (
                  <Link
                    href={items.repo}
                    target="_blank"
                    className="px-4 py-2 bg-gray-700 rounded-lg text-sm hover:bg-gray-600 transition"
                  >
                    Code
                  </Link>
                )}

                <Link
                  href={items.link}
                  target="_blank"
                  className="px-4 py-2 bg-blue-500 rounded-lg text-sm hover:bg-blue-600 transition"
                >
                  Live
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
