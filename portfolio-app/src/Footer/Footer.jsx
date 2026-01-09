const navItems = [
  { name: "Home", id: "home" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#2b384b] text-white mt-24 pt-16">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="px-2 bg-white rounded-full">
              <span className="font-bold text-[#2b384b]">A</span>
            </div>
            <h2 className="font-bold font-serif text-lg">Abhishek</h2>
          </div>

          <p className="text-sm text-gray-300 max-w-sm leading-relaxed">
            Building scalable, user-friendly web & mobile applications with
            clean architecture and modern technologies.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex md:justify-end items-start">
          <ul className="flex flex-wrap gap-6 text-sm text-gray-300">
            {navItems.map((item) => (
              <li
                key={item.name}
                onClick={() => scrollTo(item.id)}
                className="cursor-pointer hover:text-white transition-colors"
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Abhishek Sharma. All rights reserved.
      </div>
    </footer>
  );
}
