import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";

export default function Anthem() {
  useEffect(() => {
    document.title = "School Anthem | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="School Anthem" subtitle="Our anthem captures the spirit, pride, and purpose of Bridan Sinendet Comprehensive School." breadcrumbs={[{ label: "About", href: "/about" }, { label: "School Anthem" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-[#4a1020] to-[#6B1B2E] text-white rounded-3xl p-10 text-center shadow-2xl">
            <div className="text-[#C8960C] font-heading font-bold text-sm uppercase tracking-widest mb-2">Official School Anthem</div>
            <h2 className="font-heading font-bold text-2xl mb-8 text-white">BRIDAN SINENDET COMPREHENSIVE SCHOOL</h2>
            
            <div className="space-y-8 text-left">
              {[
                { verse: "Verse 1", lines: [
                  "Bridan Sinendet, our school so dear,",
                  "In Sinendet hills, we gather here,",
                  "With knowledge, character, and excellence bright,",
                  "We shine as Kenya's guiding light.",
                ]},
                { verse: "Chorus", lines: [
                  "Rise up, rise up, Bridan Sinendet,",
                  "Our future shines — we will not forget,",
                  "The lessons learned, the values sown,",
                  "In this school we call our home.",
                ], highlight: true },
                { verse: "Verse 2", lines: [
                  "Our teachers guide us every day,",
                  "To walk in truth and work and pray,",
                  "The CBC opens every door,",
                  "To learn and grow and strive for more.",
                ]},
                { verse: "Verse 3", lines: [
                  "In sports and arts and science too,",
                  "We give our best in all we do,",
                  "For Kenya's future starts right here,",
                  "In Bridan Sinendet, year by year.",
                ]},
                { verse: "Final Chorus", lines: [
                  "Rise up, rise up, Bridan Sinendet,",
                  "Our future shines — we will not forget,",
                  "The lessons learned, the values sown,",
                  "In this school we call our home.",
                  "We are Bridan Sinendet!",
                ], highlight: true },
              ].map((section) => (
                <div key={section.verse}>
                  <p className="text-[#C8960C] text-xs font-semibold uppercase tracking-widest mb-2">{section.verse}</p>
                  <div className={`rounded-xl p-4 ${section.highlight ? "bg-white/10" : ""}`}>
                    {section.lines.map((line, i) => (
                      <p key={i} className={`${section.highlight ? "text-white font-medium" : "text-white/85"} leading-8`}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
