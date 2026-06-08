import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { useSubscribeNewsletter, useUnsubscribeNewsletter } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const subSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  category: z.enum(["community", "parents", "staff", "alumni", "general"]).default("general"),
});
const unsubSchema = z.object({ email: z.string().email("Valid email required") });

type SubData = z.infer<typeof subSchema>;
type UnsubData = z.infer<typeof unsubSchema>;

export default function Newsletter() {
  const [tab, setTab] = useState<"subscribe" | "unsubscribe">("subscribe");
  const { toast } = useToast();
  const subscribe = useSubscribeNewsletter();
  const unsubscribe = useUnsubscribeNewsletter();

  const subForm = useForm<SubData>({ resolver: zodResolver(subSchema), defaultValues: { category: "general" } });
  const unsubForm = useForm<UnsubData>({ resolver: zodResolver(unsubSchema) });

  useEffect(() => {
    document.title = "Newsletter | Bridan Sinendet Comprehensive School";
  }, []);

  const onSubscribe = async (data: SubData) => {
    try {
      await subscribe.mutateAsync({ data: { ...data, phone: data.phone || null } });
      toast({ title: "Subscribed!", description: "You're now on our mailing list. Welcome!" });
      subForm.reset();
    } catch {
      toast({ title: "Already subscribed", description: "This email is already on our list.", variant: "destructive" });
    }
  };

  const onUnsubscribe = async (data: UnsubData) => {
    try {
      await unsubscribe.mutateAsync({ data });
      toast({ title: "Unsubscribed", description: "You have been removed from our mailing list." });
      unsubForm.reset();
    } catch {
      toast({ title: "Not found", description: "This email is not on our list.", variant: "destructive" });
    }
  };

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6B1B2E]";

  return (
    <div>
      <PageHero title="Newsletter" subtitle="Stay connected with the Bridan Sinendet Comprehensive School community." breadcrumbs={[{ label: "Newsletter" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-xl">
          <div className="flex gap-2 mb-8 bg-gray-100 p-1.5 rounded-xl">
            <button onClick={() => setTab("subscribe")} data-testid="button-tab-subscribe"
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === "subscribe" ? "bg-white text-[#6B1B2E] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              Subscribe
            </button>
            <button onClick={() => setTab("unsubscribe")} data-testid="button-tab-unsubscribe"
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === "unsubscribe" ? "bg-white text-[#6B1B2E] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              Unsubscribe
            </button>
          </div>

          {tab === "subscribe" ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">Join Our Mailing List</h3>
                <p className="text-gray-500 text-sm mb-6">Get school news, event reminders, and CBC updates directly in your inbox.</p>
                <form onSubmit={subForm.handleSubmit(onSubscribe)} className="space-y-4" data-testid="form-newsletter-subscribe">
                  <input {...subForm.register("name")} placeholder="Full Name *" className={inputClass} data-testid="input-sub-name" />
                  {subForm.formState.errors.name && <p className="text-red-500 text-xs">Name required</p>}
                  <input {...subForm.register("email")} type="email" placeholder="Email Address *" className={inputClass} data-testid="input-sub-email" />
                  {subForm.formState.errors.email && <p className="text-red-500 text-xs">Valid email required</p>}
                  <input {...subForm.register("phone")} placeholder="Phone Number (optional)" className={inputClass} data-testid="input-sub-phone" />
                  <select {...subForm.register("category")} className={inputClass} data-testid="select-sub-category">
                    <option value="general">General</option>
                    <option value="parents">Parent / Guardian</option>
                    <option value="alumni">Alumni</option>
                    <option value="community">Community Member</option>
                    <option value="staff">Staff</option>
                  </select>
                  <button type="submit" disabled={subscribe.isPending} className="w-full bg-[#6B1B2E] text-white py-3 rounded-xl font-semibold hover:bg-[#4a1020] transition-colors disabled:opacity-60" data-testid="button-subscribe-submit">
                    {subscribe.isPending ? "Subscribing..." : "Subscribe Now"}
                  </button>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">Unsubscribe</h3>
                <p className="text-gray-500 text-sm mb-6">Enter your email address to remove yourself from our mailing list.</p>
                <form onSubmit={unsubForm.handleSubmit(onUnsubscribe)} className="space-y-4" data-testid="form-newsletter-unsubscribe">
                  <input {...unsubForm.register("email")} type="email" placeholder="Email Address *" className={inputClass} data-testid="input-unsub-email" />
                  {unsubForm.formState.errors.email && <p className="text-red-500 text-xs">Valid email required</p>}
                  <button type="submit" disabled={unsubscribe.isPending} className="w-full bg-gray-700 text-white py-3 rounded-xl font-semibold hover:bg-gray-900 transition-colors disabled:opacity-60" data-testid="button-unsubscribe-submit">
                    {unsubscribe.isPending ? "Processing..." : "Unsubscribe"}
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
