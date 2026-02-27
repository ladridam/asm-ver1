import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Instagram, Twitter, Youtube } from "lucide-react";

const instructors = [
  {
    name: "Sophia Laurent",
    role: "Piano & Composition",
    specialty: "Classical & Contemporary",
    experience: "18 years",
    image: "https://images.unsplash.com/photo-1769097542113-49f995910fc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHRlYWNoZXIlMjBzdHVkZW50JTIwcGlhbm8lMjBsZXNzb258ZW58MXx8fHwxNzcxOTIxMTY2fDA&ixlib=rb-4.1.0&q=80&w=500",
    quote: "Music is the language of the soul. I help students find their voice.",
    achievements: ["Royal Conservatory Graduate", "International Piano Award Winner", "Former Symphony Performer"],
    socials: { instagram: "#", twitter: "#", youtube: "#" },
  },
  {
    name: "Marcus Webb",
    role: "Guitar & Jazz",
    specialty: "Jazz, Blues & Rock",
    experience: "14 years",
    image: "https://images.unsplash.com/photo-1763336321400-6663e80cd99b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXhvcGhvbmUlMjBqYXp6JTIwbXVzaWNpYW4lMjBwZXJmb3JtZXJ8ZW58MXx8fHwxNzcxOTIxMTY3fDA&ixlib=rb-4.1.0&q=80&w=500",
    quote: "Every chord tells a story. I teach students to write their own.",
    achievements: ["Berklee School of Music Alumni", "Grammy-nominated producer", "100+ recordings"],
    socials: { instagram: "#", twitter: "#", youtube: "#" },
  },
  {
    name: "Elena Vasquez",
    role: "Vocals & Performance",
    specialty: "Opera, Pop & R&B",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1763759781507-afd710276592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwdm9jYWwlMjBwZXJmb3JtYW5jZSUyMHN0YWdlfGVufDF8fHx8MTc3MTkyMTE3MHww&ixlib=rb-4.1.0&q=80&w=500",
    quote: "Confidence on stage is crafted, not born. I build fearless performers.",
    achievements: ["European Vocal Champion", "Broadway vocalist", "Master of Music - Juilliard"],
    socials: { instagram: "#", twitter: "#", youtube: "#" },
  },
];

function InstructorCard({ instructor, index }: { instructor: typeof instructors[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="group relative overflow-hidden"
      style={{
        background: "#141414",
        border: "1px solid rgba(212,175,55,0.1)",
      }}
      whileHover={{ borderColor: "rgba(212,175,55,0.4)" }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "300px" }}>
        <img
          src={instructor.image}
          alt={instructor.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ filter: "brightness(0.7) grayscale(20%)" }}
        />
        {/* Gold gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.3) 60%, transparent 100%)",
          }}
        />
        {/* Gold shimmer on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.15), transparent 60%)" }}
        />

        {/* Social icons - appear on hover */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {[Instagram, Twitter, Youtube].map((Icon, i) => (
            <motion.a
              key={i}
              href="#"
              className="w-8 h-8 flex items-center justify-center cursor-pointer"
              style={{
                background: "rgba(212,175,55,0.9)",
                color: "#080808",
              }}
              whileHover={{ scale: 1.1, background: "#D4AF37" }}
              initial={{ x: 20, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.2 + i * 0.1 + 0.6 }}
            >
              <Icon size={14} />
            </motion.a>
          ))}
        </div>

        {/* Experience badge */}
        <div
          className="absolute top-4 left-4 px-3 py-1"
          style={{
            background: "rgba(8,8,8,0.8)",
            border: "1px solid rgba(212,175,55,0.4)",
          }}
        >
          <span style={{ color: "#D4AF37", fontSize: "0.7rem", fontFamily: "'Inter', sans-serif", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {instructor.experience} exp.
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div
          className="h-px w-10 mb-4"
          style={{ background: "#D4AF37" }}
        />
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#FFFFFF",
            fontSize: "1.25rem",
            lineHeight: 1.2,
            marginBottom: "4px",
          }}
        >
          {instructor.name}
        </h3>
        <p
          style={{
            color: "#D4AF37",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          {instructor.role}
        </p>

        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.85rem",
            lineHeight: 1.7,
            fontStyle: "italic",
            marginBottom: "16px",
          }}
        >
          "{instructor.quote}"
        </p>

        <div className="flex flex-col gap-1.5">
          {instructor.achievements.map((ach) => (
            <div key={ach} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "#D4AF37" }} />
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.78rem", fontFamily: "'Inter', sans-serif" }}>
                {ach}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function InstructorsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="instructors" style={{ background: "#0D0D0D", padding: "8rem 0" }}>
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
              Meet the Masters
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
            Our World-Class{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Instructors</span>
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
            Learn from performers, composers, and educators who bring real-world mastery to every lesson.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor, i) => (
            <InstructorCard key={instructor.name} instructor={instructor} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}