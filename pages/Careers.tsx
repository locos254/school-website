import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { Link } from "wouter";

export default function Careers() {
  useEffect(() => {
    document.title = "Careers | Bridan Sinendet Comprehensive School";
  }, []);

  const openings = [
    { title: "Grade 7–9 Mathematics Teacher", type: "Full Time", deadline: "30 August 2025", requirements: ["B.Ed Mathematics or B.Sc Mathematics with PGDE", "TSC registration (mandatory)", "Minimum 2 years teaching experience", "Knowledge of CBC framework"] },
    { title: "ICT Teacher (Part-Time)", type: "Part Time", deadline: "20 August 2025", requirements: ["Degree in Computer Science, ICT, or related field", "TSC registration preferred", "Experience in teaching computing at secondary level", "Passion for learner-centred digital education"] },
    { title: "School Librarian", type: "Full Time", deadline: "15 September 2025", requirements: ["Diploma or Degree in Library Science / Information Management", "Experience managing a school or public library", "Strong reading culture advocacy skills", "Organized and detail-oriented"] },
  ];

  return (
    <div>
      <PageHero title="Careers" subtitle="Join our passionate team of educators and support staff at Bridan Sinendet Comprehensive School." breadcrumbs={[{ label: "Careers" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-gray-600 leading-relaxed text-lg">We are always looking for dedicated, qualified, and passionate professionals to join the Bridan Sinendet family. Teaching at our school means being part of a transformative CBC education journey in a supportive, forward-thinking environment.</p>
          </div>

          <SectionHeader badge="Open Positions" title="Current Vacancies" />

          {openings.length > 0 ? (
            <div className="space-y-5 max-w-3xl mx-auto mb-12">
              {openings.map((job, i) => (
                <motion.div key={job.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-lg transition-all"
                  data-testid={`card-job-${i}`}>
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${job.type === "Full Time" ? "bg-[#6B1B2E]/10 text-[#6B1B2E]" : "bg-[#C8960C]/10 text-[#C8960C]"}`}>{job.type}</span>
                      <h3 className="font-heading font-bold text-gray-900 text-xl mt-2">{job.title}</h3>
                      <p className="text-red-600 text-sm font-semibold mt-1">Deadline: {job.deadline}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2">Requirements</p>
                    <ul className="space-y-1">
                      {job.requirements.map((r) => (
                        <li key={r} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-[#C8960C] rounded-full mt-1.5 flex-shrink-0" />{r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5">
                    <Link href="/contact" className="bg-[#6B1B2E] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#4a1020] transition-colors" data-testid={`button-apply-job-${i}`}>
                      Apply Now
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : null}

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center max-w-2xl mx-auto">
            <h4 className="font-heading font-semibold text-gray-900 mb-2">How to Apply</h4>
            <p className="text-gray-500 text-sm mb-4">Send your CV, certified academic certificates, and a cover letter to:</p>
            <p className="text-[#6B1B2E] font-semibold">careers@bridansinendet.sc.ke</p>
            <p className="text-gray-500 text-sm mt-1">Or deliver to the school office in a sealed envelope marked with the position applied for.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
