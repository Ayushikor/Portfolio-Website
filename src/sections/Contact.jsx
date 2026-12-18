import { motion } from "motion/react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 md:py-40 border-t border-black/10 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative z-10"
      >
        <p className="text-orange-600 uppercase tracking-[0.3em] text-xs font-bold mb-10">
          04 — Get In Touch
        </p>

        <h2 className="text-6xl md:text-9xl font-serif font-bold leading-[0.9]">
          Have an
          <br />
          interesting
          <br />
          <span className="italic text-orange-600">idea?</span>
        </h2>

        <p className="mt-10 text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed">
          I'm always excited to connect with creative
          people, explore opportunities, and build
          something meaningful together.
        </p>

        <a
          href="mailto:ayushikorde371@gmail.com"
          className="inline-flex items-center gap-5 mt-12 px-8 py-5 bg-orange-600 text-white rounded-full text-lg font-semibold hover:bg-black transition-colors duration-300"
        >
          Let's Talk
          <span className="text-2xl">↗</span>
        </a>
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute right-0 bottom-10 w-40 h-40 md:w-64 md:h-64 border border-orange-600/40 rounded-full hidden md:flex items-center justify-center"
      >
        <div className="w-32 h-32 md:w-48 md:h-48 border border-orange-600/40 rounded-full" />
      </motion.div>

      <div className="mt-32 pt-8 border-t border-black/20 flex flex-col md:flex-row justify-between gap-6 text-sm">
        <p>© 2026 Ayushi. All rights reserved.</p>

        <div className="flex gap-8">
          <a
            href="https://github.com/Ayushikor"
            target="_blank"
            rel="noreferrer"
            className="hover:text-orange-600 transition-colors"
          >
            GitHub ↗
          </a>

          <a
            href="www.linkedin.com/in/ayushi-korde-2ab17026a"
            target="_blank"
            rel="noreferrer"
            className="hover:text-orange-600 transition-colors"
          >
            LinkedIn ↗
          </a>

          <a
            href="#home"
            className="hover:text-orange-600 transition-colors"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </section>
  );
}