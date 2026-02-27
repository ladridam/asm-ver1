import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, Users, BookOpen, Star } from "lucide-react";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1769097542113-49f995910fc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHRlYWNoZXIlMjBzdHVkZW50JTIwcGlhbm8lMjBsZXNzb258ZW58MXx8fHwxNzcxOTIxMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080";

const features = [
  {
    icon: Award,
    title: "Award-Winning Faculty",
    desc: "Our instructors are world-class performers and educators with decades of experience.",
  },
  {
    icon: BookOpen,
    title: "Structured Curriculum",
    desc: "Carefully designed programs from beginner to professional concert-level performance.",
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    desc: "Personalized attention in intimate settings ensures every student thrives.",
  },
  {
    icon: Star,
    title: "Proven Excellence",
    desc: "Over 10 years of nurturing talent — from young students to aspiring professionals.",
  },
];

function FeatureCard({ icon: Icon, title, desc, index }: { icon: any; title: string; desc: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex gap-4 group"
    >
      <div
        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{
          background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))",
          border: "1px solid rgba(212,175,55,0.3)",
        }}
      >
        <Icon size={20} color="#D4AF37" />
      </div>
      <div>
        <h4
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#FFFFFF",
            fontSize: "1rem",
            marginBottom: "0.3rem",
          }}
        >
          {title}
        </h4>
        <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", lineHeight: 1.75 }}>
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

export function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" style={{ background: "#0D0D0D", padding: "8rem 0" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            {/* Golden border frame */}
            <div
              className="absolute -top-4 -left-4 w-full h-full"
              style={{ border: "2px solid rgba(212,175,55,0.3)", zIndex: 0 }}
            />
            <div className="relative overflow-hidden" style={{ zIndex: 1 }}>
              <img
                src={ABOUT_IMAGE}
                alt="Piano lesson"
                className="w-full object-cover"
                style={{ height: "520px", filter: "brightness(0.9)" }}
              />
              {/* Gold overlay on hover */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top right, rgba(212,175,55,0.15), transparent)",
                }}
              />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 px-6 py-5"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #C9A84C)",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "2.2rem",
                  fontWeight: 700,
                  color: "#080808",
                  lineHeight: 1,
                }}
              >
                10+
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.7rem",
                  color: "rgba(8,8,8,0.7)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}
              >
                Years of Excellence
              </div>
            </motion.div>
          </motion.div>

          {/* Text Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-10" style={{ background: "#D4AF37" }} />
              <span
                className="uppercase text-xs tracking-[0.3em]"
                style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}
              >
                Our Story
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.15,
                marginBottom: "1.5rem",
              }}
            >
              Nurturing Musical
              <br />
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Genius Since 2014</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-10"
              style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1.85,
                fontSize: "0.9rem",
              }}
            >
              Aadon School of Music was founded with a singular vision: to provide transformative 
              music education that blends technical mastery with artistic expression. Our world-class 
              faculty has guided hundreds of students — from curious beginners to competition-winning 
              performers — on their unique musical journeys.
            </motion.p>

            <div className="flex flex-col gap-7">
              {features.map((feature, i) => (
                <FeatureCard key={feature.title} {...feature} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}