import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Amelia Chen",
    role: "Piano Student — 2 years",
    avatar: "AC",
    rating: 5,
    text: "Aurea Music School transformed my relationship with the piano. Sophia's teaching style is patient, brilliant, and deeply inspiring. I went from barely knowing scales to performing Chopin in just two years.",
    course: "Classical Piano",
  },
  {
    id: 2,
    name: "James Okonkwo",
    role: "Guitar Student — 1.5 years",
    avatar: "JO",
    rating: 5,
    text: "Marcus is an absolute genius on the guitar and an even better teacher. The structure of the curriculum is perfect — challenging but achievable. I'm now playing in a local jazz ensemble!",
    course: "Acoustic Guitar",
  },
  {
    id: 3,
    name: "Isabella Moretti",
    role: "Vocal Student — 3 years",
    avatar: "IM",
    rating: 5,
    text: "Elena helped me unlock a voice I didn't know I had. The performance confidence training is exceptional. I've since performed at three major events and won a regional singing competition.",
    course: "Vocal Performance",
  },
  {
    id: 4,
    name: "Ryan Nakamura",
    role: "Drums Student — 1 year",
    avatar: "RN",
    rating: 5,
    text: "The drums program at Aurea is world-class. Small class sizes mean my instructor always notices what I need to work on. The facilities are absolutely incredible — state-of-the-art studios.",
    course: "Drums & Percussion",
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "Violin Student — 2.5 years",
    avatar: "PS",
    rating: 5,
    text: "Joining Aurea was the best decision of my life. The orchestral strings program is meticulous and joyful. I've grown more in 2 years here than in 5 years at my previous school.",
    course: "Orchestral Strings",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="#D4AF37" color="#D4AF37" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    testimonials[(current) % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section id="testimonials" style={{ background: "#080808", padding: "8rem 0", position: "relative", overflow: "hidden" }}>
      {/* Background decorative */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute right-0 top-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="h-px w-10" style={{ background: "#D4AF37" }} />
            <span
              className="uppercase text-xs tracking-[0.3em]"
              style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}
            >
              Student Voices
            </span>
            <div className="h-px w-10" style={{ background: "#D4AF37" }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Stories of{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Transformation</span>
          </motion.h2>
        </div>

        {/* Testimonial Cards — desktop 3, tablet 2, mobile 1 */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {visible.map((t, i) => (
            <motion.div
              key={t.id + "-" + i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-8"
              style={{
                background: i === 1 ? "linear-gradient(135deg, #1A1508, #222210)" : "#111111",
                border: i === 1 ? "1px solid rgba(212,175,55,0.5)" : "1px solid rgba(212,175,55,0.1)",
              }}
            >
              {/* Quote icon */}
              <div className="mb-6">
                <Quote size={32} color="rgba(212,175,55,0.3)" />
              </div>

              {/* Stars */}
              <div className="mb-4">
                <StarRating count={t.rating} />
              </div>

              {/* Text */}
              <p
                className="mb-8"
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.9rem",
                  lineHeight: 1.85,
                  fontStyle: "italic",
                }}
              >
                "{t.text}"
              </p>

              {/* Course tag */}
              <div
                className="inline-block px-3 py-1 mb-5 text-xs uppercase tracking-widest"
                style={{
                  background: "rgba(212,175,55,0.1)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  color: "#D4AF37",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {t.course}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #8B6914)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#080808",
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", fontSize: "1rem" }}>
                    {t.name}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>
                    {t.role}
                  </div>
                </div>
              </div>

              {/* Gold bar at bottom for center card */}
              {i === 1 && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ background: "linear-gradient(to right, transparent, #D4AF37, transparent)" }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Mobile / Tablet Single Card */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="relative p-8"
              style={{
                background: "linear-gradient(135deg, #1A1508, #222210)",
                border: "1px solid rgba(212,175,55,0.4)",
              }}
            >
              <div className="mb-6"><Quote size={32} color="rgba(212,175,55,0.3)" /></div>
              <div className="mb-4"><StarRating count={testimonials[current].rating} /></div>
              <p className="mb-6" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", lineHeight: 1.85, fontStyle: "italic" }}>
                "{testimonials[current].text}"
              </p>
              <div className="inline-block px-3 py-1 mb-5 text-xs uppercase tracking-widest" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)", color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
                {testimonials[current].course}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #8B6914)", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "#080808" }}>
                  {testimonials[current].avatar}
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF" }}>{testimonials[current].name}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>{testimonials[current].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <motion.button
            onClick={prev}
            className="w-12 h-12 flex items-center justify-center cursor-pointer"
            style={{ border: "1px solid rgba(212,175,55,0.3)", color: "#D4AF37", background: "rgba(0,0,0,0)" }}
            whileHover={{ background: "rgba(212,175,55,0.1)", borderColor: "#D4AF37", scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft size={20} />
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="transition-all duration-300 cursor-pointer"
                style={{
                  width: current === i ? "24px" : "8px",
                  height: "8px",
                  borderRadius: current === i ? "4px" : "50%",
                  background: current === i ? "#D4AF37" : "rgba(212,175,55,0.3)",
                }}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            className="w-12 h-12 flex items-center justify-center cursor-pointer"
            style={{ border: "1px solid rgba(212,175,55,0.3)", color: "#D4AF37", background: "rgba(0,0,0,0)" }}
            whileHover={{ background: "rgba(212,175,55,0.1)", borderColor: "#D4AF37", scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}