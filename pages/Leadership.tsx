import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { FaQuoteLeft, FaGraduationCap } from "react-icons/fa";

const leaders = [
  {
    name: "Mr. Wamai",
    title: "Headteacher",
    qualifications: ["B.Ed. (Science) – Egerton University", "M.Ed. Educational Administration – University of Nairobi", "TSC Registered Educator", "CBC Master Trainer"],
    bio: "Mr. Wamai brings over 18 years of experience in education leadership to Bridan Sinendet Comprehensive School. His passion for transformative, learner-centred education has been the driving force behind the school's remarkable growth since he assumed the headship. Under his leadership, the school has consistently achieved top-tier CBC assessment results and expanded its facilities and programmes. He is a firm believer that every child has unique gifts waiting to be unlocked by the right environment and the right educators.",
    vision: "My vision for Bridan Sinendet is a school where every learner arrives with curiosity and leaves with competence, confidence, and character — ready to serve Kenya and the world.",
  },
  {
    name: "Mr. Simon",
    title: "Deputy Headteacher",
    qualifications: ["B.Ed. (Arts) – Kenyatta University", "Diploma in Counselling – Kenya Institute of Management", "TSC Registered Educator", "CBC Curriculum Champion"],
    bio: "Mr. Simon serves as the Deputy Headteacher with responsibility for curriculum implementation, student welfare, and staff development. His warm, empathetic leadership style creates a school culture where learners feel safe, valued, and motivated. He oversees the implementation of the CBC at all levels, ensuring that formative assessment, project-based learning, and values education are embedded in every classroom interaction. He is the go-to person for learner welfare, parent relations, and co-curricular coordination.",
    vision: "Education is not just about what we teach — it's about who we help our children become. Every decision I make puts the wellbeing and growth of our learners first.",
  },
];

const boardMembers = [
  { name: "Mrs. Jane Muthoni", role: "Board Chairperson", background: "Education Administrator, 22 years experience" },
  { name: "Mr. David Omondi", role: "Parents' Representative", background: "Community Leader, Njoro Ward" },
  { name: "Mrs. Grace Wangari", role: "School Patron", background: "Former Deputy Head, 30 years in education" },
  { name: "Mr. Peter Kamau", role: "Finance Committee Chair", background: "Chartered Accountant, CPA Kenya" },
  { name: "Rev. Sarah Njoki", role: "Chaplaincy & Values", background: "Ordained Minister, PCEA Njoro" },
  { name: "Mr. James Kipchoge", role: "Community Representative", background: "Sub-County Education Officer (Rtd)" },
];

export default function Leadership() {
  useEffect(() => {
    document.title = "School Leadership | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="School Leadership" subtitle="Meet the dedicated educators and community leaders who guide Bridan Sinendet Comprehensive School with vision and integrity." breadcrumbs={[{ label: "Leadership" }]} />

      {/* Senior Leaders */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Senior Leadership" title="Our School Leaders" subtitle="Experienced, passionate, and committed to excellence in every aspect of school life." />
          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {leaders.map((leader, i) => (
              <motion.div key={leader.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`card-leader-detail-${leader.name.toLowerCase().replace(/\s+/g, "-")}`}>
                {/* Header */}
                <div className="bg-gradient-to-r from-[#4a1020] to-[#6B1B2E] p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8960C]/20 rounded-full transform translate-x-8 -translate-y-8" />
                  <div className="flex items-center gap-5 relative z-10">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#C8960C] to-[#a87a0a] flex items-center justify-center text-white font-heading font-bold text-2xl shadow-lg">
                      {leader.name.split(" ")[1]?.[0] ?? leader.name[0]}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-2xl">{leader.name}</h3>
                      <span className="text-[#C8960C] font-semibold text-sm">{leader.title}</span>
                    </div>
                  </div>
                </div>
                {/* Body */}
                <div className="p-8">
                  <div className="mb-5">
                    <h4 className="font-heading font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FaGraduationCap className="text-[#C8960C]" size={16} /> Qualifications
                    </h4>
                    <ul className="space-y-1">
                      {leader.qualifications.map((q) => (
                        <li key={q} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 bg-[#C8960C] rounded-full mt-2 flex-shrink-0" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-5">
                    <h4 className="font-heading font-semibold text-gray-900 mb-2">Biography</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{leader.bio}</p>
                  </div>
                  <div className="bg-[#6B1B2E]/5 rounded-xl p-4">
                    <FaQuoteLeft className="text-[#C8960C]/50 mb-2" size={18} />
                    <p className="text-gray-700 text-sm italic leading-relaxed">{leader.vision}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Board Members */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Governance" title="Board of Management" subtitle="Committed community leaders providing oversight and strategic direction for the school." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {boardMembers.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow text-center"
                data-testid={`card-board-${m.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-[#6B1B2E] to-[#C8960C] flex items-center justify-center text-white font-bold text-lg mb-3">
                  {m.name.split(" ")[1][0]}
                </div>
                <h4 className="font-heading font-semibold text-gray-900">{m.name}</h4>
                <p className="text-[#C8960C] text-sm font-semibold mb-1">{m.role}</p>
                <p className="text-gray-500 text-xs">{m.background}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
