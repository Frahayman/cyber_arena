import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Terminal } from "lucide-react";

type Props = {
  id: string;
  title: string;
  description: string;
  icon?: any; // Accepting icon prop even if not passed yet (optional)
};

export default function ToolCard({ id, title, description }: Props) {
  const navigate = useNavigate();

  return (
    <motion.article
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)" }}
      className="group relative bg-[#1e293b]/40 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl overflow-hidden transition-colors hover:border-cyan-500/50 hover:bg-[#1e293b]/60 flex flex-col h-full"
    >
      {/* Decorative Gradient Blob */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-500" />

      <div className="relative z-10 flex-1">
        <div className="mb-4 w-12 h-12 rounded-lg bg-slate-800/50 flex items-center justify-center border border-slate-700 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors">
          <Terminal size={24} className="text-slate-400 group-hover:text-cyan-400" />
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors tracking-tight">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed font-medium">{description}</p>
      </div>

      <div className="mt-6 relative z-10">
        <button
          onClick={() => navigate(id === "nmap-scanner" ? "/tools/nmap-scanner" : `/tools/${id}`)}
          className="w-full py-3 px-4 bg-slate-800/50 hover:bg-cyan-600/90 hover:shadow-lg hover:shadow-cyan-500/20 text-slate-300 hover:text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 group-hover:translate-x-1"
        >
          <span>Launch Module</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.article>
  );
}