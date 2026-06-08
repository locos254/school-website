import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

const clubs = [
  { name: "Debate Club", patron: "Ms. Wanjiku Kamau", members: 28, desc: "Critical thinking, public speaking, and argumentation. Compete at sub-county, county, and national debate competitions.", icon: "🎤" },
  { name: "Journalism Club", patron: "Mr. Hamisi Mwangi", members: 20, desc: "Produces the school magazine 'The Sinendet Voice', trains budding journalists in writing, photography, and media ethics.", icon: "📰" },
  { name: "Drama Club", patron: "Mr. Maina Kamau", members: 35, desc: "County gold award winners in 2023. Performs original plays at cultural festivals, speech days, and community events.", icon: "🎭" },
  { name: "Music Club", patron: "Mr. Maina Kamau", members: 40, desc: "School choir, instrumental ensemble, and solo performers. Competes at county and national music festivals.", icon: "🎵" },
  { name: "Environment Club", patron: "Ms. Atieno Akinyi", members: 45, desc: "School garden, tree planting, waste management, and environmental education initiatives. Partnered with KFS and NEMA.", icon: "🌱" },
  { name: "STEM Club", patron: "Mr. Waweru Ngugi", members: 32, desc: "Science Congress champions 2022 & 2023. Coding, robotics, and innovation projects using low-cost local materials.", icon: "🔬" },
  { name: "Scouts Club", patron: "Mr. Njoroge Waweru", members: 38, desc: "Baden-Powell tradition of service, outdoor skills, first aid, and character development. County scouts competitions.", icon: "⚜" },
  { name: "Christian Union (CU)", patron: "Rev. Sarah Njoki (Patron)", members: 120, desc: "Weekly fellowship, Bible study, Christian mentorship, and annual spiritual emphasis week. Open to all learners.", icon: "✝" },
  { name: "Young Farmers Club", patron: "Mr. Kipkemboi Ruto", members: 30, desc: "Practical agriculture, school farm management, crop cultivation, and entrepreneurship through farming.", icon: "🌾" },
];

export default function Clubs() {
  useEffect(() => {
    document.title = "Clubs & Societies | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Clubs & Societies" subtitle="Nurturing talents, passions, and leadership beyond the classroom." breadcrumbs={[{ label: "Student Life", href: "/student-life" }, { label: "Clubs & Societies" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Co-curricular Activities" title="Our Active Clubs" subtitle="Over 9 active clubs offering every learner an opportunity to discover, develop, and express their unique gifts." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all"
                data-testid={`card-club-${c.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-4xl">{c.icon}</span>
                  <span className="text-xs bg-[#6B1B2E]/10 text-[#6B1B2E] px-2 py-1 rounded-full font-semibold">{c.members} members</span>
                </div>
                <h3 className="font-heading font-bold text-gray-900 text-lg mb-1">{c.name}</h3>
                <p className="text-[#C8960C] text-xs font-semibold mb-2">Patron: {c.patron}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
