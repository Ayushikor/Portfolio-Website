import { motion } from "motion/react";

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    skills: ["Python", "JavaScript", "C", "C++"],
  },
  {
    number: "02",
    title: "Frontend Development",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    skills: ["Machine Learning", "Generative AI", "Prompt Engineering"],
  },
  {
    number: "04",
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Vite"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 md:py-36 border-t border-black/10"
    >
      <div className="grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-orange-600 uppercase tracking-[0.3em] text-xs font-bold mb-8">
            02 — My Toolkit
          </p>

          <h2 className="text-6xl md:text-8xl font-serif font-bold leading-[0.95]">
            Skills &
            <br />
            <span className="italic text-orange-600">Creative</span>
            <br />
            Thinking.
          </h2>

          <p className="mt-10 text-lg text-gray-600 leading-relaxed max-w-md">
            A collection of technologies and tools I use
            to transform ideas into meaningful digital
            experiences. Always exploring, always growing.
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.number}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="border-b border-black/20 pb-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-orange-600 text-sm font-bold">
                  {group.number}
                </span>

                <h3 className="text-2xl md:text-3xl font-serif font-bold">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-5 py-3 rounded-full border border-black/20 text-sm hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}