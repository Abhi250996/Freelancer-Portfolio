import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", id: "home" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHover, setActiveHover] = useState(null);

  /* ---------------- SCROLL DETECTION ---------------- */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- BODY SCROLL LOCK (MOBILE) ---------------- */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  /* ---------------- SMOOTH SCROLL (MOBILE SAFE) ---------------- */
  const scrollTo = (id) => {
    setOpen(false); // close menu first

    setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120); // wait for menu animation
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 z-50 w-full ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-200/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 py-4 h-20 flex items-center justify-between">
        {/* LOGO */}
        <motion.div
          onClick={() => scrollTo("home")}
          whileHover={{ opacity: 0.85 }}
          className="cursor-pointer flex items-center gap-2"
        >
          <div className="px-2 bg-blue-900 rounded-full">
            <span className="font-bold text-white p-1 block">A</span>
          </div>
          <span className="font-bold font-serif text-gray-900">Abhishek</span>
        </motion.div>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          {navItems.map((item) => (
            <li
              key={item.id}
              onMouseEnter={() => setActiveHover(item.id)}
              onMouseLeave={() => setActiveHover(null)}
              onClick={() => scrollTo(item.id)}
              className="relative cursor-pointer py-1 hover:text-gray-900"
            >
              {item.name === "Contact" ? (
                <button className="px-6 py-2 rounded-md bg-blue-900 text-white border border-blue-900 hover:bg-white hover:text-blue-900 transition">
                  Contact
                </button>
              ) : (
                item.name
              )}

              {item.name !== "Contact" && activeHover === item.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gray-900 rounded-full"
                />
              )}
            </li>
          ))}
        </ul>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setOpen((p) => !p)}
          className="md:hidden bg-white p-2 rounded-md shadow-sm"
        >
          <div className="relative w-6 h-5">
            <motion.span
              animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="absolute top-0 left-0 w-full h-[2px] bg-black rounded"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="absolute top-2 left-0 w-full h-[2px] bg-black rounded"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="absolute bottom-0 left-0 w-full h-[2px] bg-black rounded"
            />
          </div>
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b"
          >
            <ul className="flex flex-col px-6 py-6 gap-4 text-base font-medium text-gray-800">
              {navItems.map((item) => (
                <motion.li
                  key={item.id}
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => scrollTo(item.id)}
                  className="cursor-pointer"
                >
                  {item.name}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
