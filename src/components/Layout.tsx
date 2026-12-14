import { Breadcrumbs } from "./Articles";
import { ReactNode, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";
import PortfolioChatbot from "./PortfolioChatbot";

const Layout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();

  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.key]);

  return (
    <div className="min-h-screen bg-background mesh-bg">
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        {location.pathname !== "/" && (
          <div className="absolute inset-x-0 top-[5.5rem] z-10 container mx-auto px-4 sm:px-6">
            <Breadcrumbs />
          </div>
        )}
        {children}
      </main>
      <Footer />
      <PortfolioChatbot />
      <a
        href="https://wa.me/923066592403"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-black/20 hover:scale-105 transition-transform"
      >
        <MessageCircle size={22} />
      </a>
    </div>
  );
};

export default Layout;
