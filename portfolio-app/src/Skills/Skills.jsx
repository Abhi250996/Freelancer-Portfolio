import React from "react";
import dataImg from "../assets/circular.png";
import { IoDownloadOutline } from "react-icons/io5";
import WorkProcessCard from "./WorkProcessCard";

export default function Skills() {
  const workProcess = [
    {
      title: "Research",
      description:
        "We understand project goals, user needs, and technical requirements.",
    },
    {
      title: "Analyze",
      description:
        "We plan the architecture, tech stack, and development strategy.",
    },
    {
      title: "Design",
      description:
        "We create intuitive UI/UX with scalable and clean architecture.",
    },
    {
      title: "Launch",
      description:
        "We deploy, monitor performance, and ensure a smooth release.",
    },
  ];

  const handleMyProjects = () => {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        id="skills"
        className="w-full bg-[#f0f1f3] min-h-screen md:pt-60 scroll-mt-55 scroll-mt-24"
      >
        {/* OVERLAPPING CARD */}
        <div className="-mt-`0` md:-mt-90">
          <div
            className="
        mx-auto
        w-[92%] max-w-6xl
        bg-[#fcfcfc]
        rounded-xl
        shadow-2xl
        p-6 md:p-10
      "
          >
            <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
              {/* LEFT IMAGE */}
              <div className="w-full md:w-1/2 flex justify-center">
                <img
                  src={dataImg}
                  alt="Data visualization"
                  className="w-full max-w-md object-contain"
                />
              </div>

              {/* RIGHT CONTENT */}
              <div className="w-full md:w-1/2 flex flex-col items-start gap-4 text-left">
                <h1 className="text-2xl md:text-3xl font-bold font-serif">
                  Mobile & Web App <br /> Developer
                </h1>

                <p className="text-sm md:text-base text-gray-500 leading-relaxed">
                  I build scalable mobile and web applications with a focus on
                  performance, clean architecture and real-world usability. I
                  specialize in Flutter for mobile development and work
                  extensively with React and modern web technologies.
                </p>

                <p className="text-sm md:text-base text-gray-500 leading-relaxed">
                  I’m passionate about creating reliable, maintainable software
                  and delivering smooth user experiences through well-structured
                  code.
                </p>

                <div className="flex flex-row gap-4 pt-2">
                  <button
                    onClick={handleMyProjects}
                    className="bg-blue-900 px-6 h-10 text-white font-bold rounded-md shadow-md"
                  >
                    My Projects
                  </button>

                  <button className="border-2 border-blue-900 px-6 h-10 font-bold rounded-md flex items-center gap-2 text-blue-900 shadow-md">
                    <IoDownloadOutline size={20} />
                    CV
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NORMAL SKILLS CONTENT BELOW */}
        <div className="max-w-7xl mx-auto px-6 mt-20">
          <div className="flex mx-auto w-full flex-row grid md:grid-cols-2 grid-cols-1 gap-20 items-center justify-center">
            <div className=" w-full h-full flex flex-col gap-10 items-start">
              <h1 className="text-2xl md:text-3xl font-bold font-serif">
                Work Process
              </h1>
              <div className=" w-full h-full flex flex-col gap-4 items-start">
                <h3 className="text-sm text-black-500">
                  We follow a structured and transparent work process
                  <br />
                  to deliver high-quality, scalable, and reliable digital
                  solutions. <br />
                  Each phase is carefully planned to ensure clear communication,
                  <br />
                  efficient execution, and predictable outcomes.
                </h3>

                <h3 className="text-sm text-black-500">
                  By focusing on clean architecture, performance, and future
                  <br />
                  scalability, we build products that are easy to maintain and
                  grow over time.
                </h3>
              </div>
            </div>
            <div className=" w-full h-full flex-col items-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 order-2 gap-6">
                {workProcess.map((item, index) => (
                  <WorkProcessCard
                    key={index}
                    index={index}
                    title={item.title}
                    description={item.description}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
