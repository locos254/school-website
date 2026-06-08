import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

const facilities = [
  { name: "Modern Classrooms", count: "18 Rooms", desc: "Well-ventilated, naturally lit classrooms equipped with whiteboards, display areas, and appropriate furniture for CBC learning activities. Each classroom accommodates up to 35 learners comfortably.", icon: "🏫" },
  { name: "Library & Resource Centre", count: "3,000+ Books", desc: "A well-stocked library with fiction, non-fiction, reference books, CBC textbooks, newspapers, and access to digital resources. Study tables accommodate 40 learners at a time.", icon: "📚" },
  { name: "ICT Computer Laboratory", count: "30 Computers", desc: "State-of-the-art computer laboratory with modern desktops, high-speed internet, educational software, and interactive projectors. Used for digital literacy, coding, and research.", icon: "💻" },
  { name: "Science Laboratories", count: "2 Labs", desc: "Fully equipped Physics/Chemistry and Biology laboratories with modern apparatus, safety equipment, and specimen collections for practical, inquiry-based learning.", icon: "⚗️" },
  { name: "School Hall", count: "Capacity 600", desc: "A large assembly hall used for morning assemblies, school events, drama performances, examinations, and parent meetings. Equipped with a stage and PA system.", icon: "🎭" },
  { name: "Sports Grounds", count: "Full-Size Pitch", desc: "A full-size football pitch, volleyball and basketball courts, athletics track, and open field for sports days and physical education lessons.", icon: "⚽" },
  { name: "Administrative Block", count: "5 Offices", desc: "Modern administrative offices including the Headteacher's office, Deputy Head's office, staffroom, finance office, and a parent reception area.", icon: "🏢" },
  { name: "Health Room", count: "First Aid Ready", desc: "A designated health and first aid room staffed during school hours, with basic medication, first aid supplies, and privacy for learners requiring medical attention.", icon: "🏥" },
];

export default function Facilities() {
  useEffect(() => {
    document.title = "School Facilities | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="School Facilities" subtitle="World-class learning spaces designed to inspire, challenge, and support every learner." breadcrumbs={[{ label: "Facilities" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Our Campus" title="Facilities & Infrastructure" subtitle="Every facility at Bridan Sinendet is maintained to the highest standard and continuously improved." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f, i) => (
              <motion.div key={f.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all"
                data-testid={`card-facility-${f.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="text-4xl mb-3">{f.icon}</div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading font-bold text-gray-900">{f.name}</h3>
                  <span className="text-xs bg-[#6B1B2E]/10 text-[#6B1B2E] px-2 py-0.5 rounded-full font-semibold">{f.count}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
