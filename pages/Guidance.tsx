import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

export default function Guidance() {
  useEffect(() => {
    document.title = "Guidance & Counselling | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Guidance & Counselling" subtitle="Supporting every learner's academic journey, personal growth, and future planning." breadcrumbs={[{ label: "Student Life", href: "/student-life" }, { label: "Guidance" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader badge="Pastoral Care" title="Counselling Services" />
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-gray-600 leading-relaxed mb-4">Our Guidance and Counselling department is led by qualified teachers trained in adolescent counselling and career guidance. We offer both individual and group counselling sessions in a completely confidential and non-judgmental environment.</p>
              <p className="text-gray-600 leading-relaxed">The CBC framework explicitly values the social and emotional development of learners. Our counselling services align with and support this mandate by ensuring every learner has access to support when they need it.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="bg-gray-50 rounded-2xl p-6">
                <h4 className="font-heading font-semibold text-gray-900 mb-4">Counselling Referral</h4>
                <p className="text-gray-600 text-sm mb-3">If you are concerned about a learner's wellbeing, please contact:</p>
                <p className="text-sm text-gray-700"><strong className="text-[#6B1B2E]">Head of Guidance:</strong> Mrs. Mwende Mutiso</p>
                <p className="text-sm text-gray-700 mb-4"><strong className="text-[#6B1B2E]">Deputy Head:</strong> Mr. Simon</p>
                <p className="text-xs text-gray-500">All sessions are strictly confidential. Walk-in sessions available Monday–Friday, 3:30–5:00 PM.</p>
              </div>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { title: "Academic Counselling", desc: "Subject selection guidance, study skills, exam preparation strategies, and academic goal-setting for learners at all levels." },
              { title: "Career Guidance", desc: "Helping Grade 8 and 9 learners explore career pathways, Senior School options, and tertiary education opportunities." },
              { title: "Personal & Social Counselling", desc: "Support for peer relationships, family challenges, personal identity, self-esteem, and life skills development." },
              { title: "Group Counselling", desc: "Regular group sessions on topics such as leadership, resilience, substance awareness, and positive relationships." },
            ].map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all">
                <h3 className="font-heading font-semibold text-[#6B1B2E] mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
