import { motion } from "motion/react";
import { Music, Instagram, Facebook, Twitter, Youtube, ArrowRight } from "lucide-react";

const links = {
  "Courses": ["Classical Piano", "Acoustic Guitar", "Vocal Performance", "Jazz Saxophone", "Drums & Percussion", "Orchestral Strings"],
  "School": ["About Us", "Our Instructors", "Facilities", "Events", "Blog", "Careers"],
  "Support": ["Admissions", "FAQ", "Pricing", "Schedule a Tour", "Contact Us", "Privacy Policy"],
};

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer style={{ background: "#060606", borderTop: "1px solid rgba(212,175,55,0.15)" }}>
      {/* CTA Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #1A1508 0%, #222210 50%, #1A1508 100%)",
          borderBottom: "1px solid rgba(212,175,55,0.2)",
          padding: "4rem 0",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                Ready to Start Your{" "}
                <span style={{ color: "#D4AF37", fontStyle: "italic" }}>First Lesson?</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", marginTop: "8px", fontSize: "0.9rem" }}>
                Your first trial lesson is on us. No commitments required.
              </p>
            </div>
            <motion.button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-3 px-10 py-4 text-sm uppercase tracking-widest cursor-pointer whitespace-nowrap"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #C9A84C)",
                color: "#080808",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(212,175,55,0.5)" }}
              whileTap={{ scale: 0.97 }}
            >
              Claim Free Trial
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #D4AF37, #8B6914)" }}
              >
                <Music size={20} color="#fff" />
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "#FFFFFF" }}>
                Aadon School of <span style={{ color: "#D4AF37" }}>Music</span>
              </span>
            </div>

            <p style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", lineHeight: 1.85, maxWidth: "280px", marginBottom: "1.5rem" }}>
              Where passion meets technique. Transforming students into musicians and musicians into artists since 2014.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="w-9 h-9 flex items-center justify-center cursor-pointer"
                  style={{
                    border: "1px solid rgba(212,175,55,0.25)",
                    color: "rgba(255,255,255,0.5)",
                    background: "rgba(0,0,0,0)",
                  }}
                  whileHover={{
                    borderColor: "#D4AF37",
                    color: "#D4AF37",
                    background: "rgba(212,175,55,0.08)",
                    scale: 1.1,
                  }}
                  title={label}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px" }}>
                Newsletter
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="your@email.com"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(212,175,55,0.2)",
                    borderRight: "none",
                    color: "#FFFFFF",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.85rem",
                    padding: "10px 14px",
                    flex: 1,
                    outline: "none",
                    minWidth: 0,
                  }}
                />
                <motion.button
                  className="px-4 cursor-pointer flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #C9A84C)",
                    color: "#080808",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", marginBottom: "1.2rem", fontSize: "1rem" }}>
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <motion.a
                      href="#"
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.85rem",
                        cursor: "pointer",
                        display: "inline-block",
                      }}
                      whileHover={{ color: "#D4AF37", x: 4 }}
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}
        >
          <p style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            © 2026 Aadon Schoo of Music. All rights reserved.
          </p>
          <p style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            Crafted with passion for music education
          </p>
        </div>
      </div>
    </footer>
  );
}