import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { FaDownload, FaFilePdf, FaFileWord, FaFileAlt } from "react-icons/fa";

const downloads = [
  { title: "Admission Application Form", category: "Admissions", type: "PDF", size: "245 KB", icon: FaFilePdf, desc: "Official application form for new learners (2025 intake)" },
  { title: "2024/2025 Fee Structure", category: "Fees", type: "PDF", size: "189 KB", icon: FaFilePdf, desc: "Complete fee structure for all levels, payment methods and deadlines" },
  { title: "School Rules & Regulations", category: "Information", type: "PDF", size: "312 KB", icon: FaFilePdf, desc: "Full school rules document for parents and learners" },
  { title: "2025 School Calendar", category: "Academics", type: "PDF", size: "156 KB", icon: FaFilePdf, desc: "Term dates, holidays, and key academic events for 2025" },
  { title: "CBC Parent Guide", category: "CBC", type: "PDF", size: "1.2 MB", icon: FaFilePdf, desc: "Ministry of Education guide to supporting CBC learning at home" },
  { title: "Uniform Specifications", category: "Information", type: "PDF", size: "98 KB", icon: FaFilePdf, desc: "Complete school uniform requirements with measurements guide" },
  { title: "JSSA Preparation Guide", category: "Academics", type: "PDF", size: "456 KB", icon: FaFilePdf, desc: "Junior Secondary School Assessment preparation tips for Grade 9 learners" },
  { title: "Transfer Letter Template", category: "Admissions", type: "Word", size: "23 KB", icon: FaFileWord, desc: "Template for requesting a transfer letter from the school" },
  { title: "Medical/Health Form", category: "Health", type: "PDF", size: "134 KB", icon: FaFilePdf, desc: "Health declaration form for new learners (required at enrollment)" },
];

const categories = ["All", "Admissions", "Fees", "Academics", "CBC", "Information", "Health"];

export default function Downloads() {
  useEffect(() => {
    document.title = "Downloads | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Downloads" subtitle="Important forms, guides, and documents for parents, learners, and staff." breadcrumbs={[{ label: "Downloads" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Resource Centre" title="School Documents" subtitle="Download forms and official documents from Bridan Sinendet Comprehensive School." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {downloads.map((d, i) => (
              <motion.div key={d.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-all group"
                data-testid={`card-download-${i}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex-shrink-0 bg-[#6B1B2E]/10 rounded-xl flex items-center justify-center group-hover:bg-[#6B1B2E] transition-colors">
                    <d.icon className="text-[#6B1B2E] group-hover:text-white transition-colors" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs text-[#C8960C] font-semibold uppercase">{d.category}</span>
                    <h4 className="font-heading font-semibold text-gray-900 text-sm mt-0.5 mb-1">{d.title}</h4>
                    <p className="text-gray-400 text-xs mb-3">{d.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">{d.type} · {d.size}</span>
                      <button className="flex items-center gap-1.5 text-xs text-[#6B1B2E] font-semibold hover:text-[#C8960C] transition-colors" data-testid={`button-download-${i}`}>
                        <FaDownload size={11} /> Download
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 bg-[#6B1B2E]/5 border border-[#6B1B2E]/10 rounded-2xl p-6 text-center max-w-xl mx-auto">
            <p className="text-gray-600 text-sm">Need a document not listed here? <br /> Contact the school office: <strong className="text-[#6B1B2E]">info@bridansinendet.sc.ke</strong></p>
          </div>
        </div>
      </section>
    </div>
  );
}
