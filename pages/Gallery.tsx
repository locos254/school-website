import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { useListGallery } from "@workspace/api-client-react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import photo1 from "@assets/1761229224145_1780939187731.jpg";
import photo2 from "@assets/1761229239120_1780939187731.jpg";
import photo3 from "@assets/1761229244361_1780939187731.jpg";

const categories = ["all", "student-life", "events", "academics", "sports", "facilities"];

const schoolPhotos = [
  { id: -1, title: "Students on School Grounds", imageUrl: photo1, category: "student-life", description: "Bridan Sinendet learners enjoying time on the school grounds" },
  { id: -2, title: "Senior Students Group", imageUrl: photo2, category: "student-life", description: "Senior school learners gathered together" },
  { id: -3, title: "Students Cultural Day", imageUrl: photo3, category: "events", description: "Female learners during a school event" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { data: galleryItems } = useListGallery();

  useEffect(() => {
    document.title = "Gallery | Bridan Sinendet Comprehensive School";
  }, []);

  const allItems = [
    ...schoolPhotos,
    ...(galleryItems ?? []).filter((g) => !g.imageUrl.startsWith("/school-photos")),
  ];

  const filtered = allItems.filter((item) => activeCategory === "all" || item.category === activeCategory);

  const openLightbox = (i: number) => setLightboxIdx(i);
  const closeLightbox = () => setLightboxIdx(null);
  const prev = () => setLightboxIdx((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  const next = () => setLightboxIdx((i) => (i !== null ? (i + 1) % filtered.length : null));

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div>
      <PageHero title="Photo Gallery" subtitle="Moments captured from the vibrant life of Bridan Sinendet Comprehensive School." breadcrumbs={[{ label: "Gallery" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                data-testid={`button-gallery-cat-${cat}`}
                className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                  activeCategory === cat ? "bg-[#6B1B2E] text-white" : "bg-gray-100 text-gray-700 hover:bg-[#6B1B2E]/10"
                }`}>
                {cat === "student-life" ? "Student Life" : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-xl cursor-pointer aspect-square"
                onClick={() => openLightbox(i)}
                data-testid={`img-gallery-${item.id}`}
              >
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a10]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <div>
                    <p className="text-white font-semibold text-sm leading-tight">{item.title}</p>
                    <p className="text-white/70 text-xs capitalize">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-5 right-5 text-white hover:text-[#C8960C] transition-colors z-10" data-testid="button-lightbox-close"><FaTimes size={24} /></button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-5 text-white hover:text-[#C8960C] transition-colors z-10" data-testid="button-lightbox-prev"><FaChevronLeft size={24} /></button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-5 text-white hover:text-[#C8960C] transition-colors z-10" data-testid="button-lightbox-next"><FaChevronRight size={24} /></button>
            <motion.div
              key={lightboxIdx}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] relative"
            >
              <img src={filtered[lightboxIdx].imageUrl} alt={filtered[lightboxIdx].title} className="max-w-full max-h-[75vh] rounded-xl object-contain" />
              <div className="text-center mt-3">
                <p className="text-white font-semibold">{filtered[lightboxIdx].title}</p>
                <p className="text-white/60 text-sm">{(filtered[lightboxIdx] as { description?: string }).description ?? ""}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
