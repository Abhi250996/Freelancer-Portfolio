import { IoIosMail, IoIosCall, IoIosPin } from "react-icons/io";
import ContactCard from "./ContactCard";

import { FaLinkedinIn, FaGithub, FaTwitter, FaInstagram } from "react-icons/fa";
import ContactForm from "./ContactForm";
export default function Contact() {
  const items = [
    {
      icon: <IoIosMail />,
      title: "Email Us",
      description: "developer.abhishek25@gmail.com",
    },
    {
      icon: <IoIosCall />,
      title: "Call Us",
      description: "7376233746",
    },
    {
      icon: <IoIosPin />,
      title: "Visit Us",
      description: "Kanpur, Uttar Pradesh",
    },
  ];

  const socialIcons = [
    {
      icon: <FaLinkedinIn />,
      name: "LinkedIn",
      link: "https://www.linkedin.com",
    },
    {
      icon: <FaGithub />,
      name: "GitHub",
      link: "https://github.com",
    },
    {
      icon: <FaTwitter />,
      name: "Twitter",
      link: "https://twitter.com",
    },
    {
      icon: <FaInstagram />,
      name: "Instagram",
      link: "https://instagram.com",
    },
  ];

  return (
    <section id="contact" className="py-32 bg-gray-50 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Overlapping Card (DO NOT REMOVE OVERFLOW) */}
        <div
          className="relative z-20 bg-white rounded-3xl shadow-2xl -mb-40 
                    flex flex-col md:flex-row overflow-hidden"
        >
          {/* LEFT */}
          <div
            className="w-full md:w-1/2 p-10 flex flex-col justify-between gap-10
                      bg-gradient-to-br from-indigo-50 to-white"
          >
            <div>
              <h1 className="font-serif font-bold text-3xl md:text-4xl text-gray-800">
                Have a Project in Mind?
              </h1>
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                From idea to execution, we create solutions that scale with your
                business.
              </p>

              <div className="mt-8 flex flex-col gap-4">
                {items.map((item, index) => (
                  <ContactCard key={index} item={item} />
                ))}
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialIcons.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-10 h-10 flex items-center justify-center rounded-full 
                         bg-indigo-100 text-blue-900
                         hover:bg-indigo-600 hover:text-white
                         transition-all duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="w-full md:w-1/2 p-10 bg-white">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
