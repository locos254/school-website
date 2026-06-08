import AnnouncementTicker from "./AnnouncementTicker";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <AnnouncementTicker />
      <Navbar />
      <main className="flex-1 pt-[calc(36px+5rem)]">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
