import { useEffect } from "react";
import { useParams } from "wouter";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";

const departmentData: Record<string, {
  name: string;
  description: string;
  subjects: string[];
  staff: { name: string; subject: string; qualification: string }[];
  achievements: string[];
  activities: string[];
}> = {
  mathematics: {
    name: "Mathematics Department",
    description: "The Mathematics Department is dedicated to developing confident, capable mathematical thinkers. We use CBC's activity-based approach to make mathematics engaging, relevant, and applicable to everyday life.",
    subjects: ["Basic Mathematics", "Algebra & Geometry", "Statistics & Probability", "Calculus Foundations", "Financial Mathematics"],
    staff: [
      { name: "Mr. Kariuki Muthomi", subject: "Head of Mathematics", qualification: "B.Ed Mathematics, Kenyatta University" },
      { name: "Ms. Achieng Odhiambo", subject: "Grade 7–9 Mathematics", qualification: "B.Sc Mathematics, University of Nairobi" },
      { name: "Mr. Mutua Kioko", subject: "Grade 4–6 Mathematics", qualification: "B.Ed Primary, Egerton University" },
    ],
    achievements: ["Nakuru County Mathematics Olympiad — 3rd Place 2023", "100% pass rate in CBC Grade 6 Mathematics Assessment 2023", "Inter-school Mathematics Quiz Champions, Njoro Sub-County 2022"],
    activities: ["Mathematics Club (weekly problem-solving sessions)", "Mathematics Olympiad preparation", "Peer tutoring programme", "Real-world mathematics projects"],
  },
  sciences: {
    name: "Sciences Department",
    description: "The Sciences Department brings the natural world to life through hands-on laboratory work, field investigations, and inquiry-based learning. We won the Nakuru County Science Congress two consecutive years.",
    subjects: ["Integrated Science (Grade 7)", "Biology", "Chemistry", "Physics", "Environmental Science"],
    staff: [
      { name: "Mr. Waweru Ngugi", subject: "Head of Sciences & Chemistry", qualification: "B.Sc Chemistry, University of Nairobi" },
      { name: "Ms. Nafisa Hassan", subject: "Biology", qualification: "B.Ed Biology, Pwani University" },
      { name: "Mr. Otieno Opiyo", subject: "Physics", qualification: "B.Sc Physics, Egerton University" },
    ],
    achievements: ["Nakuru County Science Congress Champions — 2022 & 2023", "National Environment Schools Award Finalist 2023", "90% of JSS learners achieve Exceeds Expectation in Integrated Science"],
    activities: ["Science Congress Club", "Environmental Science projects", "School garden & greenhouse", "Inter-school science exhibitions"],
  },
  languages: {
    name: "Languages Department",
    description: "Strong communication is the foundation of all learning. Our Languages Department develops confident, eloquent communicators in English, Kiswahili, and Mother Tongue through the CBC framework.",
    subjects: ["English Language", "Kiswahili Language", "Mother Tongue / Sign Language", "Creative Writing", "Public Speaking"],
    staff: [
      { name: "Ms. Wanjiku Kamau", subject: "Head of Languages & English", qualification: "B.Ed English, Kenyatta University" },
      { name: "Mr. Hamisi Mwangi", subject: "Kiswahili", qualification: "B.Ed Kiswahili, Egerton University" },
      { name: "Mrs. Cherotich Korir", subject: "Mother Tongue & ECD Languages", qualification: "B.Ed Early Childhood, University of Nairobi" },
    ],
    achievements: ["Nakuru County Debate Champions 2023", "Drama Gold Award — Cultural Festival 2023", "National Essay Competition Finalist 2022"],
    activities: ["Debate Club", "Journalism Club", "Drama Club", "School Magazine editorial team", "Public speaking competitions"],
  },
  "social-sciences": {
    name: "Social Sciences Department",
    description: "Understanding our world — past, present, and future — is the mission of our Social Sciences Department. We develop informed, empathetic, and patriotic Kenyan citizens.",
    subjects: ["Social Studies", "History", "Geography", "Citizenship Education", "Business Studies"],
    staff: [
      { name: "Mr. Njoroge Waweru", subject: "Head of Social Sciences", qualification: "B.Ed History & Geography, Maseno University" },
      { name: "Ms. Atieno Akinyi", subject: "Geography & Environment", qualification: "B.Sc Environmental Geography, Kenyatta University" },
    ],
    achievements: ["Best Social Studies Project — Sub-County Exhibition 2023", "Geography field trip to Nakuru National Park recognized by KWS", "Community service award from Njoro Sub-County"],
    activities: ["Geography field trips", "History drama performances", "Community mapping projects", "Civic education initiatives"],
  },
  technical: {
    name: "Technical Subjects Department",
    description: "Practical, hands-on learning that connects classroom knowledge to real-world skills. Our technical subjects prepare learners for both further education and entrepreneurship.",
    subjects: ["Home Science", "Agriculture & Nutrition", "Career & Technology Studies", "Business Studies", "Life Skills Education"],
    staff: [
      { name: "Mrs. Mwende Mutiso", subject: "Home Science", qualification: "B.Ed Home Science, Egerton University" },
      { name: "Mr. Kipkemboi Ruto", subject: "Agriculture", qualification: "B.Sc Agriculture, Egerton University" },
    ],
    achievements: ["Best School Garden — Njoro Sub-County 2023", "Young Farmers Award — Nakuru County 2022", "Top performers in CBC Home Science assessment 2023"],
    activities: ["School farm & greenhouse", "Young Farmers Club", "Cooking & nutrition projects", "Entrepreneurship projects"],
  },
  "creative-arts": {
    name: "Creative Arts Department",
    description: "Art, music, drama, and physical education are not extras — they are essential. Our Creative Arts Department nurtures the creative spirit of every Bridan Sinendet learner.",
    subjects: ["Music", "Visual Arts & Crafts", "Drama & Theatre Arts", "Physical Education", "Dance"],
    staff: [
      { name: "Mr. Maina Kamau", subject: "Music & Drama", qualification: "B.Mus, Kenyatta University" },
      { name: "Ms. Njeri Muriithi", subject: "Visual Arts", qualification: "B.A Fine Art, University of Nairobi" },
      { name: "Mr. Kiprop Yego", subject: "Physical Education & Sports", qualification: "B.Ed Physical Education, Maseno University" },
    ],
    achievements: ["Cultural Festival Drama Gold 2023", "County Music Festival — 2nd Place Choir 2022 & 2023", "Best School Artwork — Nakuru County Exhibition 2023"],
    activities: ["Drama Club", "Music Club", "Visual Arts Club", "Sports teams", "Annual Cultural Day"],
  },
};

export default function DepartmentDetail() {
  const { slug } = useParams<{ slug: string }>();
  const dept = departmentData[slug ?? "mathematics"] ?? departmentData.mathematics;

  useEffect(() => {
    document.title = `${dept.name} | Bridan Sinendet Comprehensive School`;
  }, [dept.name]);

  return (
    <div>
      <PageHero title={dept.name} breadcrumbs={[{ label: "Academics", href: "/academics" }, { label: "Departments", href: "/departments" }, { label: dept.name.replace(" Department", "") }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">About This Department</h3>
                <p className="text-gray-600 leading-relaxed">{dept.description}</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-4">Teaching Staff</h3>
                <div className="space-y-4">
                  {dept.staff.map((s) => (
                    <div key={s.name} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#6B1B2E] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">{s.name.split(" ")[1][0]}</div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{s.name}</p>
                        <p className="text-[#C8960C] text-xs font-semibold">{s.subject}</p>
                        <p className="text-gray-500 text-xs">{s.qualification}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-4">Achievements</h3>
                <ul className="space-y-3">
                  {dept.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-sm text-gray-700">
                      <span className="text-[#C8960C] mt-0.5">★</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
            <div className="space-y-6">
              <div className="bg-[#6B1B2E] rounded-2xl p-6 text-white">
                <h3 className="font-heading font-bold text-lg mb-4">Subjects Offered</h3>
                <ul className="space-y-2">
                  {dept.subjects.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-white/85">
                      <span className="w-1.5 h-1.5 bg-[#C8960C] rounded-full flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">Department Activities</h3>
                <ul className="space-y-2">
                  {dept.activities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-[#6B1B2E] rounded-full flex-shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
