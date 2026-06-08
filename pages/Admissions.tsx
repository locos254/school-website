import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { Link } from "wouter";
import { FaCheckCircle, FaDownload, FaPhone, FaEnvelope, FaArrowRight } from "react-icons/fa";

const steps = [
  { num: "01", title: "Obtain Application Form", desc: "Visit the school office or download the form from our Downloads page. Forms are available Monday–Friday, 8AM–4PM." },
  { num: "02", title: "Complete the Form", desc: "Fill in all required details accurately. Ensure the parent/guardian section is completed and signed." },
  { num: "03", title: "Gather Documents", desc: "Attach Birth Certificate, previous school report/leaving certificate, vaccination card, and 2 passport photos." },
  { num: "04", title: "Submit Application", desc: "Submit the completed form with all attachments at the school office. A receipt will be issued." },
  { num: "05", title: "Assessment & Interview", desc: "The learner may be invited for a brief learning assessment and/or interview with the class teacher or Deputy Head." },
  { num: "06", title: "Admission Letter", desc: "Successful applicants receive an official admission letter. Confirm acceptance and pay the required fees to secure the place." },
];

const requirements = [
  "Duly completed application form",
  "Original birth certificate + 1 copy",
  "Previous school report / leaving certificate",
  "Immunization / vaccination card",
  "2 recent passport-size photographs",
  "Copy of parent/guardian National ID",
  "For transfer students: NEMIS transfer letter",
  "Medical report (if any known health conditions)",
];

export default function Admissions() {
  useEffect(() => {
    document.title = "Admissions | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Admissions" subtitle="Join the Bridan Sinendet family. We welcome learners from Pre-Primary through Grade 9." breadcrumbs={[{ label: "Admissions" }]} />

      {/* Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="How to Apply" title="Admission Process" subtitle="A simple six-step process to enroll your child at Bridan Sinendet Comprehensive School." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-lg transition-all"
                data-testid={`card-step-${s.num}`}>
                <span className="font-heading font-bold text-5xl text-[#6B1B2E]/10">{s.num}</span>
                <h3 className="font-heading font-bold text-gray-900 mt-1 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <SectionHeader badge="What You Need" title="Admission Requirements" />
              <div className="space-y-3">
                {requirements.map((r) => (
                  <div key={r} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100">
                    <FaCheckCircle className="text-[#C8960C] flex-shrink-0" size={16} />
                    <span className="text-gray-700 text-sm">{r}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="space-y-5">
                <div className="bg-[#6B1B2E] rounded-2xl p-8 text-white">
                  <h3 className="font-heading font-bold text-xl mb-4">Admission Intakes</h3>
                  <div className="space-y-3 text-sm text-white/85">
                    <p><strong className="text-[#C8960C]">Term 1 (January)</strong> — Primary intake. Forms available from November.</p>
                    <p><strong className="text-[#C8960C]">Term 2 (May)</strong> — Limited spaces for mid-year transfers. Subject to availability.</p>
                    <p><strong className="text-[#C8960C]">Grade 7 (January)</strong> — JSS intake for Grade 6 completers. Early application advised.</p>
                    <p><strong className="text-[#C8960C]">PP1 (January)</strong> — Early childhood intake. Registration opens October each year.</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h4 className="font-heading font-semibold text-gray-900 mb-4">Need Help?</h4>
                  <div className="space-y-3">
                    <a href="tel:+254712345678" className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#6B1B2E]" data-testid="link-admissions-phone">
                      <FaPhone className="text-[#C8960C]" size={14} /> +254 712 345 678
                    </a>
                    <a href="mailto:admissions@bridansinendet.sc.ke" className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#6B1B2E]" data-testid="link-admissions-email">
                      <FaEnvelope className="text-[#C8960C]" size={14} /> admissions@bridansinendet.sc.ke
                    </a>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <Link href="/downloads" className="flex-1 text-center bg-[#6B1B2E] text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#4a1020] transition-colors" data-testid="link-download-form">
                      <FaDownload size={12} /> Download Form
                    </Link>
                    <Link href="/contact" className="flex-1 text-center border border-[#6B1B2E] text-[#6B1B2E] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#6B1B2E]/5 transition-colors" data-testid="link-contact-admissions">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
