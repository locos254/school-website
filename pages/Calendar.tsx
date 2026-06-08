import { useEffect } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

const terms = [
  {
    term: "Term 1 2025",
    opens: "Monday, 6 January 2025",
    closes: "Friday, 28 March 2025",
    weeks: 12,
    events: [
      { date: "6 Jan", event: "Term 1 Opens — All learners report" },
      { date: "12 Feb", event: "Grade 7 & 8 Mid-Term Formative Assessment" },
      { date: "14 Feb", event: "Mid-Term Break (1 day)" },
      { date: "7 Mar", event: "CBC Parents Information Forum" },
      { date: "24-28 Mar", event: "End of Term Examinations" },
      { date: "28 Mar", event: "Term 1 Closes — Prize Giving Day" },
    ],
  },
  {
    term: "Term 2 2025",
    opens: "Monday, 28 April 2025",
    closes: "Friday, 25 July 2025",
    weeks: 13,
    events: [
      { date: "28 Apr", event: "Term 2 Opens" },
      { date: "2 May", event: "Labour Day — School Holiday" },
      { date: "1 Jun", event: "Madaraka Day — School Holiday" },
      { date: "13 Jun", event: "Mid-Term Break begins" },
      { date: "16 Jun", event: "Term 2 resumes" },
      { date: "25 Jul", event: "Annual Sports Day" },
      { date: "12 Jul", event: "CBC Parents Sensitization Forum" },
      { date: "25 Jul", event: "Term 2 Closes" },
    ],
  },
  {
    term: "Term 3 2025",
    opens: "Monday, 1 September 2025",
    closes: "Friday, 7 November 2025",
    weeks: 10,
    events: [
      { date: "1 Sep", event: "Term 3 Opens" },
      { date: "5 Sep", event: "Inter-House Music & Drama Festival" },
      { date: "10 Oct", event: "Moi Day — School Holiday" },
      { date: "20 Oct", event: "Mashujaa Day — School Holiday" },
      { date: "16 Aug", event: "Open Day & School Exhibition" },
      { date: "3 Oct", event: "End of Term 2 Prize Giving Day" },
      { date: "7 Nov", event: "Term 3 Closes — Annual Prize Giving" },
    ],
  },
];

export default function Calendar() {
  useEffect(() => {
    document.title = "School Calendar | Bridan Sinendet Comprehensive School";
  }, []);

  return (
    <div>
      <PageHero title="School Calendar 2025" subtitle="Key dates, term schedules, and important events for the 2025 academic year." breadcrumbs={[{ label: "Calendar" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Academic Year 2025" title="Term Dates & Key Events" subtitle="Plan ahead with our full school calendar for the 2025 academic year." />
          <div className="grid lg:grid-cols-3 gap-8">
            {terms.map((t, i) => (
              <motion.div key={t.term} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
                data-testid={`card-term-${i}`}>
                <div className="bg-[#6B1B2E] p-5 text-white">
                  <h3 className="font-heading font-bold text-xl">{t.term}</h3>
                  <p className="text-white/70 text-sm mt-1">{t.weeks} weeks</p>
                </div>
                <div className="p-5">
                  <div className="flex justify-between text-sm mb-4 text-gray-500">
                    <span><strong className="text-gray-900">Opens:</strong> {t.opens}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-5 text-gray-500">
                    <span><strong className="text-gray-900">Closes:</strong> {t.closes}</span>
                  </div>
                  <p className="text-xs text-[#C8960C] font-semibold uppercase tracking-wide mb-3">Key Dates</p>
                  <ul className="space-y-2">
                    {t.events.map((ev) => (
                      <li key={ev.event} className="flex gap-3 text-sm">
                        <span className="flex-shrink-0 font-semibold text-[#6B1B2E] w-14">{ev.date}</span>
                        <span className="text-gray-600">{ev.event}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
