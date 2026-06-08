import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { FaCheckCircle } from "react-icons/fa";

const strands = [
  { title: "Communication & Collaboration", desc: "Learners develop effective communication in English, Kiswahili, and mother tongue while working collaboratively on projects." },
  { title: "Critical Thinking & Problem Solving", desc: "Analytical skills are developed through STEM activities, inquiry-based learning, and real-world problem-solving challenges." },
  { title: "Creativity & Imagination", desc: "Art, music, drama, and design thinking are woven throughout the curriculum to nurture creative expression." },
  { title: "Citizenship", desc: "Values education, community service, and environmental stewardship build responsible Kenyan and global citizens." },
  { title: "Digital Literacy", desc: "Structured ICT integration from Grade 1 ensures all learners are equipped for the digital economy." },
  { title: "Learning to Learn", desc: "Metacognitive skills, self-assessment, and portfolio building teach learners how to direct their own growth." },
];

export default function CBC() {
  useEffect(() => {
    document.title = "CBC Curriculum | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="CBC Curriculum" subtitle="Understanding the Competency Based Curriculum and how Bridan Sinendet implements it for every learner." breadcrumbs={[{ label: "Academics", href: "/academics" }, { label: "CBC Curriculum" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-[#C8960C] font-semibold text-sm uppercase tracking-widest">About CBC</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mt-2 mb-5">What is the Competency Based Curriculum?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Competency Based Curriculum (CBC) is Kenya's modern education framework introduced in 2017 to replace the former 8-4-4 system. CBC shifts the focus from rote memorization and examination performance to the holistic development of competencies — skills, values, and knowledge that learners can apply in real-life contexts.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                The CBC follows a 2-6-3-3-3 structure: 2 years Pre-Primary, 6 years Primary (Grade 1–6), 3 years Junior Secondary (Grade 7–9), 3 years Senior Secondary, and 3 years tertiary. At Bridan Sinendet, we implement the complete Pre-Primary through Junior Secondary pathway.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Assessment under CBC is continuous and formative — learners are evaluated through portfolios, projects, observations, and reflections rather than a single annual examination. This approach gives every learner multiple opportunities to demonstrate mastery.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="bg-gradient-to-br from-[#4a1020] to-[#6B1B2E] rounded-2xl p-8 text-white">
                <h3 className="font-heading font-bold text-xl mb-5">CBC Structure at Bridan Sinendet</h3>
                {[
                  { level: "Pre-Primary (PP1–PP2)", years: "2 years", ages: "Ages 4–6" },
                  { level: "Lower Primary (Grade 1–3)", years: "3 years", ages: "Ages 6–9" },
                  { level: "Upper Primary (Grade 4–6)", years: "3 years", ages: "Ages 9–12" },
                  { level: "Junior Secondary (Grade 7–9)", years: "3 years", ages: "Ages 12–15" },
                ].map((row) => (
                  <div key={row.level} className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0">
                    <span className="text-white/90 text-sm">{row.level}</span>
                    <div className="flex gap-4 text-xs text-white/60">
                      <span>{row.years}</span>
                      <span>{row.ages}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <SectionHeader badge="Core Competencies" title="The 7 CBC Competencies" subtitle="Every subject and activity at Bridan Sinendet develops these foundational competencies in our learners." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {strands.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all">
                <FaCheckCircle className="text-[#C8960C] mb-3" size={22} />
                <h3 className="font-heading font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
