import "../styles/fonts.css";
import { NavBar } from "./components/NavBar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { CoursesSection } from "./components/CoursesSection";
import { StatsSection } from "./components/StatsSection";
import { InstructorsSection } from "./components/InstructorsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      style={{
        background: "#080808",
        minHeight: "100vh",
        overflowX: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Custom global styles for this page */}
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #080808; }
        ::selection {
          background: rgba(212, 175, 55, 0.3);
          color: #ffffff;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #080808;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.4);
          border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #D4AF37;
        }
        input::placeholder,
        textarea::placeholder {
          color: rgba(255, 255, 255, 0.25) !important;
        }
        select option {
          background: #111111;
          color: #ffffff;
        }
      `}</style>

      <NavBar />
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <StatsSection />
      <InstructorsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
