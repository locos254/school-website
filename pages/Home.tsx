import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { FaArrowRight, FaArrowLeft, FaPlay, FaGraduationCap, FaBook, FaTrophy, FaUsers, FaLaptop, FaCalendar, FaNewspaper, FaStar, FaQuoteLeft, FaPaperPlane } from "react-icons/fa";
import { MdSchool, MdSportsSoccer, MdLibraryBooks, MdComputer, MdScience } from "react-icons/md";
import { useListNews, useListEvents, useGetSchoolStats, useSubscribeNewsletter } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import SectionHeader from "@/components/SectionHeader";
import photo1 from "@assets/1761229224145_1780939187731.jpg";
import photo2 from "@assets/1761229239120_1780939187731.jpg";
import photo3 from "@assets/1761229244361_1780939187731.jpg";

const heroSlides = [
  {
    img: photo1,
    tag: "CBC Curriculum · Sinendet, Njoro",
    heading1: "BRIDAN SINENDET",
    heading2: "COMPREHENSIVE SCHOOL",
    sub: "Nurturing Excellence, Building Tomorrow's Leaders",
    body: "A premier Competency Based Curriculum school delivering world-class education to the youth of Njoro and beyond.",
  },
  {
    img: photo2,
    tag: "Nakuru County, Kenya",
    heading1: "EXCELLENCE IN",
    heading2: "EDUCATION & CHARACTER",
    sub: "Where Every Learner Discovers Their Potential",
    body: "From Pre-Primary through Junior Secondary — holistic development in a safe, nurturing environment guided by TSC-registered educators.",
  },
  {
    img: photo3,
    tag: "Open Admissions · 2025",
    heading1: "JOIN THE BRIDAN",
    heading2: "SINENDET FAMILY",
    sub: "Admissions Open for the 2025/2026 Academic Year",
    body: "We welcome learners from PP1 to Grade 9. Experience outstanding academic results, vibrant sports, and rich co-curricular life.",
  },
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number, dir: number) => {
    setDirection(dir);
    setCurrent(idx);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % heroSlides.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + heroSlides.length) % heroSlides.length, -1);
  }, [current, goTo]);

  useEffect(() => {
    timerRef.current = setInterval(next, 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next]);

  const slide = heroSlides[current];

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden -mt-[calc(36px+5rem)]">
      {/* Sliding background images */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.03 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{
            backgroundImage: `url(${slide.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>

      {/* Cinematic multi-layer overlay — maroon+dark blend like Photoshop */}
      <div className="absolute inset-0 z-[1]"
        style={{
          background: "linear-gradient(to bottom, rgba(26,10,16,0.72) 0%, rgba(107,27,46,0.60) 40%, rgba(26,10,16,0.82) 100%)"
        }} />
      <div className="absolute inset-0 z-[2]"
        style={{
          background: "linear-gradient(105deg, rgba(107,27,46,0.55) 0%, transparent 60%, rgba(200,150,12,0.18) 100%)"
        }} />

      {/* Noise texture for film-grain feel */}
      <div className="absolute inset-0 z-[3] opacity-[0.04]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "128px" }} />

      {/* Gold accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 z-[10]"
        style={{ background: "linear-gradient(to right, transparent, #C8960C 30%, #C8960C 70%, transparent)" }} />

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-[10] text-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="inline-block bg-[#C8960C]/25 border border-[#C8960C]/50 text-[#C8960C] text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-full mb-5 tracking-widest uppercase backdrop-blur-sm"
            >
              {slide.tag}
            </motion.span>

            <h1 className="font-heading font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-5 leading-tight drop-shadow-2xl">
              {slide.heading1}
              <br />
              <span className="text-[#C8960C]">{slide.heading2}</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-3 font-light drop-shadow-lg">
              {slide.sub}
            </p>

            <p className="text-white/65 mb-10 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              {slide.body}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 bg-[#C8960C] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#a87a0a] transition-all duration-300 shadow-xl hover:shadow-[#C8960C]/40 hover:-translate-y-0.5 w-full sm:w-auto justify-center"
                data-testid="link-hero-apply"
              >
                Apply Now <FaArrowRight size={15} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-2 border-white/40 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:-translate-y-0.5 w-full sm:w-auto justify-center"
                data-testid="link-hero-explore"
              >
                <FaPlay size={13} /> Explore School
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[15] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/25 transition-all duration-200 hover:scale-105"
        aria-label="Previous slide"
      >
        <FaArrowLeft size={14} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[15] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/25 transition-all duration-200 hover:scale-105"
        aria-label="Next slide"
      >
        <FaArrowRight size={14} />
      </button>

      {/* Slide dots + counter */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[15] flex flex-col items-center gap-3">
        <div className="flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? 1 : -1)}
              className={`transition-all duration-400 rounded-full ${i === current ? "w-8 h-2.5 bg-[#C8960C]" : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
        <span className="text-white/40 text-xs tracking-widest font-light">
          {String(current + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
        </span>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 right-6 sm:right-10 z-[15]"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <div className="w-5 h-8 border border-white/30 rounded-full flex items-start justify-center pt-1.5">
          <div className="w-0.5 h-1.5 bg-white/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 2000, bounce: 0 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (inView) motionVal.set(value);
  }, [inView, value, motionVal]);

  useEffect(() => {
    spring.on("change", (v) => setDisplay(Math.floor(v).toLocaleString()));
  }, [spring]);

  return <span ref={ref}>{display}{suffix}</span>;
}

const whyCards = [
  { icon: FaGraduationCap, title: "Academic Excellence", desc: "Consistent top performance in CBC assessments across Nakuru County with 87% achieving 'Exceeds Expectation'." },
  { icon: FaUsers, title: "Qualified Teachers", desc: "TSC-registered educators with deep expertise in CBC pedagogy and learner-centered teaching approaches." },
  { icon: MdLibraryBooks, title: "CBC Curriculum", desc: "Full Competency Based Curriculum implementation from PP1 through Junior Secondary School (Grade 9)." },
  { icon: FaLaptop, title: "Technology Integration", desc: "Modern 30-computer ICT laboratory with internet access, supporting digital literacy and STEM learning." },
  { icon: FaTrophy, title: "Sports & Arts", desc: "County and regional champions in football, athletics, drama, and music. Holistic co-curricular development." },
  { icon: FaBook, title: "Character Development", desc: "Values-based education fostering integrity, responsibility, and lifelong love for learning in every learner." },
];

const testimonials = [
  { name: "Mrs. Wanjiku Kariuki", role: "Parent, Grade 7 Learner", text: "Since joining Bridan Sinendet, my daughter has transformed completely. The teachers care deeply, and the CBC approach has made learning enjoyable for her." },
  { name: "Mr. Otieno Ochieng", role: "Parent, Grade 9 Learner", text: "My son is on the science congress winning team this year. I never imagined he would love science this much. This school nurtures every child's potential." },
  { name: "Zawadi Njoroge", role: "Grade 9 Learner", text: "I love how our teachers challenge us to think critically. The computer lab and library are amazing resources that have really helped my studies." },
  { name: "Akinyi Adhiambo", role: "Alumni, Class of 2023", text: "Bridan Sinendet gave me the foundation to succeed. The values and discipline I learned here continue to guide me every day. I am proud to be an alumna." },
  { name: "Mr. Kamau Mwangi", role: "Parent, Two Children Enrolled", text: "Both my children are enrolled here and I am very satisfied with the quality of education. The school communicates well and involves parents in their children's learning." },
];

const facilities = [
  { icon: MdLibraryBooks, name: "Library", desc: "3,000+ volumes, study zones, digital resources", href: "/library" },
  { icon: MdComputer, name: "Computer Lab", desc: "30 modern computers, high-speed internet", href: "/ict" },
  { icon: MdScience, name: "Science Labs", desc: "Physics, Chemistry & Biology laboratories", href: "/facilities" },
  { icon: MdSchool, name: "Smart Classrooms", desc: "18 well-equipped, ventilated learning spaces", href: "/facilities" },
  { icon: MdSportsSoccer, name: "Sports Grounds", desc: "Football pitch, athletics track, volleyball courts", href: "/sports" },
];

export default function Home() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [subEmail, setSubEmail] = useState("");
  const [subName, setSubName] = useState("");
  const { data: news } = useListNews({ limit: 3 });
  const { data: events } = useListEvents({ upcoming: true });
  const { data: stats } = useGetSchoolStats();
  const subscribe = useSubscribeNewsletter();
  const { toast } = useToast();

  useEffect(() => {
    document.title = "Bridan Sinendet Comprehensive School | Nurturing Excellence";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Bridan Sinendet Comprehensive School — a premier CBC school in Sinendet, Njoro, Nakuru County, Kenya. Nurturing excellence and building tomorrow's leaders.");
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTestimonialIdx(i => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await subscribe.mutateAsync({ data: { email: subEmail, name: subName, category: "community" } });
      toast({ title: "Subscribed!", description: "Welcome to the Bridan Sinendet family!" });
      setSubEmail(""); setSubName("");
    } catch {
      toast({ title: "Already subscribed", description: "This email is already on our list.", variant: "destructive" });
    }
  };

  return (
    <div>
      {/* HERO — full-screen image carousel */}
      <HeroCarousel />

      {/* STATS */}
      <section className="bg-[#6B1B2E] text-white py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {[
              { label: "Students", value: stats?.students ?? 487 },
              { label: "Teachers", value: stats?.teachers ?? 32 },
              { label: "Classrooms", value: stats?.classrooms ?? 18 },
              { label: "Graduates", value: stats?.graduates ?? 1240 },
              { label: "Awards", value: stats?.awards ?? 56 },
              { label: "Years of Excellence", value: stats?.yearsOfExcellence ?? 12, suffix: "+" },
            ].map((s) => (
              <div key={s.label} className="border-r border-white/10 last:border-r-0 px-2">
                <div className="font-heading font-bold text-3xl text-[#C8960C]">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-white/70 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader badge="From Our Leaders" title="A Message of Welcome" subtitle="Hear from the dedicated educators who lead Bridan Sinendet Comprehensive School with vision and purpose." />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { name: "Mr. Wamai", title: "Headteacher", message: "Welcome to Bridan Sinendet Comprehensive School. Our commitment is to provide every learner with a stimulating, safe, and supportive environment where they can discover their full potential. Through the Competency Based Curriculum, we prepare our students not just for examinations, but for life. I invite you to partner with us in this transformative journey." },
              { name: "Mr. Simon", title: "Deputy Headteacher", message: "At Bridan Sinendet, we believe that education is a partnership between teachers, learners, and parents. Our team works tirelessly to implement the CBC curriculum with creativity and dedication. Every child here matters — their welfare, their learning, and their future. We are building tomorrow's leaders one lesson at a time." },
            ].map((leader) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                data-testid={`card-leader-${leader.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6B1B2E] to-[#C8960C] flex items-center justify-center text-white font-heading font-bold text-xl">
                    {leader.name.split(" ")[1]?.[0] ?? leader.name[0]}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-gray-900">{leader.name}</h3>
                    <span className="text-[#C8960C] text-sm font-semibold">{leader.title}</span>
                  </div>
                </div>
                <FaQuoteLeft className="text-[#C8960C]/30 mb-3" size={24} />
                <p className="text-gray-600 leading-relaxed text-sm">{leader.message}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Why Choose Us" title="Excellence in Every Dimension" subtitle="We go beyond academics to nurture confident, creative, and compassionate citizens of Kenya and the world." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default"
                data-testid={`card-why-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="w-14 h-14 rounded-xl bg-[#6B1B2E]/10 group-hover:bg-[#6B1B2E] flex items-center justify-center mb-4 transition-colors duration-300">
                  <card.icon className="text-[#6B1B2E] group-hover:text-white transition-colors duration-300" size={24} />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Our Community" title="Life at Bridan Sinendet" subtitle="A glimpse into the vibrant, joyful, and purposeful life of our school community." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[
              { src: photo1, alt: "Bridan Sinendet students on school grounds", span: "md:row-span-1" },
              { src: photo3, alt: "Female students in school uniform", span: "md:row-span-1" },
              { src: photo2, alt: "Senior students group photo", span: "md:row-span-1" },
            ].map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="overflow-hidden rounded-2xl aspect-[4/3] relative group"
                data-testid={`img-gallery-preview-${i}`}
              >
                <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a10]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/gallery" className="inline-flex items-center gap-2 bg-[#6B1B2E] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#4a1020] transition-colors" data-testid="link-view-gallery">
              View Full Gallery <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Our Facilities" title="World-Class Learning Environment" subtitle="State-of-the-art facilities designed to inspire learning, creativity, and excellence." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {facilities.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link href={f.href} data-testid={`card-facility-${f.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <div className="group bg-white border border-gray-100 rounded-2xl p-6 text-center hover:border-[#6B1B2E] hover:shadow-lg transition-all duration-300 h-full">
                    <div className="w-14 h-14 mx-auto rounded-xl bg-[#6B1B2E]/10 group-hover:bg-[#6B1B2E] flex items-center justify-center mb-3 transition-colors">
                      <f.icon className="text-[#6B1B2E] group-hover:text-white transition-colors" size={26} />
                    </div>
                    <h4 className="font-heading font-semibold text-gray-900 mb-1">{f.name}</h4>
                    <p className="text-gray-500 text-xs">{f.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Latest Updates" title="News & Announcements" subtitle="Stay informed about what's happening at Bridan Sinendet Comprehensive School." />
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {(news ?? []).slice(0, 3).map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-testid={`card-news-${article.id}`}
              >
                <Link href={`/news/${article.id}`}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <span className="absolute top-3 left-3 bg-[#6B1B2E] text-white text-xs px-3 py-1 rounded-full capitalize">{article.category}</span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-xs text-gray-400 mb-2">{new Date(article.publishedAt).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" })}</p>
                      <h3 className="font-heading font-semibold text-gray-900 mb-2 flex-1">{article.title}</h3>
                      <p className="text-gray-500 text-sm line-clamp-2">{article.excerpt}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/news" className="inline-flex items-center gap-2 border-2 border-[#6B1B2E] text-[#6B1B2E] px-6 py-3 rounded-xl font-semibold hover:bg-[#6B1B2E] hover:text-white transition-colors" data-testid="link-all-news">
              All News & Updates <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Upcoming Events" title="Mark Your Calendar" subtitle="Don't miss these exciting upcoming events at Bridan Sinendet Comprehensive School." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {(events ?? []).slice(0, 3).map((ev, i) => {
              const d = new Date(ev.date);
              return (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                  data-testid={`card-event-${ev.id}`}
                >
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-14 h-14 bg-[#6B1B2E] rounded-xl flex flex-col items-center justify-center text-white">
                      <span className="font-bold text-xl leading-none">{d.getDate()}</span>
                      <span className="text-[10px] text-white/70 uppercase">{d.toLocaleDateString("en-KE", { month: "short" })}</span>
                    </div>
                    <div className="flex-1">
                      <span className="text-xs text-[#C8960C] font-semibold uppercase tracking-wide">{ev.category}</span>
                      <h4 className="font-heading font-semibold text-gray-900 mt-0.5 mb-1">{ev.title}</h4>
                      <p className="text-gray-500 text-xs mb-2 line-clamp-2">{ev.description}</p>
                      <p className="text-xs text-gray-400">{ev.location}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center">
            <Link href="/events" className="inline-flex items-center gap-2 border-2 border-[#6B1B2E] text-[#6B1B2E] px-6 py-3 rounded-xl font-semibold hover:bg-[#6B1B2E] hover:text-white transition-colors" data-testid="link-all-events">
              All Events <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #4a1020, #6B1B2E)" }}>
        <div className="container mx-auto px-4">
          <SectionHeader badge="Testimonials" title="What Our Community Says" light />
          <div className="max-w-2xl mx-auto relative">
            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center"
              data-testid="card-testimonial"
            >
              <FaQuoteLeft className="text-[#C8960C] mx-auto mb-4" size={28} />
              <p className="text-white text-lg leading-relaxed mb-6">"{testimonials[testimonialIdx].text}"</p>
              <div>
                <p className="font-heading font-semibold text-white">{testimonials[testimonialIdx].name}</p>
                <p className="text-[#C8960C] text-sm">{testimonials[testimonialIdx].role}</p>
              </div>
            </motion.div>
            <div className="flex justify-center gap-2 mt-5">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setTestimonialIdx(i)} data-testid={`button-testimonial-dot-${i}`}
                  className={`w-2 h-2 rounded-full transition-all ${i === testimonialIdx ? "w-6 bg-[#C8960C]" : "bg-white/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block bg-[#6B1B2E]/10 text-[#6B1B2E] text-xs font-semibold px-4 py-1 rounded-full uppercase tracking-widest mb-4">Newsletter</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-4">Stay in the Loop</h2>
            <p className="text-gray-500 mb-8">Subscribe to receive school news, event reminders, CBC updates, and important announcements directly in your inbox.</p>
            <form onSubmit={handleSubscribe} className="space-y-3" data-testid="form-newsletter-home">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Your full name"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  required
                  data-testid="input-newsletter-name"
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6B1B2E] focus:ring-1 focus:ring-[#6B1B2E]/30"
                />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  required
                  data-testid="input-newsletter-email"
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6B1B2E] focus:ring-1 focus:ring-[#6B1B2E]/30"
                />
              </div>
              <button
                type="submit"
                disabled={subscribe.isPending}
                data-testid="button-newsletter-subscribe"
                className="w-full sm:w-auto bg-[#6B1B2E] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#4a1020] transition-colors flex items-center gap-2 justify-center disabled:opacity-60"
              >
                <FaPaperPlane size={14} />
                {subscribe.isPending ? "Subscribing..." : "Subscribe Now"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #C8960C, #a87a0a)" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-white mb-4">
              Ready to Join Our School?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Give your child the best start in life. Join the Bridan Sinendet family today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/admissions" className="bg-white text-[#6B1B2E] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors" data-testid="link-cta-apply">
                Apply Now
              </Link>
              <Link href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors" data-testid="link-cta-contact">
                Contact Us
              </Link>
              <Link href="/about" className="border-2 border-white/40 text-white/90 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors" data-testid="link-cta-visit">
                Visit School
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
