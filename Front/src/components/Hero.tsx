import { motion } from "motion/react";
import { Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-44 md:pt-52 pb-20 md:pb-24 overflow-hidden bg-transparent">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-16 md:mt-24"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6 md:mb-8 text-white">
            Enterprise-grade <span className="text-secondary">runtime</span><br />
            <span className="text-secondary">security</span> for genAI applications
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed">
            Real-time guardrails for LLMs and AI agents. Monitor usage, detect abuse, and mitigate threats live.
          </p>

          <div className="flex justify-center mb-14 md:mb-20">
            <a href="/pricing" className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 md:px-10 py-3.5 md:py-4 rounded-full text-base md:text-lg font-bold hover:bg-slate-200 transition-all transform hover:-translate-y-0.5 no-underline">
              <Play size={16} />
              Get a demo
            </a>
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/70 aspect-video relative group">
            <video 
              controls 
              className="w-full h-full object-cover"
              title="Inari Dashboard Demo"
            >
              <source src="/demo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
