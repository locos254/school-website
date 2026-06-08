import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  graduationYear: z.string().min(4),
  currentOccupation: z.string().optional(),
  message: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const spotlights = [
  { name: "Dr. Wanjiru Muthoni", year: "Class of 2018", occupation: "Medical Doctor, Kenyatta National Hospital", quote: "Bridan Sinendet gave me the discipline and values that carried me through medical school. I owe my success to my teachers here.", initials: "WM" },
  { name: "Eng. Otieno Opiyo", year: "Class of 2017", occupation: "Civil Engineer, Kenya National Highways Authority", quote: "The STEM foundation I received here sparked my love for engineering. I'm proud to build Kenya's infrastructure as a Bridan alumnus.", initials: "OO" },
  { name: "Ms. Zawadi Adhiambo", year: "Class of 2019", occupation: "Entrepreneur & Agribusiness Owner, Nakuru", quote: "The Young Farmers Club at Bridan Sinendet started my agricultural journey. Today I employ 15 people in my agribusiness.", initials: "ZA" },
];

export default function Alumni() {
  useEffect(() => {
    document.title = "Alumni | Bridan Sinendet Comprehensive School";
  }, []);
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    toast({ title: "Registration received!", description: `Welcome back, ${data.name}! We'll be in touch soon.` });
    reset();
  };

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6B1B2E]";

  return (
    <div>
      <PageHero title="Alumni" subtitle="Once a Bridan Sinendet student, always a member of the family." breadcrumbs={[{ label: "Alumni" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Alumni Spotlight" title="Where Are They Now?" subtitle="Our graduates are making their mark across Kenya and beyond." />
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {spotlights.map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-lg transition-all text-center"
                data-testid={`card-alumni-${i}`}>
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#6B1B2E] to-[#C8960C] flex items-center justify-center text-white font-bold text-xl mb-4">{s.initials}</div>
                <h3 className="font-heading font-bold text-gray-900">{s.name}</h3>
                <p className="text-[#C8960C] text-sm font-semibold mb-1">{s.year}</p>
                <p className="text-gray-500 text-xs mb-4">{s.occupation}</p>
                <p className="text-gray-600 text-sm italic leading-relaxed">"{s.quote}"</p>
              </motion.div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <SectionHeader badge="Join the Network" title="Register as an Alumnus" subtitle="Connect with your former classmates and stay part of the Bridan Sinendet story." />
            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="form-alumni-register">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input {...register("name")} placeholder="Full Name *" className={inputClass} data-testid="input-alumni-name" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">Name required</p>}
                  </div>
                  <div>
                    <input {...register("email")} type="email" placeholder="Email Address *" className={inputClass} data-testid="input-alumni-email" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">Valid email required</p>}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input {...register("graduationYear")} placeholder="Graduation Year *" className={inputClass} data-testid="input-alumni-year" />
                  <input {...register("currentOccupation")} placeholder="Current Occupation" className={inputClass} data-testid="input-alumni-occupation" />
                </div>
                <textarea {...register("message")} placeholder="Share a message for current students..." rows={3} className={inputClass + " resize-none"} data-testid="textarea-alumni-message" />
                <button type="submit" className="w-full bg-[#6B1B2E] text-white py-3 rounded-xl font-semibold hover:bg-[#4a1020] transition-colors" data-testid="button-alumni-register">
                  Register as Alumni
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
