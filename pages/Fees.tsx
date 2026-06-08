import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

const feeStructure = [
  {
    level: "Pre-Primary (PP1 – PP2)",
    termly: "KSh 4,500",
    annual: "KSh 13,500",
    includes: ["Tuition", "Activity materials", "Lunch programme"],
  },
  {
    level: "Lower Primary (Grade 1 – 3)",
    termly: "KSh 5,800",
    annual: "KSh 17,400",
    includes: ["Tuition", "CBC learning materials", "Sports levy"],
  },
  {
    level: "Upper Primary (Grade 4 – 6)",
    termly: "KSh 6,500",
    annual: "KSh 19,500",
    includes: ["Tuition", "CBC assessment materials", "Library levy", "Sports levy"],
  },
  {
    level: "Junior Secondary (Grade 7 – 9)",
    termly: "KSh 8,200",
    annual: "KSh 24,600",
    includes: ["Tuition", "Laboratory levy", "ICT levy", "Library levy", "Sports levy", "Activity fee"],
  },
];

export default function Fees() {
  useEffect(() => {
    document.title = "School Fees | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="School Fees" subtitle="Transparent, affordable fee structure for quality CBC education." breadcrumbs={[{ label: "Admissions", href: "/admissions" }, { label: "School Fees" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="2024/2025 Fee Structure" title="School Fees by Level" subtitle="Our fees are reviewed annually and kept as affordable as possible to ensure access to quality education for all families." />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {feeStructure.map((f, i) => (
              <motion.div key={f.level} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                data-testid={`card-fees-${f.level.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="bg-[#6B1B2E] p-5 text-white">
                  <h3 className="font-heading font-bold text-lg">{f.level}</h3>
                </div>
                <div className="p-6">
                  <div className="flex justify-between mb-5">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Per Term</p>
                      <p className="font-heading font-bold text-2xl text-[#6B1B2E]">{f.termly}</p>
                    </div>
                    <div className="text-center border-l border-gray-100 pl-6">
                      <p className="text-xs text-gray-500 mb-1">Per Year</p>
                      <p className="font-heading font-bold text-2xl text-[#C8960C]">{f.annual}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2">Includes</p>
                  <ul className="space-y-1">
                    {f.includes.map((item) => (
                      <li key={item} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#C8960C] rounded-full flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 max-w-3xl mx-auto">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <h4 className="font-heading font-semibold text-gray-900 mb-3">Important Notes</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• School fees are payable at the beginning of each term (latest by end of Week 2).</li>
                <li>• Payments should be made via M-Pesa Paybill: <strong>Business No. 123456</strong>, Account: <strong>Student Admission No.</strong></li>
                <li>• Alternatively, pay via bank: <strong>Equity Bank, Njoro Branch, A/C: 0120345678901</strong></li>
                <li>• Bursary and scholarship applications are reviewed each January. Contact the office for details.</li>
                <li>• Learners with fee balances from the previous term may be required to clear before resuming.</li>
                <li>• The school does not charge extra for CBC learning materials beyond the stated levy.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
