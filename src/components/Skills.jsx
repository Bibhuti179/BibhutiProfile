import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code,
  Server,
  PenTool,
  Cpu,
  Database,
  Layout,
  Layers,
  Sparkles,
} from "lucide-react";

export default function Skills() {
  const categories = ["All", "Frontend", "Backend", "Languages", "Tools"];

  const [active, setActive] = useState("All");

  const skillData = [
    // Frontend
    { name: "HTML", category: "Frontend", icon: Layout },
    { name: "CSS", category: "Frontend", icon: Layout },
    { name: "JavaScript", category: "Frontend", icon: Code },
    { name: "React", category: "Frontend", icon: Code },

    // Backend
    { name: "Node.js", category: "Backend", icon: Server },
    { name: "Express.js", category: "Backend", icon: Server },
    { name: "Spring Boot", category: "Backend", icon: Server },
    { name: "Ruby on Rails", category: "Backend", icon: Server },

    // Languages
    { name: "Java", category: "Languages", icon: PenTool },
    { name: "Python", category: "Languages", icon: PenTool },
    { name: "Ruby", category: "Languages", icon: PenTool },
    { name: "C / C++", category: "Languages", icon: PenTool },
    { name: "Algorithms", category: "Languages", icon: Cpu },
    { name: "Data Structures (Java)", category: "Languages", icon: Layers },

    // Tools / Database
    { name: "MySQL", category: "Tools", icon: Database },
    { name: "Data Analytics", category: "Tools", icon: Sparkles },
    { name: "Task Management", category: "Tools", icon: Sparkles },
  ];

  const filtered =
    active === "All"
      ? skillData
      : skillData.filter((s) => s.category === active);

  return (
    <section id="skills" className="section-container">
      <h1 className="section-title text-center">Skills</h1>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-xl transition text-sm
              ${
                active === cat
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-200 dark:bg-gray-800 dark:text-white"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {filtered.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.div
              key={index}
              className="skill-card bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-md cursor-pointer
                border border-transparent hover:border-blue-500
                transition-all hover:shadow-blue-500/40"
              whileHover={{ rotateX: 10, rotateY: -10, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <motion.div
                className="flex items-center justify-center mb-3"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Icon className="w-8 h-8 text-blue-500 dark:text-blue-300 drop-shadow" />
              </motion.div>

              <p className="text-center font-semibold dark:text-white">
                {skill.name}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Soft Skills Title */}
      <motion.h2
        className="text-xl font-semibold mt-16 mb-4 text-blue-600 dark:text-blue-300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Soft Skills
      </motion.h2>

      {/* Soft skills list */}
      <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300 leading-8">
        <li>Communication & Leadership</li>
        <li>Task Management</li>
        <li>Teamwork</li>
        <li>Problem Solving</li>
      </ul>
    </section>
  );
}
