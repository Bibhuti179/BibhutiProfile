import React from "react";
import { motion } from "framer-motion";
import { Users, ShieldCheck } from "lucide-react";

export default function Experience() {
  const responsibilities = [
    {
      title: "Team Lead – College Project (3 Members)",
      icon: <Users size={40} />,
      details: [
        "Led Online Crime Management System project",
        "Managed backend, pipelines, deployment & task distribution",
        "Designed the system for digital crime reporting & tracking",
      ],
    },
    {
      title: "Team Leader – Smart India Hackathon (6 Members)",
      icon: <ShieldCheck size={40} />,
      details: [
        "Led SIH project on Travelling & Service Management",
        "Managed UI/UX, planning, coordination & system design",
        "Organized deadlines & workflow for smooth execution",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 md:px-16">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 
        bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent">
        Experience / Leadership
      </h2>

      <div className="space-y-10">
        {responsibilities.map((role, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-white/10 dark:bg-black/20 backdrop-blur-xl 
                       border border-gray-300/20 dark:border-gray-700/20 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="text-purple-500 dark:text-blue-400">{role.icon}</div>

              <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-200">
                {role.title}
              </h3>
            </div>

            <ul className="space-y-2 pl-2">
              {role.details.map((item, i) => (
                <li key={i} className="text-gray-700 dark:text-gray-300 text-lg">
                  • {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
