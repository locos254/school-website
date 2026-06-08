import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { FaArrowRight } from "react-icons/fa";

const depts = [
  { name: "Mathematics", slug: "mathematics", desc: "Building analytical thinking through numbers, patterns, algebra, geometry, and statistics.", icon: "∑" },
  { name: "Sciences", slug: "sciences", desc: "Hands-on laboratory experiments in Physics, Chemistry, and Biology.", icon: "⚗" },
  { name: "Languages", slug: "languages", desc: "English, Kiswahili, and Mother Tongue — developing powerful communicators.", icon: "✍" },
  { name: "Social Sciences", slug: "social-sciences", desc: "History, Geography, and Citizenship for contextually aware learners.", icon: "🌍" },
  { name: "Technical Subjects", slug: "technical", desc: "Home Science, Agriculture, and Career & Technology Studies.", icon: "⚙" },
  { name: "Creative Arts", slug: "creative-arts", desc: "Music, Visual Arts, Drama, and Physical Education.", icon: "🎨" },
];

export default function Departments() {
  useEffect(() => {
    document.title = "Departments | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Academic Departments" subtitle="Six specialist departments delivering CBC excellence across all learning areas." breadcrumbs={[{ label: "Academics", href: "/academics" }, { label: "Departments" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Our Departments" title="Specialist Learning Areas" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {depts.map((d, i) => (
              <motion.div key={d.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <Link href={`/departments/${d.slug}`} data-testid={`card-dept-${d.slug}`}>
                  <div className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all group h-full">
                    <div className="text-4xl mb-4">{d.icon}</div>
                    <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">{d.name}</h3>
                    <p className="text-gray-500 text-sm mb-4 leading-relaxed">{d.desc}</p>
                    <span className="inline-flex items-center gap-1 text-[#6B1B2E] font-semibold text-sm group-hover:gap-2 transition-all">
                      View Department <FaArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
