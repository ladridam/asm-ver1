import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Music } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Instructors", href: "#instructors" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(8, 8, 8, 0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212,175,55,0.2)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.03 }}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #D4AF37, #8B6914)" }}>
                {/*change / add logo here */}
                <Music size={20} color="#fff" />
              </div>
              <div>
                <span className="text-white font-bold tracking-wide"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem" }}>
                  Aadon School of
                </span>
                <span style={{ color: "#D4AF37", fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 700 }}>
                  {" "}Music
                </span>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="relative text-sm tracking-widest uppercase cursor-pointer group"
                  style={{ color: "rgba(255,255,255,0.8)", letterSpacing: "0.1em" }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                  whileHover={{ color: "#D4AF37" }}
                >
                  {link.label}
                  <span
                    className="absolute bottom-[-4px] left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                    style={{ background: "#D4AF37" }}
                  />
                </motion.a>
              ))}
              <motion.button
                onClick={() => handleNavClick("#contact")}
                className="px-6 py-2 text-sm tracking-widest uppercase cursor-pointer transition-all duration-300"
                style={{
                  border: "1px solid #D4AF37",
                  color: "#D4AF37",
                  background: "rgba(0,0,0,0)",
                  fontFamily: "'Inter', sans-serif",
                }}
                whileHover={{
                  background: "#D4AF37",
                  color: "#080808",
                  scale: 1.03,
                }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Enroll Now
              </motion.button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={26} color="#D4AF37" /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed top-20 left-0 right-0 z-40 md:hidden overflow-hidden"
            style={{ background: "rgba(8,8,8,0.98)", borderBottom: "1px solid rgba(212,175,55,0.3)" }}
          >
            <div className="flex flex-col px-6 py-6 gap-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="text-white uppercase tracking-widest text-sm cursor-pointer"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.07 }}
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                onClick={() => handleNavClick("#contact")}
                className="mt-2 px-6 py-3 text-sm tracking-widest uppercase cursor-pointer"
                style={{ border: "1px solid #D4AF37", color: "#D4AF37", background: "rgba(0,0,0,0)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Enroll Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}