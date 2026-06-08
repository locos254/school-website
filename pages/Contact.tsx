import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebook, FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  category: z.enum(["general", "admissions", "fees", "academics", "other"]).default("general"),
});

type FormData = z.infer<typeof schema>;

export default function Contact() {
  const { toast } = useToast();
  const submit = useSubmitContact();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { category: "general" } });

  useEffect(() => {
    document.title = "Contact Us | Bridan Sinendet Comprehensive School";
  }, []);

  const onSubmit = async (data: FormData) => {
    try {
      await submit.mutateAsync({ data: { ...data, phone: data.phone || null } });
      toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
      reset();
    } catch {
      toast({ title: "Error", description: "Could not send message. Please try again.", variant: "destructive" });
    }
  };

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6B1B2E] focus:ring-1 focus:ring-[#6B1B2E]/20 transition-all";
  const errorClass = "text-red-500 text-xs mt-1";

  return (
    <div>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you. Reach out to us through any of the channels below." breadcrumbs={[{ label: "Contact" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <SectionHeader badge="Get In Touch" title="We're Here to Help" />
              <div className="space-y-6">
                {[
                  { icon: FaMapMarkerAlt, title: "Physical Address", lines: ["Bridan Sinendet Comprehensive School", "Sinendet, Njoro Sub-County", "Nakuru County, Kenya"] },
                  { icon: FaPhone, title: "Phone Numbers", lines: ["+254 712 345 678 (Main)", "+254 733 456 789 (Admissions)", "+254 722 567 890 (Administration)"] },
                  { icon: FaEnvelope, title: "Email Addresses", lines: ["info@bridansinendet.sc.ke", "admissions@bridansinendet.sc.ke", "headteacher@bridansinendet.sc.ke"] },
                  { icon: FaClock, title: "Office Hours", lines: ["Monday – Friday: 7:30 AM – 5:00 PM", "Saturday: 8:00 AM – 12:00 PM", "Closed on Sundays and Public Holidays"] },
                ].map(({ icon: Icon, title, lines }) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex-shrink-0 w-11 h-11 bg-[#6B1B2E]/10 rounded-xl flex items-center justify-center">
                      <Icon className="text-[#6B1B2E]" size={18} />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-gray-900 mb-1">{title}</h4>
                      {lines.map((l) => <p key={l} className="text-gray-500 text-sm">{l}</p>)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-8">
                {[FaFacebook, FaTwitter, FaInstagram, FaWhatsapp].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-[#6B1B2E] text-white rounded-full flex items-center justify-center hover:bg-[#C8960C] transition-colors" data-testid={`link-social-contact-${i}`}>
                    <Icon size={15} />
                  </a>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-8 bg-gray-100 rounded-2xl overflow-hidden h-56 flex items-center justify-center border border-gray-200">
                <div className="text-center text-gray-500">
                  <FaMapMarkerAlt size={36} className="mx-auto mb-2 text-[#6B1B2E]" />
                  <p className="font-semibold text-sm">Sinendet, Njoro, Nakuru</p>
                  <p className="text-xs">-0.3273, 35.9385</p>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="form-contact">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input {...register("name")} placeholder="Full Name *" className={inputClass} data-testid="input-contact-name" />
                      {errors.name && <p className={errorClass}>{errors.name.message}</p>}
                    </div>
                    <div>
                      <input {...register("email")} placeholder="Email Address *" type="email" className={inputClass} data-testid="input-contact-email" />
                      {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input {...register("phone")} placeholder="Phone (optional)" className={inputClass} data-testid="input-contact-phone" />
                    <div>
                      <select {...register("category")} className={inputClass} data-testid="select-contact-category">
                        <option value="general">General Enquiry</option>
                        <option value="admissions">Admissions</option>
                        <option value="fees">School Fees</option>
                        <option value="academics">Academics</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <input {...register("subject")} placeholder="Subject *" className={inputClass} data-testid="input-contact-subject" />
                    {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
                  </div>
                  <div>
                    <textarea {...register("message")} placeholder="Your message... *" rows={5} className={inputClass + " resize-none"} data-testid="textarea-contact-message" />
                    {errors.message && <p className={errorClass}>{errors.message.message}</p>}
                  </div>
                  <button type="submit" disabled={submit.isPending} className="w-full bg-[#6B1B2E] text-white py-3.5 rounded-xl font-semibold hover:bg-[#4a1020] transition-colors disabled:opacity-60" data-testid="button-contact-submit">
                    {submit.isPending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
