import { Link } from "wouter";
import { useState } from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import SchoolLogo from "./SchoolLogo";
import { useSubscribeNewsletter } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const footerLinks = {
  "Quick Links": [
    { label: "About Us", href: "/about" },
    { label: "Admissions", href: "/admissions" },
    { label: "School Fees", href: "/fees" },
    { label: "Academic Programs", href: "/academics" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  "Academics": [
    { label: "CBC Curriculum", href: "/cbc" },
    { label: "Junior School", href: "/junior-school" },
    { label: "Senior School", href: "/senior-school" },
    { label: "Departments", href: "/departments" },
    { label: "ICT & Innovation", href: "/ict" },
    { label: "School Calendar", href: "/calendar" },
  ],
  "Student Life": [
    { label: "Sports & Games", href: "/sports" },
    { label: "Clubs & Societies", href: "/clubs" },
    { label: "Library", href: "/library" },
    { label: "Health Dept.", href: "/health" },
    { label: "Guidance & Counselling", href: "/guidance" },
    { label: "Alumni", href: "/alumni" },
  ],
  "Information": [
    { label: "News & Updates", href: "/news" },
    { label: "Upcoming Events", href: "/events" },
    { label: "School Rules", href: "/rules" },
    { label: "Downloads", href: "/downloads" },
    { label: "FAQs", href: "/faqs" },
    { label: "Careers", href: "/careers" },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const subscribe = useSubscribeNewsletter();
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    try {
      await subscribe.mutateAsync({ data: { email, name, category: "community" } });
      toast({ title: "Subscribed!", description: "Thank you for subscribing to our newsletter." });
      setEmail("");
      setName("");
    } catch {
      toast({ title: "Could not subscribe", description: "Please try again later.", variant: "destructive" });
    }
  };

  return (
    <footer className="bg-[#1a0a10] text-white">
      {/* Main footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* School info */}
          <div className="lg:col-span-2">
            <SchoolLogo size={52} showText className="mb-4 [&_span]:text-white [&_span:last-child]:text-[#C8960C]" />
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Nurturing excellence and building tomorrow's leaders through quality CBC education in the heart of Njoro, Nakuru County.
            </p>
            <p className="text-[#C8960C] font-heading font-semibold text-sm italic mb-6">
              "Knowledge, Character, Excellence"
            </p>
            {/* Contact */}
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-[#C8960C] mt-0.5 flex-shrink-0" size={14} />
                <span>Sinendet, Njoro Sub-County, Nakuru County, Kenya</span>
              </div>
              <div className="flex items-center gap-2">
                <FaPhone className="text-[#C8960C] flex-shrink-0" size={13} />
                <span>+254 712 345 678</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-[#C8960C] flex-shrink-0" size={13} />
                <span>info@bridansinendet.sc.ke</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-5">
              {[
                { icon: FaFacebook, href: "#", label: "Facebook" },
                { icon: FaTwitter, href: "#", label: "Twitter" },
                { icon: FaInstagram, href: "#", label: "Instagram" },
                { icon: FaYoutube, href: "#", label: "YouTube" },
                { icon: FaWhatsapp, href: "#", label: "WhatsApp" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  data-testid={`link-social-${label.toLowerCase()}`}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C8960C] transition-colors duration-300"
                  aria-label={label}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#C8960C] mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/60 text-sm hover:text-[#C8960C] transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="font-heading font-semibold text-lg mb-2 text-white">Subscribe to Our Newsletter</h4>
            <p className="text-white/50 text-sm mb-5">Get school news, events, and updates delivered to your inbox.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3" data-testid="form-footer-newsletter">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                data-testid="input-footer-name"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#C8960C]"
              />
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-footer-email"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#C8960C]"
              />
              <button
                type="submit"
                disabled={subscribe.isPending}
                data-testid="button-footer-subscribe"
                className="bg-[#C8960C] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#a87a0a] transition-colors flex items-center gap-2 disabled:opacity-60"
              >
                <FaPaperPlane size={13} />
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>© 2024 Bridan Sinendet Comprehensive School. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/rules" className="hover:text-[#C8960C] transition-colors">School Rules</Link>
            <Link href="/faqs" className="hover:text-[#C8960C] transition-colors">FAQs</Link>
            <Link href="/contact" className="hover:text-[#C8960C] transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
