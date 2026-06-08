import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { useGetNewsArticle, useListNews } from "@workspace/api-client-react";
import PageHero from "@/components/PageHero";
import { FaArrowLeft, FaCalendar, FaUser, FaTag } from "react-icons/fa";

export default function NewsArticle() {
  const { id } = useParams<{ id: string }>();
  const { data: article, isLoading } = useGetNewsArticle(Number(id));
  const { data: allNews } = useListNews({ limit: 4 });

  useEffect(() => {
    if (article) document.title = `${article.title} | Bridan Sinendet Comprehensive School`;
  }, [article]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-10 h-10 border-4 border-[#6B1B2E] border-t-transparent rounded-full" /></div>;
  if (!article) return <div className="min-h-screen flex items-center justify-center"><p>Article not found.</p></div>;

  const related = (allNews ?? []).filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div>
      <PageHero title={article.title} breadcrumbs={[{ label: "News", href: "/news" }, { label: article.title.substring(0, 30) + "..." }]} />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <Link href="/news" className="inline-flex items-center gap-2 text-[#6B1B2E] text-sm font-semibold mb-6 hover:gap-3 transition-all" data-testid="link-back-news">
                <FaArrowLeft size={12} /> Back to News
              </Link>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="flex flex-wrap gap-4 mb-5 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><FaCalendar size={12} className="text-[#C8960C]" />{new Date(article.publishedAt).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" })}</span>
                  <span className="flex items-center gap-1.5"><FaUser size={12} className="text-[#C8960C]" />{article.author}</span>
                  <span className="flex items-center gap-1.5"><FaTag size={12} className="text-[#C8960C]" /><span className="capitalize">{article.category}</span></span>
                </div>
                <div className="rounded-2xl overflow-hidden mb-8 aspect-[16/9]">
                  <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
                </div>
                <div className="prose prose-gray max-w-none">
                  {article.content.split("\n").map((para, i) => para.trim() && <p key={i} className="text-gray-700 leading-relaxed mb-4">{para}</p>)}
                </div>
              </motion.div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-gray-900 mb-4">Related News</h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link key={r.id} href={`/news/${r.id}`} data-testid={`link-related-news-${r.id}`}>
                      <div className="flex gap-3 hover:bg-white rounded-xl p-2 transition-colors">
                        <img src={r.imageUrl} alt={r.title} className="w-16 h-14 object-cover rounded-lg flex-shrink-0" loading="lazy" />
                        <div>
                          <p className="text-xs text-[#C8960C] font-semibold capitalize mb-0.5">{r.category}</p>
                          <p className="text-sm text-gray-800 font-medium leading-tight line-clamp-2">{r.title}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
