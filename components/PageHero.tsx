import { motion } from "framer-motion";
import { Link } from "wouter";
import { FaHome, FaChevronRight } from "react-icons/fa";
import photo1 from "@assets/1761229224145_1780939187731.jpg";
import photo2 from "@assets/1761229239120_1780939187731.jpg";
import photo3 from "@assets/1761229244361_1780939187731.jpg";

const schoolPhotos = [photo1, photo2, photo3];

function pickPhoto(title: string): string {
  let hash = 0;
  for (let i = 0; i < title.length; i++) hash = (hash * 31 + title.charCodeAt(i)) >>> 0;
  return schoolPhotos[hash % schoolPhotos.length];
}

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  image?: string;
  align?: "left" | "center";
}

export default function PageHero({ title, subtitle, breadcrumbs, image, align = "left" }: PageHeroProps) {
  const bgImage = image ?? pickPhoto(title);
  const isCenter = align === "center";

  return (
    <div className="relative text-white overflow-hidden" style={{ minHeight: "clamp(260px, 38vw, 420px)" }}>
      {/* Background photo — Ken Burns subtle zoom */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 8, ease: "easeOut" }}
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      />

      {/* Layer 1 — deep maroon dark vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(20,7,12,0.78) 0%, rgba(107,27,46,0.62) 45%, rgba(20,7,12,0.88) 100%)",
        }}
      />

      {/* Layer 2 — side color cast for Photoshop-like depth */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(110deg, rgba(107,27,46,0.52) 0%, transparent 55%, rgba(200,150,12,0.16) 100%)",
        }}
      />

      {/* Layer 3 — subtle noise grain */}
      <div
        className="absolute inset-0 z-[3] opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "100px",
        }}
      />

      {/* Gold bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px] z-[5]"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, #C8960C 25%, #C8960C 75%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div
        className={`container mx-auto px-4 sm:px-6 lg:px-8 relative z-[10] flex flex-col justify-center h-full py-16 sm:py-20 md:py-24 ${isCenter ? "items-center text-center" : ""}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`max-w-3xl ${isCenter ? "mx-auto" : ""}`}
        >
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-white/60 mb-4 flex-wrap">
              <Link href="/" className="flex items-center gap-1 hover:text-[#C8960C] transition-colors">
                <FaHome size={11} />
                <span>Home</span>
              </Link>
              {breadcrumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <FaChevronRight size={9} className="opacity-50" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-[#C8960C] transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/90 font-medium">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          {/* Gold accent rule */}
          <motion.div
            className="mb-4 h-0.5 w-12 rounded-full bg-[#C8960C]"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          />

          <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-3 leading-tight drop-shadow-2xl">
            {title}
          </h1>

          {subtitle && (
            <p className="text-base sm:text-lg text-white/78 max-w-2xl leading-relaxed drop-shadow">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
