import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import profileImg from "../assets/profile.png";
import dataImg from "../assets/circular.png";
import { IoDownloadOutline } from "react-icons/io5";

export default function Hero() {
  const handleClick = () => toast("Hello");

  return (
    <>
      <section
        id="home"
        className="min-h-screen w-full flex flex-col items-start md:pt-30 bg-gradient-to-r from-white from-50% via-blue-100 via-75% to-green-100 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-4 order-2 md:order-1"
          >
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Hello, I’m <br />
              <span className="text-blue-800">Abhishek Sharma</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-700 font-serif max-w-2xl">
              I’m a Flutter Developer with experience in React. I focus on
              building scalable mobile apps, modern web interfaces, and
              intelligent user experiences through clean architecture and
              thoughtful design.
            </p>
            <motion.button
              onClick={handleClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-900 w-40 h-12 rounded-full text-white font-bold shadow-lg"
            >
              Say Hi!
            </motion.button>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mt-4">
              {/* Experience */}
              <div className="bg-indigo-200 flex flex-col items-center justify-center rounded-md py-4">
                <h3 className="font-bold text-lg md:text-xl">5+ Y</h3>
                <p className="text-sm md:text-base text-center">Experience</p>
              </div>

              {/* Projects */}
              <div className="bg-indigo-200 flex flex-col items-center justify-center rounded-md py-4">
                <h3 className="font-bold text-lg md:text-xl">50+</h3>
                <p className="text-sm md:text-base text-center">
                  Projects
                  <br className="md:hidden" />
                  Completed
                </p>
              </div>

              {/* Clients */}
              <div className="bg-indigo-200 flex flex-col items-center justify-center rounded-md py-4 col-span-2 md:col-span-1">
                <h3 className="font-bold text-lg md:text-xl">30+</h3>
                <p className="text-sm md:text-base text-center">
                  Happy Clients
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT - ABSTRACT VISUALIZATION (Order changed for mobile flow) */}
          <div
            className="
    flex justify-center md:justify-end  
    h-[300px] md:h-[420px]
    order-1 md:order-2 relative
  "
          >
            <img
              src={profileImg}
              alt="Profile"
              className="
      md:w-100
      h-auto
      object-cover
    "
            />
          </div>
        </div>
      </section>
      <ToastContainer />
    </>
  );
}
