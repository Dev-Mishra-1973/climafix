import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", to: "home" },
  { label: "Summit", to: "summit" },
  { label: "About", to: "about" },
  { label: "Videos", to: "videos" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSetActive = (to) => {
    window.history.replaceState(null, null, `#${to}`);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-md"
          : "bg-transparent backdrop-blur-0"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 md:py-4">
        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <img src="/logo.png" alt="Logo" className="h-9 w-auto rounded" />
          <span className="font-extrabold text-2xl text-green-700 tracking-tight">
            ClimaFix
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <motion.li
              key={link.label}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <ScrollLink
                to={link.to}
                smooth={true}
                spy={true}
                offset={-80}
                duration={500}
                activeClass="active-nav"
                onSetActive={handleSetActive}
                className={`cursor-pointer px-3 py-1.5 rounded-lg font-medium transition-all ${
                  link.label === "Summit"
                    ? "bg-green-600 text-white shadow hover:bg-green-700"
                    : "text-gray-700 hover:text-green-700 hover:bg-green-100"
                }`}
              >
                {link.label}
              </ScrollLink>
            </motion.li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden relative z-50"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <motion.svg
            initial={false}
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="h-7 w-7 text-green-700"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                open
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 8h16M4 16h16"
              }
            />
          </motion.svg>
        </button>
      </nav>

      {/* Mobile menu with animation */}
      <AnimatePresence>
        {open && (
          <motion.ul
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="md:hidden flex flex-col bg-white/95 backdrop-blur-xl shadow-xl p-8 absolute top-full left-0 w-full gap-6 z-40 rounded-b-2xl"
          >
            {navLinks.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <ScrollLink
                  to={link.to}
                  smooth={true}
                  spy={true}
                  offset={-80}
                  duration={500}
                  activeClass="active-nav"
                  onSetActive={handleSetActive}
                  onClick={() => setOpen(false)}
                  className={`block w-full text-center py-3 rounded-lg font-medium text-lg transition-all ${
                    link.label === "Summit"
                      ? "bg-green-600 text-white shadow hover:bg-green-700"
                      : "text-gray-700 hover:text-green-700 hover:bg-green-100"
                  }`}
                >
                  {link.label}
                </ScrollLink>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
