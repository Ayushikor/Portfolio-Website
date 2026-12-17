import { motion } from "motion/react";

const projects = [
  {
    number: "01",
    title: "AI Career Intelligence Platform",
    category: "Artificial Intelligence · Web Development",
    description:
      "An AI-powered platform designed to help users explore career opportunities and gain personalized career insights.",
    technologies: ["Python", "AI/ML", "React", "JavaScript"],
    color: "bg-[#e9a27f]",
    github: "https://github.com/Ayushikor",
    demo: "#",
  },
  {
    number: "02",
    title: "Creative Portfolio Website",
    category: "Frontend Development · UI/UX",
    description:
      "A personal portfolio showcasing projects, technical skills, and creative digital experiences through an editorial design.",
    technologies: ["React", "Tailwind CSS", "Motion"],
    color: "bg-[#d5c9ec]",
    github: "https://github.com/Ayushikor",
    demo: "#",
  },
  {
    number: "03",
    title: "More Projects Coming Soon",
    category: "Experimentation · Innovation",
    description:
      "Exploring new ideas, experimenting with emerging technologies, and turning concepts into useful digital products.",
    technologies: ["Learning", "Building", "Creating"],
    color: "bg-[#e8c982]",
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 md:py-36 border-t border-black/10"
    >
      <div className="mb-20">
        <p className="text-orange-600 uppercase tracking-[0.3em] text-xs font-bold mb-8">
          03 — Selected Works
        </p>

        <h2 className="text-6xl md:text-8xl font-serif font-bold leading-[0.95]">
          Things I've
          <br />
          <span className="italic text-orange-600">Created.</span>
        </h2>

        <p className="mt-8 text-lg text-gray-600 max-w-xl">
          A selection of projects where creativity meets
          technology. Each one represents an opportunity
          to learn, experiment, and build something meaningful.
        </p>
      </div>

      <div className="space-y-16">
        {projects.map((project, index) => (
          <motion.article
            key={project.number}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
          >
            <div
              className={`${project.color} min-h-[300px] md:min-h-[400px] rounded-sm flex items-center justify-center p-10 relative overflow-hidden group`}
            >
              <span className="absolute top-6 left-6 text-sm font-bold">
                PROJECT / {project.number}
              </span>

              <div className="w-48 h-48 border border-black/30 rounded-full flex items-center justify-center transition-transform duration-700 group-hover:scale-125">
                <div className="w-32 h-32 border border-black/40 rounded-full flex items-center justify-center">
                  <span className="text-5xl font-serif italic">
                    {project.number}
                  </span>
                </div>
              </div>

              <span className="absolute bottom-6 right-6 text-4xl">
                ↗
              </span>
            </div>

            <div>
              <p className="text-orange-600 text-xs uppercase tracking-[0.2em] font-bold mb-5">
                {project.category}
              </p>

              <h3 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                {project.title}
              </h3>

              <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-7">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="text-xs uppercase tracking-wider border border-black/20 rounded-full px-4 py-2"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="flex gap-6 mt-9">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold border-b-2 border-black pb-2 hover:text-orange-600 hover:border-orange-600 transition-colors"
                >
                  GitHub ↗
                </a>

                {project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold border-b-2 border-black pb-2 hover:text-orange-600 hover:border-orange-600 transition-colors"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}