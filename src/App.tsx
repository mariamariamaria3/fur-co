import React from "react";
import { NavigationProvider, useAppNavigation } from "./components/Router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { FurMatchAI } from "./pages/FurMatchAI";
import { Gallery } from "./pages/Gallery";
import { Testimonials } from "./pages/Testimonials";
import { Booking } from "./pages/Booking";
import { Contact } from "./pages/Contact";
import { motion, AnimatePresence } from "motion/react";

function MainAppContent() {
  const { currentPage } = useAppNavigation();

  const renderActivePage = () => {
    switch (currentPage) {
      case "home":
        return <Home />;
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "furmatch-ai":
        return <FurMatchAI />;
      case "gallery":
        return <Gallery />;
      case "testimonials":
        return <Testimonials />;
      case "booking":
        return <Booking />;
      case "contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      {/* Fixed Luxury Navigation Header */}
      <Header />

      {/* Main page content area with Framer Motion entry cascades */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Brand Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <MainAppContent />
    </NavigationProvider>
  );
}

