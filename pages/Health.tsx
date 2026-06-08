import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

export default function Health() {
  useEffect(() => {
    document.title = "Health Department | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Health Department" subtitle="The health and wellbeing of every learner is our absolute priority." breadcrumbs={[{ label: "Student Life", href: "/student-life" }, { label: "Health" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader badge="Learner Wellness" title="Our Health Services" subtitle="A comprehensive approach to physical health, mental wellness, and healthy lifestyle education." />
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { title: "First Aid & Emergency Care", desc: "A fully equipped first aid room staffed during school hours. All staff are trained in basic first aid and CPR. Emergency protocols are clearly defined and practiced regularly.", icon: "🏥" },
              { title: "Health Education", desc: "Regular health talks, hygiene education, nutrition guidance, and reproductive health education for upper primary and JSS learners.", icon: "📋" },
              { title: "Mental Health Support", desc: "Our Guidance & Counselling department works closely with the Health team to support learners experiencing stress, anxiety, or personal challenges.", icon: "💆" },
              { title: "Physical Education & Fitness", desc: "Structured PE lessons and sporting activities ensure all learners maintain active, healthy lifestyles. Physical activity is not optional at Bridan Sinendet.", icon: "🏃" },
              { title: "Nutrition Programme", desc: "School feeding programme guidance, nutrition education, and a school garden that provides fresh vegetables for demonstrating healthy eating.", icon: "🥗" },
              { title: "Immunization Liaison", desc: "We coordinate with Njoro Sub-County health authorities for school vaccination programmes and health screenings.", icon: "💉" },
            ].map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all"
                data-testid={`card-health-${i}`}>
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-heading font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-[#6B1B2E] rounded-2xl p-8 text-white">
            <h3 className="font-heading font-bold text-xl mb-4">Emergency Contact</h3>
            <p className="text-white/80 mb-3">In case of a health emergency involving your child at school, please contact:</p>
            <div className="space-y-2 text-sm text-white/90">
              <p><strong className="text-[#C8960C]">School Office:</strong> +254 712 345 678</p>
              <p><strong className="text-[#C8960C]">Deputy Head (Mr. Simon):</strong> +254 733 456 789</p>
              <p><strong className="text-[#C8960C]">Nearest Health Centre:</strong> Njoro Sub-County Hospital — 5 km</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
