
import { motion } from "motion/react";

export default function Home() {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] overflow-hidden flex items-center"
    >
      {/* Decorative background shape */}
      <div className="absolute right-10 top-20 w-72 h-72 bg-orange-500 rounded-full blur-[2px] opacity-80" />

      <div className="absolute right-0 bottom-0 w-80 h-40 bg-orange-200 rounded-tl-[100%]" />

      <div className="relative z-10 grid md:grid-cols-2 items-center gap-10 w-full">

        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="uppercase tracking-[0.3em] text-xs font-bold mb-8">
            Creative Developer · AI Enthusiast
          </p>

          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[0.95] tracking-tight">
            I Build
            <br />
            Digital
            <br />
            <span className="text-orange-600 italic">
              Experiences.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-lg text-gray-600 leading-relaxed">
            Turning ideas into intuitive, beautiful,
            and impactful digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="bg-black text-white rounded-full px-7 py-4 font-semibold hover:bg-orange-600 transition-all"
            >
              View My Projects ↗
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-black rounded-full px-7 py-4 font-semibold hover:bg-black hover:text-white transition-all"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="flex gap-6 mt-10 text-sm font-semibold">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-orange-600">
              GitHub ↗
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-orange-600">
              LinkedIn ↗
            </a>
        </div>
        </motion.div>

        {/* Editorial Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative flex justify-center items-center"
        >
          <div className="relative w-full max-w-md">

            <div className="absolute -top-5 -left-5 z-10 bg-orange-600 text-white rounded-full w-24 h-24 flex items-center justify-center text-center text-xs font-bold rotate-[-12deg]">
              DREAM
              <br />
              CODE
              <br />
              CREATE
            </div>

            <img
              src="https://images.unsplash.com/photo-1534528090301-2b7c9a6c1f0d?auto=format&fit=crop&w=900&q=85"
              alt="Creative portrait"
              className="w-full h-[480px] object-cover rounded-t-[180px] rounded-b-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />

            <div className="absolute -bottom-5 -right-5 bg-black text-white p-5 rounded-xl">
              <p className="text-xs uppercase tracking-widest">
                Based in India
              </p>
              <p className="text-xl font-serif italic">
                Available for opportunities.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
