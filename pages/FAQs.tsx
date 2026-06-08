import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  { q: "What curriculum does Bridan Sinendet follow?", a: "Bridan Sinendet Comprehensive School follows the Competency Based Curriculum (CBC), as mandated by the Kenya Ministry of Education. We implement CBC from Pre-Primary (PP1) through Junior Secondary School (Grade 9)." },
  { q: "What are the school's teaching hours?", a: "School runs from Monday to Friday. Lessons begin at 7:30 AM and end at 4:30 PM. The school gate opens at 7:00 AM and closes at 5:30 PM." },
  { q: "What is the school fees structure?", a: "Fees range from KSh 4,500 per term for Pre-Primary to KSh 8,200 per term for Junior Secondary. Visit our School Fees page for the complete 2024/2025 fee structure." },
  { q: "Do you offer bursaries or scholarships?", a: "Yes. We have a limited number of bursaries available for academically excellent learners from financially disadvantaged backgrounds. Applications are reviewed each January. Contact the school office for details." },
  { q: "How do I apply for admission?", a: "You can pick up an application form at the school office or download it from our Downloads page. Fill it in, attach the required documents, and submit at the office. Visit our Admissions page for the full process." },
  { q: "What co-curricular activities are available?", a: "We offer over 9 active clubs including Drama, Debate, STEM, Music, Young Farmers, Christian Union, Scouts, Journalism, and Environment Club. We also have competitive sports teams in football, volleyball, athletics, basketball, and rugby." },
  { q: "Does the school have a uniform?", a: "Yes. Our school uniform consists of a maroon sweater or blazer, white shirt, and dark grey trousers (boys) or dark grey skirt (girls). PE kit: maroon shorts/skirt and white T-shirt. Uniforms are available at the school tuckshop." },
  { q: "Is the school safe for my child?", a: "Learner safety is our absolute top priority. The school is fully fenced, with a staffed gate. All teachers are TSC registered and vetted. We have a zero-tolerance policy for bullying and have a designated Guidance & Counselling department." },
  { q: "How do you communicate with parents?", a: "We communicate via written letters, SMS, the school's WhatsApp parent groups, and termly parent-teacher meetings. Emergency communications go directly to the parent/guardian phone number on file." },
  { q: "What transport options are available?", a: "Bridan Sinendet is a day school. We do not provide school buses. Many families use the matatu routes serving Sinendet and surrounding areas. Some families arrange private transport sharing." },
];

export default function FAQs() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    document.title = "FAQs | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Frequently Asked Questions" subtitle="Find answers to common questions about Bridan Sinendet Comprehensive School." breadcrumbs={[{ label: "FAQs" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionHeader badge="Help Centre" title="Got Questions?" subtitle="We've answered the most common questions below. Still have questions? Contact us." />
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.05 }}
                className="border border-gray-200 rounded-2xl overflow-hidden"
                data-testid={`accordion-faq-${i}`}>
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="flex items-center justify-between w-full px-6 py-4 text-left font-heading font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                  data-testid={`button-faq-${i}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[#C8960C] font-bold text-sm w-6">{String(i + 1).padStart(2, "0")}</span>
                    {faq.q}
                  </span>
                  <FaChevronDown size={14} className={`flex-shrink-0 text-gray-400 transition-transform duration-200 ${openIdx === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openIdx === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-3">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
