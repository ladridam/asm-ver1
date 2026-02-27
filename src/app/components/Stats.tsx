import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Users, BookOpen, Award, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: 3200, suffix: "+", label: "Students Enrolled" },
  { icon: BookOpen, value: 18, suffix: "", label: "Music Courses" },
  { icon: Award, value: 45, suffix: "+", label: "Industry Awards" },
  { icon: Clock, value: 25, suffix: " yrs", label: "Years of Excellence" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      className="relative py-16 bg-[#D4AF37] overflow-hidden"
    >
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #000 0px, #000 1px, transparent 1px, transparent 20px)",
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center"
            >
              <div className="flex justify-center mb-3">
                <stat.icon className="w-8 h-8 text-black/60" />
              </div>
              <div
                className="text-black"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p
                className="text-black/70 mt-2 text-sm tracking-widest uppercase"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600 }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
