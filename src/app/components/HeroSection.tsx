import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Play } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1648957170494-b9edcd5e3ae7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHNjaG9vbCUyMGVsZWdhbnQlMjBncmFuZCUyMHBpYW5vfGVufDF8fHx8MTc3MTkyMTE2Mnww&ixlib=rb-4.1.0&q=80&w=1080";

const floatingNotes = ["♩", "♪", "♫", "♬", "𝄞", "♩", "♪", "♫"];

export function HeroSection() {
  const [showVideo, setShowVideo] = useState(false);

  const handleScrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleEnroll = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCourses = () => {
    document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Grand Piano"
          className="w-full h-full object-cover"
          style={{ opacity: 0.35 }}
        />
        {/* Gradient overlays */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,8,8,0.6) 0%, rgba(8,8,8,0.3) 40%, rgba(8,8,8,0.7) 80%, rgba(8,8,8,1) 100%)",
          }}
        />
        {/* Gold vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Floating Musical Notes */}
      {floatingNotes.map((note, i) => (
        <motion.div
          key={i}
          className="absolute select-none pointer-events-none"
          style={{
            color: "rgba(212,175,55,0.25)",
            fontSize: `${1.2 + Math.random() * 1.5}rem`,
            left: `${8 + i * 11}%`,
            top: `${15 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [-12, 12, -12],
            x: [-6, 6, -6],
            opacity: [0.15, 0.35, 0.15],
            rotate: [-8, 8, -8],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        >
          {note}
        </motion.div>
      ))}

      {/* Animated golden line */}
      <motion.div
        className="absolute left-1/2 top-0 w-px"
        style={{
          background: "linear-gradient(to bottom, transparent, #D4AF37, transparent)",
          height: "40vh",
          transformOrigin: "top",
        }}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 0.4 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Subtitle tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="h-px w-12" style={{ background: "#D4AF37" }} />
          <span
            className="uppercase tracking-[0.3em] text-xs"
            style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}
          >
            Welcome to Excellence
          </span>
          <div className="h-px w-12" style={{ background: "#D4AF37" }} />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
            fontWeight: 700,
            lineHeight: 1.05,
            color: "#FFFFFF",
            letterSpacing: "-0.01em",
          }}
        >
          Where Music
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #D4AF37, #F0D060, #C9A84C)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontStyle: "italic",
            }}
          >
            Becomes Art
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 mx-auto max-w-2xl"
          style={{
            color: "rgba(255,255,255,0.65)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.85,
          }}
        >
          Discover world-class music education guided by award-winning instructors.
          From classical piano to contemporary jazz — your musical journey starts here.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            onClick={handleEnroll}
            className="px-10 py-4 uppercase tracking-widest text-sm cursor-pointer transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #C9A84C)",
              color: "#080808",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
            }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212,175,55,0.5)" }}
            whileTap={{ scale: 0.97 }}
          >
            Begin Your Journey
          </motion.button>
          <motion.button
            onClick={handleCourses}
            className="px-10 py-4 uppercase tracking-widest text-sm cursor-pointer flex items-center justify-center gap-2"
            style={{
              border: "1px solid rgba(255,255,255,0.3)",
              color: "rgba(255,255,255,0.85)",
              background: "transparent",
              fontFamily: "'Inter', sans-serif",
            }}
            whileHover={{
              borderColor: "#D4AF37",
              color: "#D4AF37",
              scale: 1.03,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <Play size={14} />
            Explore Courses
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="flex flex-wrap justify-center gap-10 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
        >
          {[
            { value: "500+", label: "Students" },
            { value: "25+", label: "Courses" },
            { value: "15+", label: "Instructors" },
            { value: "10+", label: "Years" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "2rem",
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        onClick={handleScrollDown}
      >
        <span
          className="text-xs uppercase tracking-[0.2em]"
          style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ color: "#D4AF37" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}