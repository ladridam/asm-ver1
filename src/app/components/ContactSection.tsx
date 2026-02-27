import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const courses = [
  "Classical Piano",
  "Acoustic Guitar",
  "Vocal Performance",
  "Jazz Saxophone",
  "Drums & Percussion",
  "Orchestral Strings",
];

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    experience: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(212,175,55,0.2)",
    color: "#FFFFFF",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9rem",
    padding: "14px 16px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.3s",
  };

  const labelStyle = {
    color: "rgba(255,255,255,0.6)",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.75rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    marginBottom: "6px",
    display: "block",
  };

  return (
    <section id="contact" style={{ background: "#0D0D0D", padding: "8rem 0", position: "relative", overflow: "hidden" }}>
      {/* Decorative lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.3), transparent)" }}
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
            <span className="uppercase text-xs tracking-[0.3em]" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
              Join Us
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
            Begin Your{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Musical Journey</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", lineHeight: 1.8, fontSize: "0.9rem" }}
          >
            Ready to unlock your musical potential? Fill out the form and we'll get in touch within 24 hours.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", fontSize: "1.5rem", marginBottom: "1rem" }}>
                Get In Touch
              </h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", lineHeight: 1.8, fontSize: "0.9rem" }}>
                Whether you're a complete beginner or an experienced musician looking to refine your craft, 
                we have the perfect program for you. Our admissions team is here to guide you.
              </p>
            </div>

            {[
              { icon: Mail, label: "Email Us", value: "admissions@aadonschoolofmusic.com" },
              { icon: Phone, label: "Call Us", value: "+91 " },
              { icon: MapPin, label: "Visit Us", value: "Address here" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <div
                  className="w-12 h-12 flex-shrink-0 flex items-center justify-center"
                  style={{
                    border: "1px solid rgba(212,175,55,0.3)",
                    background: "rgba(212,175,55,0.05)",
                  }}
                >
                  <Icon size={18} color="#D4AF37" />
                </div>
                <div>
                  <div style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "4px" }}>
                    {label}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>
                    {value}
                  </div>
                </div>
              </div>
            ))}

            {/* Opening hours */}
            <div
              className="p-6"
              style={{ border: "1px solid rgba(212,175,55,0.15)", background: "rgba(212,175,55,0.03)" }}
            >
              <h4 style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37", fontSize: "1rem", marginBottom: "12px" }}>
                Studio Hours
              </h4>
              {[
                { day: "Mon–Fri", time: "9:00 AM – 9:00 PM" },
                { day: "Saturday", time: "9:00 AM – 6:00 PM" },
                { day: "Sunday", time: "10:00 AM – 4:00 PM" },
              ].map(({ day, time }) => (
                <div key={day} className="flex justify-between mb-2">
                  <span style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{day}</span>
                  <span style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
            style={{
              background: "#111111",
              border: "1px solid rgba(212,175,55,0.15)",
              padding: "2.5rem",
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                  <CheckCircle size={64} color="#D4AF37" />
                </motion.div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", fontSize: "1.8rem", marginTop: "1.5rem", marginBottom: "1rem" }}>
                  Enrollment Received!
                </h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", lineHeight: 1.8, maxWidth: "360px" }}>
                  Thank you for your interest in Aadon School of Music. Our admissions team will contact you within 24 hours to schedule your complimentary trial lesson.
                </p>
                <motion.button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-8 py-3 text-sm uppercase tracking-widest cursor-pointer"
                  style={{ border: "1px solid rgba(212,175,55,0.4)", color: "#D4AF37", background: "rgba(0,0,0,0)", fontFamily: "'Inter', sans-serif" }}
                  whileHover={{ background: "rgba(212,175,55,0.08)" }}
                >
                  Submit Another
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#D4AF37")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.2)")}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#D4AF37")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.2)")}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#D4AF37")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.2)")}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Course of Interest *</label>
                    <select
                      name="course"
                      value={form.course}
                      onChange={handleChange}
                      required
                      style={{ ...inputStyle, cursor: "pointer" }}
                      onFocus={(e) => (e.target.style.borderColor = "#D4AF37")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.2)")}
                    >
                      <option value="" style={{ background: "#111" }}>Select a course</option>
                      {courses.map((c) => (
                        <option key={c} value={c} style={{ background: "#111" }}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Experience Level</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Beginner", "Intermediate", "Advanced"].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setForm({ ...form, experience: level })}
                        className="py-3 text-sm transition-all duration-300 cursor-pointer"
                        style={{
                          border: form.experience === level ? "1px solid #D4AF37" : "1px solid rgba(212,175,55,0.2)",
                          background: form.experience === level ? "rgba(212,175,55,0.1)" : "transparent",
                          color: form.experience === level ? "#D4AF37" : "rgba(255,255,255,0.5)",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.8rem",
                        }}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your musical goals and any questions you have..."
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "#D4AF37")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.2)")}
                  />
                </div>

                <motion.button
                  type="submit"
                  className="flex items-center justify-center gap-3 py-4 text-sm uppercase tracking-widest cursor-pointer mt-2"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #C9A84C)",
                    color: "#080808",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                  }}
                  whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(212,175,55,0.4)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send size={16} />
                  Submit Enrollment
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}