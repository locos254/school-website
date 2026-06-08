import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

const milestones = [
  { year: "2012", title: "Foundation", desc: "Bridan Sinendet Comprehensive School is established in Sinendet, Njoro Sub-County by a group of visionary community members who recognized the need for quality education in the area. Initial enrollment: 47 learners, 4 classrooms, 6 teachers." },
  { year: "2014", title: "First Expansion", desc: "The school expands to 12 classrooms with the addition of a science laboratory and a small library. Enrollment grows to 180 learners. The school receives its first certificate of registration from the Ministry of Education." },
  { year: "2016", title: "Sports Recognition", desc: "The school football team wins the Njoro Sub-County championship for the first time, marking the beginning of a proud sports tradition. The first Parents Association is formally constituted." },
  { year: "2018", title: "ICT Integration", desc: "A computer laboratory with 20 computers is commissioned, making Bridan Sinendet one of the first schools in the sub-county to offer structured computer studies. Digital literacy becomes a core curriculum component." },
  { year: "2020", title: "CBC Transition", desc: "The school seamlessly transitions to the new Competency Based Curriculum (CBC) framework as mandated by the Ministry of Education. Staff undergo intensive CBC professional development training." },
  { year: "2021", title: "County Science Champions", desc: "The STEM Club wins its first Nakuru County Science Congress trophy, putting Bridan Sinendet on the academic excellence map in the region." },
  { year: "2022", title: "Junior Secondary Launch", desc: "With the CBC progression, the school launches Junior Secondary School (Grade 7), welcoming the first cohort of JSS learners. New specialized classrooms and laboratories are commissioned." },
  { year: "2023", title: "County Drama Gold", desc: "The Drama Club wins gold at the Nakuru County Cultural Festival. The new 30-computer ICT laboratory is officially commissioned. Enrollment surpasses 450 learners." },
  { year: "2024", title: "Academic Milestones", desc: "87% of Grade 6 learners achieve 'Exceeds Expectation' in the national CBC assessment. The school is recognized as one of the top-performing CBC schools in Nakuru County. Football team qualifies for national games." },
];

export default function History() {
  useEffect(() => {
    document.title = "School History | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="School History" subtitle="From humble beginnings to a beacon of excellence — the story of Bridan Sinendet Comprehensive School." breadcrumbs={[{ label: "School History" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader badge="Our Journey" title="A Legacy of Excellence" subtitle="Founded in 2012, Bridan Sinendet Comprehensive School has grown from a small community school into one of Nakuru County's most respected educational institutions." />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#6B1B2E]/20 transform md:-translate-x-0.5" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""}`}
                  data-testid={`timeline-${m.year}`}
                >
                  {/* Year bubble */}
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-[#6B1B2E] text-white rounded-full flex items-center justify-center font-heading font-bold text-sm shadow-lg ml-0 md:ml-0">
                    {m.year}
                  </div>
                  <div className={`flex-1 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow ${i % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-2 h-2 bg-[#C8960C] rounded-full flex-shrink-0" />
                      <h3 className="font-heading font-bold text-gray-900">{m.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
