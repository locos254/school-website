import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { FaArrowRight } from "react-icons/fa";
import { MdSchool, MdScience, MdLanguage, MdComputer } from "react-icons/md";

const programs = [
  { title: "Pre-Primary School", level: "PP1 – PP2", ages: "Ages 4–6", desc: "Play-based, creative learning that builds curiosity, motor skills, social competence, and a love for school.", href: "/cbc", color: "#C8960C" },
  { title: "Lower Primary School", level: "Grade 1 – Grade 3", ages: "Ages 6–9", desc: "Foundation literacy, numeracy, and social skills through the CBC's hands-on, activity-based learning approach.", href: "/cbc", color: "#6B1B2E" },
  { title: "Upper Primary School", level: "Grade 4 – Grade 6", ages: "Ages 9–12", desc: "Broadening academic competencies, critical thinking, and values education. Preparation for Junior Secondary School.", href: "/junior-school", color: "#C8960C" },
  { title: "Junior Secondary School", level: "Grade 7 – Grade 9", ages: "Ages 12–15", desc: "The pivotal JSS phase offering core and optional subjects, career pathways, and preparation for Senior School.", href: "/senior-school", color: "#6B1B2E" },
];

const departments = [
  { icon: MdScience, name: "Sciences", desc: "Physics, Chemistry, Biology — practical, inquiry-based learning.", href: "/departments/sciences" },
  { icon: MdSchool, name: "Mathematics", desc: "Numeracy, algebra, geometry — building problem-solving minds.", href: "/departments/mathematics" },
  { icon: MdLanguage, name: "Languages", desc: "English, Kiswahili, Mother Tongue — strong communication skills.", href: "/departments/languages" },
  { icon: MdComputer, name: "ICT & STEM", desc: "Digital literacy, coding, robotics, and innovation.", href: "/ict" },
];

export default function Academics() {
  useEffect(() => {
    document.title = "Academic Programs | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Academic Programs" subtitle="Comprehensive CBC education from Pre-Primary through Junior Secondary School." breadcrumbs={[{ label: "Academics" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="CBC Education" title="Our Academic Levels" subtitle="A complete Competency Based Curriculum journey from early childhood to junior secondary education." />
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1"
                data-testid={`card-program-${p.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2" style={{ background: p.color + "20", color: p.color }}>{p.level}</span>
                    <h3 className="font-heading font-bold text-xl text-gray-900">{p.title}</h3>
                  </div>
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{p.ages}</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">{p.desc}</p>
                <Link href={p.href} className="inline-flex items-center gap-1 text-[#6B1B2E] font-semibold text-sm hover:gap-2 transition-all" data-testid={`link-program-${p.title.toLowerCase().replace(/\s+/g, "-")}`}>
                  Learn more <FaArrowRight size={12} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Subject Areas" title="Academic Departments" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((d, i) => (
              <motion.div key={d.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <Link href={d.href} data-testid={`card-dept-${d.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-[#6B1B2E] hover:shadow-lg transition-all group h-full">
                    <div className="w-14 h-14 mx-auto bg-[#6B1B2E]/10 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#6B1B2E] transition-colors">
                      <d.icon className="text-[#6B1B2E] group-hover:text-white transition-colors" size={26} />
                    </div>
                    <h4 className="font-heading font-semibold text-gray-900 mb-2">{d.name}</h4>
                    <p className="text-gray-500 text-sm">{d.desc}</p>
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
