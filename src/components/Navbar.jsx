import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = ({ dark, setDark }) => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // SECTION SCROLL DETECTION
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const handleScroll = () => {
      let scrollPos = window.scrollY + 200;

      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");

        if (scrollPos >= top && scrollPos < top + height) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // SMOOTH SCROLL
  const smoothScroll = (id) => {
    setOpen(false);
    const element = document.getElementById(id);

    if (element) {
      window.scrollTo({
        top: element.offsetTop - 70,
        behavior: "smooth",
      });
    }
  };

  // NAV ITEMS
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "tools", label: "Tools" },
    { id: "projects", label: "Projects" },
    { id: "internship", label: "Internship" },
    { id: "certifications", label: "Certifications" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 shadow-lg 
      bg-[#0D1B2A] border-b border-gray-700"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <h1
          onClick={() => smoothScroll("home")}
          className="text-2xl font-bold cursor-pointer 
          text-white"
        >
        
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => smoothScroll(item.id)}
              className={`text-lg transition-all duration-300 
                ${
                  active === item.id
                    ? "text-blue-300 font-semibold scale-110"
                    : "text-gray-200"
                } 
                hover:text-blue-400`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* DARK MODE BUTTON */}
        <button
          onClick={() => setDark(!dark)}
          className="hidden md:block px-4 py-2 rounded-lg shadow-md 
          bg-gray-200 text-black 
          hover:opacity-85 transition"
        >
          {dark ? "Light ☀️" : "Dark 🌙"}
        </button>

        {/* MOBILE MENU ICON */}
        <button className="md:hidden text-3xl text-white" onClick={() => setOpen(!open)}>
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0D1B2A] py-4 shadow-lg"
        >
          <div className="flex flex-col gap-4 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => smoothScroll(item.id)}
                className={`text-lg 
                ${
                  active === item.id
                    ? "text-blue-300 font-semibold"
                    : "text-gray-200"
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* DARK MODE MOBILE */}
            <button
              onClick={() => setDark(!dark)}
              className="px-4 py-2 rounded-lg shadow-md 
              bg-gray-200 text-black 
              hover:opacity-85 transition"
            >
              {dark ? "Light ☀️" : "Dark 🌙"}
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
