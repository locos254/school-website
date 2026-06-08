import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { FaEye, FaBullseye, FaHeart, FaLightbulb, FaUsers, FaAward, FaBookOpen, FaGlobe } from "react-icons/fa";

const values = [
  { icon: FaLightbulb, title: "Excellence", desc: "We pursue the highest standards in all academic and co-curricular endeavors." },
  { icon: FaHeart, title: "Integrity", desc: "We act with honesty, transparency, and ethical responsibility in all we do." },
  { icon: FaUsers, title: "Community", desc: "We build a supportive, inclusive community where every learner belongs." },
  { icon: FaBookOpen, title: "Innovation", desc: "We embrace creative thinking and new ideas to solve challenges of our time." },
  { icon: FaGlobe, title: "Citizenship", desc: "We nurture responsible, environmentally conscious Kenyan citizens." },
  { icon: FaAward, title: "Perseverance", desc: "We teach resilience and determination as essential life skills." },
];

export default function About() {
  useEffect(() => {
    document.title = "About Us | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="About Us" subtitle="Discover our story, values, and the mission that drives everything we do." breadcrumbs={[{ label: "About Us" }]} />

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-[#C8960C] font-semibold text-sm uppercase tracking-widest">Who We Are</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mt-2 mb-5">
                A School Built on Purpose and Pride
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Bridan Sinendet Comprehensive School is a Mixed Day Comprehensive School located in Sinendet, Njoro Sub-County, Nakuru County, Kenya. Founded in 2012, we serve learners from Pre-Primary through Junior Secondary School under the Competency Based Curriculum (CBC).
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our school is committed to providing holistic education that goes beyond academic knowledge. We nurture the intellectual, social, emotional, physical, and spiritual development of every learner entrusted to us.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Located in the lush highlands of Njoro, our campus provides a serene and inspiring environment for learning. We take pride in our Kenyan roots and work to produce graduates who are proud of their identity while prepared to compete on the global stage.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "School Type", value: "Mixed Day Comprehensive School" },
                  { label: "Curriculum", value: "Competency Based Curriculum (CBC)" },
                  { label: "Location", value: "Sinendet, Njoro, Nakuru County" },
                  { label: "Established", value: "2012" },
                  { label: "School Motto", value: "Knowledge, Character, Excellence" },
                  { label: "Accreditation", value: "Kenya Ministry of Education" },
                ].map((item) => (
                  <div key={item.label} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                    <p className="text-xs text-[#C8960C] font-semibold uppercase tracking-wide mb-1">{item.label}</p>
                    <p className="text-gray-900 font-semibold text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-[#6B1B2E] text-white rounded-2xl p-8">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-5">
                <FaEye size={22} />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4">Our Vision</h3>
              <p className="text-white/85 leading-relaxed text-lg">
                To be the leading centre of excellence in holistic CBC education in Nakuru County, producing confident, creative, and responsible Kenyan citizens equipped for the challenges of the 21st century.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="bg-[#C8960C] text-white rounded-2xl p-8">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-5">
                <FaBullseye size={22} />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4">Our Mission</h3>
              <p className="text-white/90 leading-relaxed text-lg">
                To provide quality, learner-centred CBC education in a nurturing, safe, and technology-enabled environment that develops the whole child — intellectually, morally, socially, and physically.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="What We Stand For" title="Our Core Values" subtitle="Six principles that guide every decision, lesson, and interaction at Bridan Sinendet Comprehensive School." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-[#6B1B2E]/10 rounded-xl flex items-center justify-center mb-4">
                  <v.icon className="text-[#6B1B2E]" size={22} />
                </div>
                <h3 className="font-heading font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader badge="What We Aim For" title="School Objectives" />
          <div className="space-y-4">
            {[
              "Implement the CBC curriculum effectively at all levels from Pre-Primary to Junior Secondary School.",
              "Provide a safe, inclusive, and stimulating learning environment for all learners regardless of background.",
              "Foster critical thinking, creativity, and problem-solving skills aligned with 21st-century competencies.",
              "Develop character and values including integrity, responsibility, patriotism, and respect for diversity.",
              "Promote active parent, community, and stakeholder involvement in the education process.",
              "Integrate technology meaningfully into teaching, learning, and administration.",
              "Offer a rich co-curricular programme including sports, arts, clubs, and community service.",
              "Produce graduates who are academically competent, morally upright, and socially responsible.",
            ].map((obj, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-4 bg-white p-5 rounded-xl border border-gray-100">
                <span className="flex-shrink-0 w-7 h-7 bg-[#6B1B2E] text-white rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                <p className="text-gray-700 text-sm leading-relaxed">{obj}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
