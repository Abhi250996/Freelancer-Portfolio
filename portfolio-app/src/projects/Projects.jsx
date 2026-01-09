import { useState } from "react";
import { motion } from "framer-motion";

export default function Project() {
  const projects = [
    // 🔥 WITH LINKS
    {
      title: "Infinum Growth – Customer",
      description:
        "Customer-facing healthcare application for booking appointments, managing growth programs, and tracking personalized health plans.",
      link: "https://play.google.com/store/apps/details?id=com.infinumgrowth.customer",
    },
    {
      title: "Atium",
      description:
        "ATIUM is an all-in-one Performance Intelligence platform that helps athletes and coaches plan, schedule, and track workouts using advanced calendarization and performance insights.",
      link: "https://play.google.com/store/apps/details?id=com.atium",
    },
    {
      title: "Jaypee Golf Booking",
      description:
        "Online golf course booking system with real-time slot availability, reservations, and integrated payment management.",
      link: "https://play.google.com/store/apps/details?id=com.jaypeegreens.golf",
    },
    {
      title: "Jilit CRM",
      description:
        "Customer relationship management platform designed to manage leads, sales pipelines, customer interactions, and business analytics.",
      link: "https://play.google.com/store/apps/details?id=in.co.jilit.jilitcrm",
    },
    {
      title: "JIIT Scholar Online",
      description:
        "Academic portal for students to access results, attendance, academic records, notifications, and digital learning resources.",
      link: "https://play.google.com/store/apps/details?id=ac.in.jiit.student.jiit_student",
    },
    {
      title: "Olympus Wellness",
      description:
        "Health and wellness application offering fitness programs, consultations, progress tracking, and personalized wellness plans.",
      link: "https://play.google.com/store/apps/details?id=in.olympuswellness",
    },
    {
      title: "Bail Hotline",
      description:
        "Legal assistance platform that helps users quickly connect with bail services and access case-related information.",
      link: "https://play.google.com/store/search?q=bailhotline&c=apps",
    },
    {
      title: "Vpeep Me",
      description:
        "Social networking platform that enables users to connect, interact, and engage through shared interests and content.",
      link: "https://play.google.com/store/apps/details?id=com.vpeep.me",
    },
    {
      title: "Vppeps",
      description:
        "Community-driven collaboration platform designed for group discussions, engagement, and digital interaction.",
      link: "https://play.google.com/store/apps/details?id=com.corewebconnections.vpops",
    },
    {
      title: "Vpops",
      description:
        "Marketing and promotions platform that enables businesses to run targeted campaigns and engage audiences effectively.",
      link: "https://play.google.com/store/apps/details?id=com.corewebconnections.vpeeps",
    },
    {
      title: "Mirage Edge",
      description:
        "Social entertainment platform that allows users to meet new people and video chat while partying in immersive music lounges.",
      link: "https://play.google.com/store/apps/details?id=com.edgewet.com",
    },
    {
      title: "UnibizCompliance",
      description:
        "Compliance management system that helps businesses track regulations, manage documentation, and meet legal requirements efficiently.",
      link: "https://unibizcompliance.com/",
    },

    // ⏳ WITHOUT LINKS
    {
      title: "JapCom",
      description:
        "Enterprise communication platform designed to streamline internal workflows, messaging, and team collaboration.",
      link: "",
    },
    {
      title: "Saysoe Driver",
      description:
        "Driver-focused mobile application for managing rides, navigation, trip updates, and real-time delivery tracking.",
      link: "",
    },
    {
      title: "Saysoe Manager",
      description:
        "Administrative dashboard used to monitor drivers, manage routes, assign tasks, and analyze operational performance.",
      link: "",
    },
    {
      title: "Saysoe Customer",
      description:
        "Customer-facing application for booking services, tracking deliveries, managing orders, and real-time updates.",
      link: "",
    },
    {
      title: "Infinum Growth – Doctor",
      description:
        "Doctor-facing platform for managing patient appointments, treatment plans, schedules, and healthcare analytics.",
      link: "",
    },
    {
      title: "MCQ Generator",
      description:
        "AI-powered tool that generates multiple-choice questions for exams, assessments, and learning platforms.",
      link: "",
    },
    {
      title: "Waysss",
      description:
        "A video-sharing platform similar to YouTube where users can upload, like, comment on videos, and engage with trending content.",
      link: "",
    },
    {
      title: "F9 Hotels",
      description:
        "Hotel booking and management system that enables room reservations, guest management, and operational control.",
      link: "",
    },
    {
      title: "Ifitmash",
      description:
        "Comprehensive health tracker app that monitors daily, weekly, and monthly nutrition, water intake, workouts, pulses, bowls, and fitness activities.",
      link: "",
    },
    {
      title: "Analyst Ji",
      description:
        "Astrology platform connecting users with astrologers for personalized predictions, consultations, and horoscope insights.",
      link: "",
    },
    {
      title: "Jaypee Golf Starter",
      description:
        "Internal staff application for managing golf course sessions, player check-ins, scheduling, and operations.",
      link: "",
    },
    {
      title: "ChandChacha",
      description:
        "Hyperlocal service platform connecting users with nearby vendors and on-demand service providers.",
      link: "",
    },
    {
      title: "We Digital Cards",
      description:
        "Digital business card platform that allows users to share contact details using QR codes and NFC technology.",
      link: "",
    },
    {
      title: "Odd App",
      description:
        "Service marketplace platform similar to UrbanClap, connecting users with local professionals for home and personal services.",
      link: "",
    },
    {
      title: "Pink Tree",
      description:
        "Property search platform for discovering houses, land, areas, and real estate listings with detailed location insights.",
      link: "",
    },
  ];

  const ITEMS_PER_LOAD = 6;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);

  return (
    <section id="projects" className="min-h-screen bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-serif">
            Projects
          </h2>
          <p className="text-gray-500 mt-3">
            A curated selection of products and platforms I’ve worked on.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, visibleCount).map((project, index) => {
            const hasLink = project.link?.trim();

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className={`relative p-6 rounded-2xl bg-white shadow-md
                hover:shadow-xl transition`}
              >
                {/* Badge */}
                <span
                  className={`absolute top-4 right-4 text-xs px-2 py-1 rounded-full
                  ${
                    hasLink
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }
                `}
                >
                  {hasLink ? "Live" : "Portfolio Work"}
                </span>

                <h3 className="text-lg font-semibold">{project.title}</h3>

                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Action */}
                <div className="mt-5">
                  {hasLink ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-semibold text-blue-700 hover:underline"
                    >
                      View Project →
                    </a>
                  ) : (
                    <span className="text-sm text-gray-500 font-medium">
                      Worked on this project
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Load More */}
        {visibleCount < projects.length && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mt-14"
          >
            <button
              onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_LOAD)}
              className="px-8 py-3 rounded-lg bg-blue-900 text-white font-semibold
                       hover:bg-blue-800 transition shadow-md"
            >
              Load More
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
