
import { motion } from "motion/react";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 md:py-36 border-t border-black/10 overflow-hidden"
    >
      <div className="grid md:grid-cols-2 gap-16 items-start">

        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-orange-600 uppercase tracking-[0.3em] text-xs font-bold mb-8">
            01 — About Me
          </p>

          <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
            A curious mind
            <br />
            with a passion
            <br />
            for{" "}
            <span className="italic text-orange-600">
              technology.
            </span>
          </h2>

          <div className="mt-12 flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-orange-600 flex items-center justify-center text-white text-3xl">
              ✳
            </div>

            <p className="text-sm uppercase tracking-widest font-semibold">
              Always learning.
              <br />
              Always creating.
            </p>
          </div>
        </motion.div>

        {/* Right side */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="md:pt-20"
        >
          <p className="text-xl md:text-2xl leading-relaxed text-gray-700">
            I'm Ayushi, a passionate developer who loves
            building creative and functional digital
            experiences.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            With a growing interest in artificial
            intelligence, web development, and innovation,
            I enjoy turning ideas into meaningful
            solutions. I believe great technology should
            not only work well, but also feel intuitive
            and inspiring.
          </p>

          <a
            href="#skills"
            className="inline-flex items-center gap-3 mt-10 font-semibold border-b-2 border-orange-600 pb-2 hover:text-orange-600 transition-colors"
          >
            Explore my journey
            <span>↗</span>
          </a>

          {/* Decorative graphic */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="ml-auto mt-16 w-32 h-32 border-[2px] border-orange-600 rounded-full flex items-center justify-center"
          >
            <div className="w-20 h-20 bg-orange-600 rounded-full" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
