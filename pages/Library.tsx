import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

export default function Library() {
  useEffect(() => {
    document.title = "Library | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="Library & Resource Centre" subtitle="A world of knowledge at your fingertips — the heart of learning at Bridan Sinendet." breadcrumbs={[{ label: "Student Life", href: "/student-life" }, { label: "Library" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-[#C8960C] font-semibold text-sm uppercase tracking-widest">Our Library</span>
              <h2 className="font-heading font-bold text-3xl text-gray-900 mt-2 mb-5">A Sanctuary for Curious Minds</h2>
              <p className="text-gray-600 leading-relaxed mb-4">The Bridan Sinendet Library and Resource Centre is one of the school's proudest facilities. With over 3,000 volumes covering fiction, non-fiction, reference, CBC textbooks, scientific journals, and Kenyan literature, it serves as the intellectual hub of the school.</p>
              <p className="text-gray-600 leading-relaxed mb-4">Open from 7:00 AM to 5:30 PM Monday through Friday, the library accommodates 40 learners at a time in a quiet, well-lit study environment. A dedicated reading corner for junior learners makes the space accessible and inviting for all ages.</p>
              <p className="text-gray-600 leading-relaxed">The library also hosts a digital resource section with access to online educational platforms, e-books, and research databases. Our Reading Culture initiative encourages every learner to read at least one book per term beyond their curriculum.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Total Books", value: "3,000+" },
                  { label: "Seating Capacity", value: "40 Learners" },
                  { label: "Daily Hours Open", value: "10.5 Hours" },
                  { label: "Digital Resources", value: "15 Platforms" },
                  { label: "New Acquisitions/Year", value: "200+ Books" },
                  { label: "Books Issued/Month", value: "350+ Issues" },
                ].map((s) => (
                  <div key={s.label} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                    <p className="font-heading font-bold text-2xl text-[#6B1B2E]">{s.value}</p>
                    <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <SectionHeader badge="Library Services" title="What We Offer" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Book Loans", desc: "Learners may borrow up to 2 books for 2 weeks. Staff may borrow up to 5 books." },
              { title: "Quiet Study Zone", desc: "Dedicated silent study area for individual and group revision." },
              { title: "Reading Programme", desc: "Guided reading initiatives, book reports, and termly reading competitions." },
              { title: "Research Support", desc: "Library staff assist learners with research projects and CBC assignments." },
            ].map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-[#6B1B2E] text-white rounded-2xl p-6">
                <h4 className="font-heading font-bold mb-2">{s.title}</h4>
                <p className="text-white/80 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
