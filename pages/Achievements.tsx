import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 2000, bounce: 0 });
  const [display, setDisplay] = useState("0");
  useEffect(() => { if (inView) motionVal.set(value); }, [inView, value, motionVal]);
  useEffect(() => { spring.on("change", (v) => setDisplay(Math.floor(v).toLocaleString())); }, [spring]);
  return <span ref={ref}>{display}{suffix}</span>;
}

const awards = [
  { year: "2024", title: "National Schools Games Qualifier", category: "Sports", desc: "Boys football team qualifies for national games after winning the Rift Valley regional championship." },
  { year: "2023", title: "County Drama Gold Award", category: "Arts", desc: "Drama Club wins gold at the Nakuru County Cultural Festival with their original production 'Roots and Wings'." },
  { year: "2023", title: "Science Congress Champions", category: "STEM", desc: "STEM Club wins Nakuru County Science Congress for the second consecutive year with a water purification project." },
  { year: "2023", title: "Top CBC School — Nakuru County", category: "Academics", desc: "Recognized as one of the top-performing CBC schools in Nakuru County with 87% Exceeds Expectation rate." },
  { year: "2022", title: "Science Congress Champions", category: "STEM", desc: "First Science Congress victory, beginning a dominant run in county science competitions." },
  { year: "2022", title: "Best School Garden", category: "Environment", desc: "Njoro Sub-County Best School Garden award for the Young Farmers Club's model farm and greenhouse." },
  { year: "2022", title: "County Athletics Medals", category: "Sports", desc: "Five individual athletics medals at the Nakuru County Athletics Championships." },
  { year: "2023", title: "Sub-County Debate Champions", category: "Academics", desc: "Debate Club wins the Njoro Sub-County debate competition, advancing to county level." },
  { year: "2023", title: "Best School Magazine", category: "Journalism", desc: "'The Sinendet Voice' wins Best School Magazine award in the Nakuru County schools media competition." },
];

const categoryColors: Record<string, string> = {
  Sports: "#1a6b3e",
  Arts: "#7b1b6b",
  STEM: "#1b4e8b",
  Academics: "#6B1B2E",
  Environment: "#3d7a1a",
  Journalism: "#C8960C",
};

export default function Achievements() {
  useEffect(() => {
    document.title = "Achievements & Awards | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Achievements & Awards" subtitle="A proud record of excellence across academics, sports, arts, and community service." breadcrumbs={[{ label: "Achievements" }]} />

      {/* Stats */}
      <section className="bg-[#6B1B2E] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Total Awards Won", value: 56 },
              { label: "County Championships", value: 12 },
              { label: "Sub-County Trophies", value: 28 },
              { label: "National Appearances", value: 4, suffix: "+" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-heading font-bold text-4xl text-[#C8960C]">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <p className="text-white/70 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Our Trophies" title="Award Gallery" subtitle="A selection of our most significant achievements across all areas of school life." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all"
                data-testid={`card-award-${i}`}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">★</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ background: categoryColors[a.category] ?? "#6B1B2E" }}>{a.category}</span>
                </div>
                <p className="text-[#C8960C] font-bold text-lg font-heading mb-1">{a.year}</p>
                <h3 className="font-heading font-bold text-gray-900 mb-2">{a.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
