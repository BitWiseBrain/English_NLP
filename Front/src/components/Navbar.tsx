import { motion } from "motion/react";

export default function Navbar() {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="repello-nav-glass rounded-2xl md:rounded-full px-4 md:px-7 py-3 flex items-center justify-between gap-3"
      >
        <a href="/" className="flex items-center gap-2 no-underline min-w-fit">
          <div className="text-lg md:text-xl font-extrabold tracking-tight text-white">
            INARI
          </div>
        </a>

        <div className="hidden md:flex items-center gap-7">
          <NavLink label="Features" href="/features" />
          <NavLink label="Pricing" href="/pricing" />
          <NavLink label="Technology" href="/technology" />
          <NavLink label="Blogs" href="/blogs" />
          <NavLink label="About Us" href="/about" />
        </div>

        <div className="flex items-center gap-2">
          <a href="/login" className="hidden sm:inline-flex bg-white text-slate-900 px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-200 transition-colors no-underline">
            Get a demo
          </a>
          <details className="md:hidden relative">
            <summary className="list-none cursor-pointer rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs text-white font-semibold tracking-wide">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-44 rounded-xl border border-white/15 bg-[#0f141d]/95 backdrop-blur-md p-2 shadow-2xl">
              <MobileLink label="Features" href="/features" />
              <MobileLink label="Pricing" href="/pricing" />
              <MobileLink label="Technology" href="/technology" />
              <MobileLink label="Blogs" href="/blogs" />
              <MobileLink label="About Us" href="/about" />
              <MobileLink label="Get a demo" href="/login" />
            </div>
          </details>
        </div>
      </motion.nav>
    </div>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className="flex items-center gap-1 text-sm font-medium text-white/75 hover:text-white transition-colors no-underline">
      {label}
    </a>
  );
}

function MobileLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors no-underline">
      {label}
    </a>
  );
}
