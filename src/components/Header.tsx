import React, { useState, useEffect } from "react";
import { useAppNavigation } from "./Router";
import { LOCALIZED_TEXTS } from "../translations";
import { Menu, X, Phone, Clock, MapPin, Sparkles, Dog } from "lucide-react";

export const Header: React.FC = () => {
  const { currentPage, navigate, language, setLanguage } = useAppNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = LOCALIZED_TEXTS[language];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "tr" : "en");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFCF6] border-b-4 border-charcoal py-2 shadow-md"
          : "bg-[#FFFCF6]/90 backdrop-blur-md border-b-3 border-charcoal py-3.5"
      }`}
    >
      {/* Top playful information bar */}
      <div className={`max-w-7xl mx-auto px-6 hidden md:flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-charcoal/80 pb-1.5 mb-1.5 transition-all duration-300 ${
        scrolled ? "opacity-0 h-0 overflow-hidden pb-0 mb-0 border-0" : "opacity-100"
      }`}>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 bg-play-yellow/30 px-2.5 py-1 rounded-full border border-charcoal/10">
            <Clock className="w-3.5 h-3.5 text-play-orange" /> {t.openHours}
          </span>
          <span className="flex items-center gap-1.5 bg-play-mint/30 px-2.5 py-1 rounded-full border border-charcoal/10">
            <MapPin className="w-3.5 h-3.5 text-play-orange animate-bounce" /> {t.locationDesc}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 bg-play-pink/30 px-2.5 py-1 rounded-full border border-charcoal/10">
            <Phone className="w-3.5 h-3.5 text-play-orange" /> {t.phoneNum}
          </span>
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1 bg-play-yellow hover:bg-play-orange hover:text-white border-2 border-charcoal text-charcoal rounded-full text-[10px] font-black uppercase transition-all shadow-[2px_2px_0px_0px_#3D2C24] active:shadow-none active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
            title={language === "en" ? "Türkçe'ye çevir" : "Switch to English"}
          >
            <Sparkles className="w-3.5 h-3.5 text-play-orange animate-spin" />
            <span className="font-extrabold">{language === "en" ? "TR" : "EN"}</span>
          </button>
        </div>
      </div>

      <div className="w-full px-4 lg:px-8">
        <div className="flex items-center justify-between h-14 relative">
          
          {/* Playful round-bubbly Logo */}
          <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex flex-col items-center">
            <button
              onClick={() => {
                navigate("home");
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-center cursor-pointer group active:scale-95 transition-transform"
            >
              <div className="w-9 h-9 rounded-full bg-play-yellow border-2 border-charcoal flex items-center justify-center shadow-[2px_2px_0px_0px_#3D2C24] group-hover:rotate-12 transition-transform">
                <Dog className="w-5 h-5 text-charcoal" />
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="font-serif text-2xl lg:text-3xl font-black text-charcoal tracking-wide">
                  FUR & CO.
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-play-orange">
                  {t.creativeStudio}
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Left Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2 z-10">
            <button
              onClick={() => navigate("home")}
              className={`text-[11px] font-black uppercase cursor-pointer px-3 py-1.5 rounded-full transition-all border-2 ${
                currentPage === "home"
                  ? "bg-play-yellow text-charcoal border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
              }`}
            >
              {t.navHome}
            </button>
            <button
              onClick={() => navigate("about")}
              className={`text-[11px] font-black uppercase cursor-pointer px-3 py-1.5 rounded-full transition-all border-2 ${
                currentPage === "about"
                  ? "bg-play-mint text-charcoal border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
              }`}
            >
              {t.navAbout}
            </button>
            <button
              onClick={() => navigate("services")}
              className={`text-[11px] font-black uppercase cursor-pointer px-3 py-1.5 rounded-full transition-all border-2 ${
                currentPage === "services"
                  ? "bg-play-blue text-[#1E120A] border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
              }`}
            >
              {t.navServices}
            </button>
            <button
              onClick={() => navigate("furmatch-ai")}
              className={`text-[11px] font-black uppercase cursor-pointer px-3 py-1.5 rounded-full transition-all border-2 ${
                currentPage === "furmatch-ai"
                  ? "bg-play-orange text-white border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
              }`}
            >
              {t.navFurMatch}
            </button>
          </nav>

          {/* Desktop Right Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2 z-10">
            <button
              onClick={() => navigate("gallery")}
              className={`text-[11px] font-black uppercase cursor-pointer px-3 py-1.5 rounded-full transition-all border-2 ${
                currentPage === "gallery"
                  ? "bg-play-pink text-charcoal border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
              }`}
            >
              {t.navGallery}
            </button>
            <button
              onClick={() => navigate("testimonials")}
              className={`text-[11px] font-black uppercase cursor-pointer px-3 py-1.5 rounded-full transition-all border-2 ${
                currentPage === "testimonials"
                  ? "bg-play-mint text-charcoal border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
              }`}
            >
              {t.navTestimonials}
            </button>
            <button
              onClick={() => navigate("contact")}
              className={`text-[11px] font-black uppercase cursor-pointer px-3 py-1.5 rounded-full transition-all border-2 ${
                currentPage === "contact"
                  ? "bg-play-yellow text-charcoal border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
              }`}
            >
              {t.navContact}
            </button>
            <button
              onClick={() => navigate("booking")}
              className={`text-[11px] font-black uppercase cursor-pointer px-4 py-2 rounded-full transition-all border-2 active:translate-y-0.5 ${
                currentPage === "booking"
                  ? "bg-play-orange text-white border-charcoal shadow-[2px_2px_0px_0px_#3D2C24]"
                  : "bg-play-orange text-white border-charcoal shadow-[4px_4px_0px_0px_#3D2C24] hover:shadow-[2px_2px_0px_0px_#3D2C24] hover:translate-x-[2px] hover:translate-y-[2px]"
              }`}
            >
              {t.navBookNow}
            </button>
          </nav>

          {/* Mobile Menu Trigger & Mini-Toggle */}
          <div className="lg:hidden flex items-center gap-2.5 ml-auto">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 bg-play-yellow border-2 border-charcoal text-charcoal rounded-full text-[10px] font-black uppercase shadow-[2px_2px_0px_0px_#3D2C24]"
            >
              <Sparkles className="w-3 h-3 text-play-orange animate-spin" />
              <span>{language === "en" ? "TR" : "EN"}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full border-2 border-charcoal bg-play-yellow text-charcoal cursor-pointer shadow-[2px_2px_0px_0px_#3D2C24] active:translate-y-0.5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-[84px] left-0 right-0 bg-[#FFFCF6] border-b-4 border-charcoal p-6 space-y-4 shadow-xl z-50 overflow-y-auto max-h-[calc(100vh-100px)]">
          <div className="flex flex-col space-y-2.5">
            {[
              { id: "home", label: `${t.navHome}`, color: "bg-play-yellow" },
              { id: "about", label: `${t.navAbout}`, color: "bg-play-mint" },
              { id: "services", label: `${t.navServices}`, color: "bg-play-blue" },
              { id: "furmatch-ai", label: `${t.navFurMatch}`, color: "bg-play-orange text-white" },
              { id: "gallery", label: `${t.navGallery}`, color: "bg-play-pink" },
              { id: "testimonials", label: `${t.navTestimonials}`, color: "bg-play-mint" },
              { id: "contact", label: `${t.navContact}`, color: "bg-play-yellow" },
            ].map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.id as any);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left py-2.5 px-4 font-serif text-lg tracking-wider border-2 rounded-xl transition-all ${
                    isActive
                      ? `${item.color} border-charcoal shadow-[3px_3px_0px_0px_#3D2C24] font-fold font-black`
                      : "text-charcoal border-transparent hover:border-charcoal hover:bg-play-sand"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-4 border-t-2 border-charcoal/20">
            <button
              onClick={() => {
                navigate("booking");
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-3.5 bg-play-orange text-white border-2 border-charcoal shadow-[4px_4px_0px_0px_#3D2C24] uppercase tracking-widest text-xs font-black rounded-full"
            >
              {t.navBookNow}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
