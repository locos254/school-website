import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

export default function ICT() {
  useEffect(() => {
    document.title = "ICT & Innovation | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="ICT & Innovation" subtitle="Preparing Bridan Sinendet learners for Kenya's digital future." breadcrumbs={[{ label: "Academics", href: "/academics" }, { label: "ICT & Innovation" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-[#C8960C] font-semibold text-sm uppercase tracking-widest">Technology in Education</span>
              <h2 className="font-heading font-bold text-3xl text-gray-900 mt-2 mb-5">Digital Ready from Day One</h2>
              <p className="text-gray-600 leading-relaxed mb-4">Our newly commissioned 30-computer ICT laboratory is one of the best-equipped in Njoro Sub-County. Every computer has internet access, and the lab is supervised by a dedicated ICT teacher with KCSE and professional certification.</p>
              <p className="text-gray-600 leading-relaxed mb-4">Digital literacy is integrated across the curriculum from Grade 4 upward, in alignment with CBC requirements. Learners learn practical computing, internet safety, digital citizenship, and introductory coding.</p>
              <p className="text-gray-600 leading-relaxed">Our STEM Club leads innovation challenges and has won the Nakuru County Science Congress twice using technology projects built entirely from local resources.</p>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Computer Lab", value: "30 Computers", desc: "Modern desktops with internet" },
                { title: "Internet Speed", value: "20 Mbps", desc: "Fibre broadband connectivity" },
                { title: "STEM Club Members", value: "32", desc: "Active innovators and coders" },
                { title: "Science Awards", value: "2 Consecutive", desc: "County Champions 2022 & 2023" },
              ].map((s) => (
                <div key={s.title} className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                  <p className="font-heading font-bold text-2xl text-[#6B1B2E] mb-0.5">{s.value}</p>
                  <p className="font-semibold text-gray-900 text-sm">{s.title}</p>
                  <p className="text-gray-500 text-xs">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <SectionHeader badge="What We Teach" title="ICT Curriculum" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Digital Literacy", level: "Grade 4–6", topics: ["Computer basics & components", "Typing & word processing", "Internet safety & ethics", "Digital communication"] },
              { title: "Computer Studies", level: "Grade 7–9", topics: ["Spreadsheets & databases", "Presentation software", "Web browsing & research", "Introduction to programming"] },
              { title: "STEM & Innovation", level: "Club-Based", topics: ["Coding with Scratch & Python", "Robotics projects", "Science Congress preparation", "Design thinking challenges"] },
            ].map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all">
                <span className="text-xs bg-[#C8960C]/10 text-[#C8960C] px-3 py-0.5 rounded-full font-semibold">{c.level}</span>
                <h3 className="font-heading font-bold text-gray-900 text-lg mt-3 mb-3">{c.title}</h3>
                <ul className="space-y-1.5">
                  {c.topics.map((t) => (
                    <li key={t} className="text-sm text-gray-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#6B1B2E] rounded-full flex-shrink-0" />{t}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
