import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Music, Trophy, Users, Calendar } from "lucide-react";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Happy Students", description: "Across all programs" },
  { icon: Music, value: 25, suffix: "+", label: "Music Courses", description: "From beginner to pro" },
  { icon: Trophy, value: 120, suffix: "+", label: "Awards Won", description: "By our graduates" },
  { icon: Calendar, value: 10, suffix: "+", label: "Years Teaching", description: "Excellence since 2014" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", fontWeight: 700, lineHeight: 1 }}>
      {count}
      <span style={{ color: "#D4AF37" }}>{suffix}</span>
    </span>
  );
}

export function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      style={{
        padding: "7rem 0",
        background: "linear-gradient(135deg, #0D0B06 0%, #1A1508 50%, #0D0B06 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background gold glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(212,175,55,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Decorative lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.5), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.5), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10" style={{ background: "#D4AF37" }} />
            <span
              className="uppercase text-xs tracking-[0.3em]"
              style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}
            >
              Our Impact
            </span>
            <div className="h-px w-10" style={{ background: "#D4AF37" }} />
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Numbers That{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Speak</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="text-center group"
              >
                {/* Icon circle */}
                <div className="flex justify-center mb-5">
                  <motion.div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(212,175,55,0.1)",
                      border: "1px solid rgba(212,175,55,0.3)",
                    }}
                    whileHover={{ scale: 1.1, background: "rgba(212,175,55,0.2)" }}
                  >
                    <Icon size={26} color="#D4AF37" />
                  </motion.div>
                </div>

                {/* Counter */}
                <div className="mb-2" style={{ color: "#FFFFFF" }}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "#FFFFFF",
                    fontSize: "1rem",
                    marginBottom: "4px",
                    letterSpacing: "0.02em",
                  }}
                >
                  {stat.label}
                </div>

                {/* Description */}
                <div
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.75rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {stat.description}
                </div>

                {/* Gold underline */}
                <motion.div
                  className="mx-auto mt-4 h-px"
                  style={{ background: "#D4AF37", width: 0 }}
                  animate={inView ? { width: "50%" } : {}}
                  transition={{ duration: 0.8, delay: i * 0.15 + 0.4 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}