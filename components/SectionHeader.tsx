import { motion } from "framer-motion";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeader({ badge, title, subtitle, light = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      {badge && (
        <span className={`inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-3 ${
          light ? "bg-white/20 text-white" : "bg-[#6B1B2E]/10 text-[#6B1B2E]"
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`font-heading font-bold text-3xl md:text-4xl mb-4 ${light ? "text-white" : "text-gray-900"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl mx-auto text-lg leading-relaxed ${light ? "text-white/80" : "text-gray-500"}`}>
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-2 mt-4">
        <div className={`h-0.5 w-12 ${light ? "bg-white/40" : "bg-[#C8960C]/40"}`} />
        <div className={`h-1.5 w-8 rounded-full ${light ? "bg-white" : "bg-[#C8960C]"}`} />
        <div className={`h-0.5 w-12 ${light ? "bg-white/40" : "bg-[#C8960C]/40"}`} />
      </div>
    </motion.div>
  );
}
