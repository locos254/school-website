import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaChevronDown, FaPhone, FaEnvelope } from "react-icons/fa";
import SchoolLogo from "./SchoolLogo";

const navItems = [
  {
    label: "About",
    items: [
      { label: "About Us", href: "/about" },
      { label: "School History", href: "/history" },
      { label: "Vision & Mission", href: "/about#vision" },
      { label: "Leadership", href: "/leadership" },
      { label: "School Anthem", href: "/anthem" },
    ],
  },
  {
    label: "Academics",
    items: [
      { label: "Academic Programs", href: "/academics" },
      { label: "CBC Curriculum", href: "/cbc" },
      { label: "Junior School", href: "/junior-school" },
      { label: "Senior School", href: "/senior-school" },
      { label: "Departments", href: "/departments" },
      { label: "ICT & Innovation", href: "/ict" },
    ],
  },
  {
    label: "Admissions",
    items: [
      { label: "Admissions", href: "/admissions" },
      { label: "School Fees", href: "/fees" },
      { label: "FAQs", href: "/faqs" },
      { label: "Downloads", href: "/downloads" },
    ],
  },
  {
    label: "Student Life",
    items: [
      { label: "Student Life", href: "/student-life" },
      { label: "Sports & Games", href: "/sports" },
      { label: "Clubs & Societies", href: "/clubs" },
      { label: "Library", href: "/library" },
      { label: "Health Department", href: "/health" },
      { label: "Guidance & Counselling", href: "/guidance" },
    ],
  },
  {
    label: "Community",
    items: [
      { label: "Achievements & Awards", href: "/achievements" },
      { label: "Alumni", href: "/alumni" },
      { label: "Community Outreach", href: "/community" },
      { label: "School Projects", href: "/projects" },
      { label: "Parents Info", href: "/parents" },
    ],
  },
  {
    label: "Media",
    items: [
      { label: "News", href: "/news" },
      { label: "Events", href: "/events" },
      { label: "Gallery", href: "/gallery" },
      { label: "School Calendar", href: "/calendar" },
      { label: "Downloads", href: "/downloads" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  const isHome = location === "/" || location === "";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-[#6B1B2E]/10"
          : "bg-transparent"
      }`}
      style={{ top: "36px" }}
    >
      {/* Top bar */}
      <div className={`hidden md:block transition-all duration-300 ${scrolled ? "hidden" : ""}`}>
        <div
          className="bg-[#4a1020]/90 text-white/80 text-xs py-1.5"
          style={{ display: scrolled ? "none" : undefined }}
        />
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" data-testid="link-home-logo">
            <SchoolLogo size={44} showText className={`transition-colors duration-300 ${scrolled ? "" : "[&_span]:text-white"}`} />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    scrolled || !isHome
                      ? "text-gray-700 hover:text-[#6B1B2E] hover:bg-[#6B1B2E]/5"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                  <FaChevronDown
                    size={10}
                    className={`transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 min-w-[200px] z-50"
                    >
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          data-testid={`link-nav-${sub.label.toLowerCase().replace(/\s+/g, "-")}`}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#6B1B2E]/5 hover:text-[#6B1B2E] transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 bg-[#C8960C] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#a87a0a] transition-colors"
              data-testid="link-contact-cta"
            >
              Contact Us
            </Link>
            <Link
              href="/admissions"
              className="hidden md:inline-flex items-center gap-2 bg-[#6B1B2E] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#4a1020] transition-colors"
              data-testid="link-apply-cta"
            >
              Apply Now
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg ${scrolled ? "text-[#6B1B2E]" : "text-white"}`}
              data-testid="button-mobile-menu"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="container mx-auto px-4 py-4 space-y-2 max-h-[70vh] overflow-y-auto">
              {navItems.map((item) => (
                <div key={item.label}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-gray-800 font-semibold text-sm"
                  >
                    {item.label}
                    <FaChevronDown
                      size={12}
                      className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden pl-4"
                      >
                        {item.items.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-3 py-2 text-sm text-gray-600 hover:text-[#6B1B2E]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="pt-4 border-t flex gap-3">
                <Link href="/admissions" className="flex-1 text-center bg-[#6B1B2E] text-white py-2.5 rounded-lg text-sm font-semibold">
                  Apply Now
                </Link>
                <Link href="/contact" className="flex-1 text-center bg-[#C8960C] text-white py-2.5 rounded-lg text-sm font-semibold">
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
