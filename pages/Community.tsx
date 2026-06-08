import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

export default function Community() {
  useEffect(() => {
    document.title = "Community Outreach | Bridan Sinendet Comprehensive School";
  }, []);

  const projects = [
    { title: "Sinendet Community Clean-Up", year: "Ongoing", desc: "Monthly environmental clean-up of Sinendet town and surroundings, led by the Environment Club with 40+ learner volunteers.", icon: "🌿" },
    { title: "Elderly Visitation Programme", year: "Annual", desc: "Learners visit elderly community members during Christmas season, bringing gifts and companionship in the spirit of Ubuntu.", icon: "❤️" },
    { title: "Tree Planting Initiative", year: "Ongoing", desc: "In partnership with Kenya Forest Service, we have planted over 1,500 trees in and around Sinendet since 2018.", icon: "🌳" },
    { title: "School Feeding Support", year: "2023–Present", desc: "Working with local NGOs to support families who cannot afford the school lunch supplement, ensuring no learner goes hungry.", icon: "🍽️" },
    { title: "Adult Literacy Support", year: "2022–Present", desc: "Senior learners run a weekend literacy circle helping adult community members improve their reading and writing skills.", icon: "📖" },
    { title: "Borehole & Water Project", year: "2021", desc: "The school partnered with the community to install a borehole benefiting the school and 200+ nearby households.", icon: "💧" },
  ];

  return (
    <div>
      <PageHero title="Community Outreach" subtitle="We are part of Sinendet — and Sinendet is part of us." breadcrumbs={[{ label: "Community" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="text-lg text-gray-600 leading-relaxed">
              Bridan Sinendet Comprehensive School believes that a school's responsibility extends beyond its walls. We actively engage with the Sinendet community through service, partnership, and shared development — because when the community thrives, our learners thrive.
            </motion.p>
          </div>

          <SectionHeader badge="What We Do" title="Our Community Initiatives" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{p.icon}</span>
                  <span className="text-xs bg-[#6B1B2E]/10 text-[#6B1B2E] px-2 py-0.5 rounded-full font-semibold">{p.year}</span>
                </div>
                <h3 className="font-heading font-bold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
