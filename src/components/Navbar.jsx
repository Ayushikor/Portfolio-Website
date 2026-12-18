
import { motion } from "motion/react";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex items-center justify-between py-6 sticky top-0 z-50 bg-[#fff7ed]/95 backdrop-blur-sm"
    >
      <a href="#home" className="text-3xl font-bold tracking-tight">
        Ayushi<span className="text-orange-600">.</span>
      </a>

      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-sm font-semibold hover:text-orange-600 transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="rounded-full bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-orange-600 transition-colors"
      >
        Let's Talk ↗
      </a>
    </motion.nav>
  );
}
