import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { useListNews } from "@workspace/api-client-react";
import { FaSearch, FaArrowRight } from "react-icons/fa";

const categories = ["all", "academics", "achievements", "facilities", "sports", "arts", "community"];

export default function News() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: news, isLoading } = useListNews();

  useEffect(() => {
    document.title = "News & Updates | Bridan Sinendet Comprehensive School";
  }, []);

  const filtered = (news ?? []).filter((a) => {
    const matchCat = activeCategory === "all" || a.category === activeCategory;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <PageHero title="News & Updates" subtitle="The latest news, achievements, and announcements from Bridan Sinendet Comprehensive School." breadcrumbs={[{ label: "News" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input type="search" placeholder="Search news..." value={search} onChange={(e) => setSearch(e.target.value)}
                data-testid="input-news-search"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#6B1B2E]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  data-testid={`button-news-cat-${cat}`}
                  className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                    activeCategory === cat ? "bg-[#6B1B2E] text-white" : "bg-gray-100 text-gray-700 hover:bg-[#6B1B2E]/10"
                  }`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 rounded-2xl h-64 animate-pulse" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.map((article, i) => (
                <motion.div key={article.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.06 }}
                  data-testid={`card-news-${article.id}`}>
                  <Link href={`/news/${article.id}`}>
                    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all h-full flex flex-col">
                      <div className="aspect-[16/9] overflow-hidden relative">
                        <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                        {article.featured && <span className="absolute top-3 right-3 bg-[#C8960C] text-white text-xs px-2 py-0.5 rounded-full">Featured</span>}
                        <span className="absolute top-3 left-3 bg-[#6B1B2E] text-white text-xs px-3 py-1 rounded-full capitalize">{article.category}</span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <p className="text-xs text-gray-400 mb-2">{new Date(article.publishedAt).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" })} · {article.author}</p>
                        <h3 className="font-heading font-semibold text-gray-900 mb-2 flex-1">{article.title}</h3>
                        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{article.excerpt}</p>
                        <span className="inline-flex items-center gap-1 text-[#6B1B2E] font-semibold text-sm">
                          Read More <FaArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {filtered.length === 0 && !isLoading && (
            <div className="text-center py-16 text-gray-400">
              <FaSearch size={40} className="mx-auto mb-4 opacity-30" />
              <p>No news articles found.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
