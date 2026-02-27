import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Clock, Users, ChevronRight } from "lucide-react";

const GUITAR_IMG = "https://images.unsplash.com/photo-1589946477793-c327bb10f47e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWl0YXIlMjBhY291c3RpYyUyMG11c2ljJTIwY291cnNlJTIwYmVnaW5uZXJ8ZW58MXx8fHwxNzcxOTIxMTcwfDA&ixlib=rb-4.1.0&q=80&w=600";
const VOCAL_IMG = "https://images.unsplash.com/photo-1763759781507-afd710276592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwdm9jYWwlMjBwZXJmb3JtYW5jZSUyMHN0YWdlfGVufDF8fHx8MTc3MTkyMTE3MHww&ixlib=rb-4.1.0&q=80&w=600";
const SAX_IMG = "https://images.unsplash.com/photo-1763336321400-6663e80cd99b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXhvcGhvbmUlMjBqYXp6JTIwbXVzaWNpYW4lMjBwZXJmb3JtZXJ8ZW58MXx8fHwxNzcxOTIxMTY3fDA&ixlib=rb-4.1.0&q=80&w=600";
const DRUMS_IMG = "https://images.unsplash.com/photo-1620726990445-2e7784a37d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcnVtcyUyMHBlcmN1c3Npb24lMjBtdXNpYyUyMHN0dWRpb3xlbnwxfHx8fDE3NzE5MjExNzF8MA&ixlib=rb-4.1.0&q=80&w=600";
const PIANO_IMG = "https://images.unsplash.com/photo-1648957170494-b9edcd5e3ae7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHNjaG9vbCUyMGVsZWdhbnQlMjBncmFuZCUyMHBpYW5vfGVufDF8fHx8MTc3MTkyMTE2Mnww&ixlib=rb-4.1.0&q=80&w=600";
const VIOLIN_IMG = "https://images.unsplash.com/photo-1730098482564-259a89064e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtdXNpYyUyMGNvbmR1Y3RvciUyMG9yY2hlc3RyYXxlbnwxfHx8fDE3NzE5MjExNzB8MA&ixlib=rb-4.1.0&q=80&w=600";

const courses = [
  {
    id: 1,
    image: PIANO_IMG,
    title: "Classical Piano",
    category: "Keyboard",
    level: "All Levels",
    duration: "45 min / session",
    students: "120+ enrolled",
    description: "Master the piano from fundamentals to advanced concerto performance with personalized coaching.",
    price: "₹X/mo",
    tag: "Most Popular",
  },
  {
    id: 2,
    image: GUITAR_IMG,
    title: "Acoustic Guitar",
    category: "String",
    level: "Beginner–Intermediate",
    duration: "45 min / session",
    students: "95+ enrolled",
    description: "From fingerpicking to strumming, learn the timeless acoustic guitar in a structured, fun environment.",
    price: "₹X/mo",
    tag: null,
  },
  {
    id: 3,
    image: VOCAL_IMG,
    title: "Vocal Performance",
    category: "Voice",
    level: "Beginner–Advanced",
    duration: "60 min / session",
    students: "80+ enrolled",
    description: "Develop your voice with breath control, range expansion, and performance confidence.",
    price: "₹X/mo",
    tag: "New",
  },
  {
    id: 4,
    image: SAX_IMG,
    title: "Jazz Saxophone",
    category: "Wind",
    level: "Intermediate–Advanced",
    duration: "50 min / session",
    students: "45+ enrolled",
    description: "Explore jazz improvisation, scales, and ensemble play — the coolest instrument in the orchestra.",
    price: "₹X/mo",
    tag: null,
  },
  {
    id: 5,
    image: DRUMS_IMG,
    title: "Drums & Percussion",
    category: "Percussion",
    level: "All Levels",
    duration: "45 min / session",
    students: "70+ enrolled",
    description: "Build rhythm, coordination, and groove with one of our high-energy drum kit specialists.",
    price: "₹X/mo",
    tag: null,
  },
  {
    id: 6,
    image: VIOLIN_IMG,
    title: "Orchestral Strings",
    category: "String",
    level: "All Levels",
    duration: "60 min / session",
    students: "55+ enrolled",
    description: "Violin, viola, and cello — master classical technique in our comprehensive strings program.",
    price: "₹X/mo",
    tag: "Premium",
  },
];

function CourseCard({ course, index }: { course: typeof courses[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="group relative overflow-hidden flex flex-col cursor-pointer"
      style={{
        background: "#161616",
        border: "1px solid rgba(212,175,55,0.1)",
        transition: "border-color 0.4s, transform 0.4s",
      }}
      whileHover={{
        y: -8,
        borderColor: "rgba(212,175,55,0.5)",
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          style={{ filter: "brightness(0.75)" }}
        />
        {/* Gold shimmer overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.2), transparent)" }}
        />
        {/* Category tag */}
        <div
          className="absolute top-4 left-4 px-3 py-1 text-xs uppercase tracking-widest"
          style={{
            background: "rgba(8,8,8,0.7)",
            border: "1px solid rgba(212,175,55,0.4)",
            color: "#D4AF37",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {course.category}
        </div>
        {/* Special tag */}
        {course.tag && (
          <div
            className="absolute top-4 right-4 px-3 py-1 text-xs uppercase tracking-widest"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #C9A84C)",
              color: "#080808",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
            }}
          >
            {course.tag}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between mb-3">
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#FFFFFF",
              fontSize: "1.25rem",
              lineHeight: 1.3,
            }}
          >
            {course.title}
          </h3>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#D4AF37",
              fontSize: "1.1rem",
              fontWeight: 700,
              whiteSpace: "nowrap",
              marginLeft: "8px",
            }}
          >
            {course.price}
          </span>
        </div>

        <p
          className="mb-5 flex-1"
          style={{
            color: "rgba(255,255,255,0.5)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.875rem",
            lineHeight: 1.7,
          }}
        >
          {course.description}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex items-center gap-1.5">
            <Clock size={13} color="#D4AF37" />
            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem", fontFamily: "'Inter', sans-serif" }}>
              {course.duration}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users size={13} color="#D4AF37" />
            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem", fontFamily: "'Inter', sans-serif" }}>
              {course.students}
            </span>
          </div>
        </div>

        {/* Level indicator */}
        <div
          className="h-px w-full mb-5"
          style={{ background: "rgba(212,175,55,0.15)" }}
        />

        <motion.button
          className="flex items-center justify-between group/btn cursor-pointer"
          whileHover={{ x: 4 }}
        >
          <span
            style={{
              color: "#D4AF37",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Enroll Now
          </span>
          <ChevronRight size={16} color="#D4AF37" />
        </motion.button>
      </div>
    </motion.div>
  );
}

export function CoursesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="courses" style={{ background: "#0A0A0A", padding: "8rem 0" }}>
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
              Our Programs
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
              lineHeight: 1.15,
            }}
          >
            Explore Our Music{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Courses</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 max-w-xl mx-auto"
            style={{
              color: "rgba(255,255,255,0.5)",
              fontFamily: "'Inter', sans-serif",
              lineHeight: 1.8,
              fontSize: "0.9rem",
            }}
          >
            Tailored programs for every stage of your musical journey — from first notes to concert halls.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-12 py-4 uppercase tracking-widest text-sm cursor-pointer"
            style={{
              border: "1px solid rgba(212,175,55,0.5)",
              color: "#D4AF37",
              background: "rgba(0,0,0,0)",
              fontFamily: "'Inter', sans-serif",
            }}
            whileHover={{
              background: "rgba(212,175,55,0.08)",
              borderColor: "#D4AF37",
              scale: 1.03,
            }}
            whileTap={{ scale: 0.97 }}
          >
            View All Courses
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}