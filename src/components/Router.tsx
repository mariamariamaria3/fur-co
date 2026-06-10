import React, { createContext, useContext, useState, useEffect } from "react";
import { PageId, NavigationItem } from "../types";

interface NavigationContextType {
  currentPage: PageId;
  navigate: (page: PageId, extraState?: any) => void;
  bookingPreFill: any;
  setBookingPreFill: (data: any) => void;
  language: "en" | "tr";
  setLanguage: (lang: "en" | "tr") => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NAV_ITEMS: NavigationItem[] = [
  { id: "home", label: "Home", path: "/" },
  { id: "about", label: "About Us", path: "/about" },
  { id: "services", label: "Services", path: "/services" },
  { id: "furmatch-ai", label: "FurMatch AI™", path: "/furmatch-ai" },
  { id: "gallery", label: "Gallery", path: "/gallery" },
  { id: "testimonials", label: "Testimonials", path: "/testimonials" },
  { id: "booking", label: "Book Appointment", path: "/booking" },
  { id: "contact", label: "Contact & Location", path: "/contact" },
];

function getPageFromPath(path: string): PageId {
  const cleanPath = path.split("?")[0].replace(/\/$/, "");
  
  if (cleanPath === "" || cleanPath === "/") return "home";
  if (cleanPath.includes("/about")) return "about";
  if (cleanPath.includes("/services")) return "services";
  if (cleanPath.includes("/furmatch-ai")) return "furmatch-ai";
  if (cleanPath.includes("/gallery")) return "gallery";
  if (cleanPath.includes("/testimonials")) return "testimonials";
  if (cleanPath.includes("/booking")) return "booking";
  if (cleanPath.includes("/contact")) return "contact";
  
  return "home";
}

function getPathFromPage(page: PageId): string {
  const item = NAV_ITEMS.find((nav) => nav.id === page);
  return item ? item.path : "/";
}

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    return getPageFromPath(window.location.pathname);
  });
  const [bookingPreFill, setBookingPreFill] = useState<any>(null);
  const [language, setLanguageState] = useState<"en" | "tr">(() => {
    const saved = localStorage.getItem("fur_co_lang");
    return (saved === "tr" || saved === "en") ? saved : "en";
  });

  const setLanguage = (lang: "en" | "tr") => {
    setLanguageState(lang);
    localStorage.setItem("fur_co_lang", lang);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const navigate = (page: PageId, extraState?: any) => {
    const newPath = getPathFromPage(page);
    if (window.location.pathname !== newPath) {
      window.history.pushState(null, "", newPath);
    }
    setCurrentPage(page);
    if (extraState) {
      setBookingPreFill(extraState);
    }
    // Scroll to top of the page on navigating
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigate, bookingPreFill, setBookingPreFill, language, setLanguage }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useAppNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useAppNavigation must be used within a NavigationProvider");
  }
  return context;
};

export const Link: React.FC<{
  to: PageId;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ to, children, className, onClick }) => {
  const { navigate } = useAppNavigation();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) onClick();
    navigate(to);
  };

  const path = getPathFromPage(to);

  return (
    <a href={path} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};
