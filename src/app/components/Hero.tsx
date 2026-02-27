import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1769432902785-b17b57e67de0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHNjaG9vbCUyMGVsZWdhbnQlMjBwZXJmb3JtYW5jZSUyMHN0YWdlfGVufDF8fHx8MTc3MTkyMTA2M3ww&ixlib=rb-4.1.0&q=80&w=1080";

const words = ["Discover", "Your", "Musical", "Brilliance"];

export function Hero() {
  const scrollToCourses = () => {
    document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Music Performance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      {/* Animated decorative lines */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
        className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent origin-left"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent origin-right"
      />

      {/* Floating music note particles */}
      {["♩", "♪", "♫", "♬", "𝄞"].map((note, i) => (
        <motion.span
          key={i}
          className="absolute text-[#D4AF37]/20 select-none pointer-events-none"
          style={{
            fontSize: `${1.5 + (i % 3)}rem`,
            left: `${10 + i * 18}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [-15, 15, -15],
            rotate: [-10, 10, -10],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        >
          {note}
        </motion.span>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-16 bg-[#D4AF37]" />
          <span
            className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            Welcome to Aurum Musica
          </span>
          <div className="h-px w-16 bg-[#D4AF37]" />
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-6">
          <h1
            className="text-white leading-[1.1]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.8rem, 8vw, 6rem)",
              fontWeight: 800,
            }}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.25em]"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: "easeOut" }}
              >
                {i === 2 ? (
                  <span className="text-[#D4AF37] italic">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-white/70 max-w-2xl mx-auto mb-12"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            fontWeight: 300,
            lineHeight: 1.8,
          }}
        >
          World-class music education crafted for every level. From beginner to virtuoso,
          our award-winning instructors guide you toward your full potential.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212,175,55,0.4)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" })}
            className="px-10 py-4 bg-[#D4AF37] text-black tracking-widest uppercase text-sm hover:bg-[#F0D060] transition-colors duration-300"
            style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700 }}
          >
            Explore Courses
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: "#F0D060", color: "#F0D060" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            className="px-10 py-4 border border-[#D4AF37] text-[#D4AF37] tracking-widest uppercase text-sm transition-all duration-300"
            style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600 }}
          >
            Our Story
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToCourses}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors duration-300"
      >
        <span
          className="text-xs tracking-[0.3em] uppercase"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
