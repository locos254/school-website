import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { useListEvents } from "@workspace/api-client-react";

function Countdown({ date }: { date: string }) {
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = new Date(date).getTime() - Date.now();
      if (diff <= 0) { setRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setRemaining({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, [date]);

  const parts = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Mins", value: remaining.minutes },
    { label: "Secs", value: remaining.seconds },
  ];

  return (
    <div className="flex gap-2">
      {parts.map((p) => (
        <div key={p.label} className="flex flex-col items-center bg-[#6B1B2E] text-white rounded-lg px-2 py-1.5 min-w-[42px]">
          <span className="font-heading font-bold text-lg leading-none">{String(p.value).padStart(2, "0")}</span>
          <span className="text-[9px] text-white/60 uppercase">{p.label}</span>
        </div>
      ))}
    </div>
  );
}

const categories = ["all", "academics", "sports", "arts", "admissions", "community"];

export default function Events() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: events, isLoading } = useListEvents();

  useEffect(() => {
    document.title = "Events | Bridan Sinendet Comprehensive School";
  }, []);

  const filtered = (events ?? []).filter((e) => activeCategory === "all" || e.category === activeCategory);

  return (
    <div>
      <PageHero title="Upcoming Events" subtitle="Don't miss these exciting events at Bridan Sinendet Comprehensive School." breadcrumbs={[{ label: "Events" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                data-testid={`button-events-cat-${cat}`}
                className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                  activeCategory === cat ? "bg-[#6B1B2E] text-white" : "bg-gray-100 text-gray-700 hover:bg-[#6B1B2E]/10"
                }`}>
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => <div key={i} className="bg-gray-100 rounded-2xl h-52 animate-pulse" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((ev, i) => {
                const d = new Date(ev.date);
                const isPast = d < new Date();
                return (
                  <motion.div key={ev.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }}
                    className={`bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow ${isPast ? "border-gray-100 opacity-70" : "border-gray-100"}`}
                    data-testid={`card-event-${ev.id}`}>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-shrink-0 w-16 h-16 bg-[#6B1B2E] rounded-xl flex flex-col items-center justify-center text-white">
                          <span className="font-bold text-2xl leading-none">{d.getDate()}</span>
                          <span className="text-[11px] text-white/70 uppercase">{d.toLocaleDateString("en-KE", { month: "short" })}</span>
                        </div>
                        <div className="flex-1">
                          <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded-full ${isPast ? "bg-gray-100 text-gray-500" : "bg-[#C8960C]/15 text-[#C8960C]"}`}>{isPast ? "Past Event" : ev.category}</span>
                          <h3 className="font-heading font-bold text-gray-900 mt-1">{ev.title}</h3>
                          <p className="text-gray-500 text-xs mt-1">{ev.location}</p>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{ev.description}</p>
                      {!isPast && (
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-gray-500">Starts in:</span>
                          <Countdown date={ev.date} />
                        </div>
                      )}
                      {ev.registrationOpen && !isPast && (
                        <button className="mt-3 bg-[#C8960C] text-white text-sm px-4 py-2 rounded-lg font-semibold hover:bg-[#a87a0a] transition-colors" data-testid={`button-event-register-${ev.id}`}>
                          Register Now
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
