import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

export default function JuniorSchool() {
  useEffect(() => {
    document.title = "Junior School | Bridan Sinendet Comprehensive School";
  }, []);

  const subjects = ["English Language", "Kiswahili Language", "Mathematics", "Integrated Science", "Social Studies", "Religious Education", "Physical & Health Education", "Creative Arts & Sports", "Agriculture", "Home Science", "Computer Studies"];

  return (
    <div>
      <PageHero title="Junior School" subtitle="Pre-Primary through Grade 6 — Building strong foundations through the CBC framework." breadcrumbs={[{ label: "Academics", href: "/academics" }, { label: "Junior School" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-[#C8960C] font-semibold text-sm uppercase tracking-widest">Early Learning</span>
              <h2 className="font-heading font-bold text-3xl text-gray-900 mt-2 mb-5">A Strong Foundation for Life</h2>
              <p className="text-gray-600 leading-relaxed mb-4">Our Junior School covers Pre-Primary (PP1–PP2) and Primary levels (Grade 1–6). These are the most formative years in a child's educational journey, and we approach them with the care, creativity, and intentionality they deserve.</p>
              <p className="text-gray-600 leading-relaxed mb-4">In Pre-Primary, learning is primarily play-based and experiential. As learners progress through the primary grades, they develop literacy, numeracy, scientific thinking, social awareness, and moral values through the CBC's activity-based pedagogy.</p>
              <p className="text-gray-600 leading-relaxed">Every class has a dedicated class teacher who builds a close relationship with learners and maintains open communication with parents. Class sizes are kept manageable to ensure each child receives the attention they need.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <SectionHeader badge="Subjects Offered" title="Junior School Curriculum" />
              <div className="grid grid-cols-2 gap-3">
                {subjects.map((s) => (
                  <div key={s} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-700">
                    <span className="w-2 h-2 bg-[#C8960C] rounded-full flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Formative Assessment", desc: "Continuous assessment through observations, portfolios, projects, and peer evaluation — no high-stakes testing at this level." },
              { title: "Parental Partnership", desc: "Regular parent-teacher meetings, progress reports, and an open-door policy keep families actively engaged in their child's learning." },
              { title: "Holistic Development", desc: "Sports, music, art, drama, and community service are integrated alongside academics for balanced development of the whole child." },
            ].map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-[#6B1B2E] text-white rounded-2xl p-7">
                <h3 className="font-heading font-bold text-lg mb-3">{c.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
