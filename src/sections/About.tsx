import { motion } from "framer-motion";

export default function AboutMe() {
  const experiences = [
    {
      title: "Web Designing – Sparks To Ideas",
      duration: "Jun 2025 - Jul 2025",
      description:
        "Worked as a web design intern focusing on creating responsive and modern UI layouts. Gained hands-on experience with real-world client projects and improved design-to-development workflow.",
    },
    {
      title: "Frontend Developer Intern – Web2Attract",
      duration: "Aug 2025 - Oct 2025",
      description:
        "Contributed to developing and optimizing user interfaces for various web applications. Collaborated with cross-functional teams to enhance user experience and implement new features using React and Tailwind CSS.",
    },
    {
      title: "B.Tech in Computer Science",
      duration: "2023 - 2027",
      description:
        "Pursuing B.Tech in Computer Science. Building strong fundamentals in software engineering, front-end development, and problem-solving using JavaScript and React.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#0a0a0a] text-gray-100 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h2 className="text-4xl font-bold mb-6 text-white">About Me</h2>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-lg leading-relaxed text-gray-300">
            Hi, I’m <span className="text-teal-400 font-semibold">Tanvi Bhatt</span>,
            a passionate Frontend Developer and product-minded engineer focused on
            crafting visually appealing, accessible, and high-performance web
            experiences. I enjoy turning complex ideas into simple, beautiful, and
            interactive user interfaces with a strong attention to detail.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative border-l border-gray-700 pl-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <div className="absolute -left-4 w-3 h-3 bg-teal-400 rounded-full border-2 border-gray-900"></div>
              <div className="bg-[#111] p-6 rounded-2xl shadow-lg hover:shadow-teal-400/20 transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                <p className="text-sm text-teal-400 mb-2">{exp.duration}</p>
                <p className="text-gray-400">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
