import {
  GitBranch,
  Cloud,
  Wrench,
  Boxes,
  FastForward,
  Repeat,
  Gauge,
  Layers,
} from "lucide-react";

export default function TechnicalTools() {
  const tools = [
    { name: "Git", icon: GitBranch },
    { name: "Docker", icon: Boxes },
    { name: "AWS", icon: Cloud },
    { name: "Jenkins", icon: Wrench },
    { name: "Kubernetes", icon: Boxes },
    { name: "Agile", icon: FastForward },
    { name: "CI/CD", icon: Repeat },
    { name: "Performance Optimization", icon: Gauge },
    { name: "Scalable System Design", icon: Layers },
  ];

  return (
    <section
      id="tools"
      className="
        min-h-screen 
        bg-white text-black          /* Light mode */
        dark:bg-gray-950 dark:text-white   /* Dark mode */
        px-6 py-20
      "
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        🧰 Technical Tools & Practices
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {tools.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="
                bg-gray-100 text-black           /* Light mode card */
                dark:bg-gray-900 dark:text-white /* Dark mode card */
                p-6 rounded-xl border border-gray-300 
                dark:border-gray-700 
                flex flex-col items-center gap-4 text-center
                hover:border-purple-500 hover:shadow-purple-500/30 hover:shadow-lg
                transition-all duration-300
              "
            >
              <Icon className="w-12 h-12 text-purple-500 dark:text-purple-400" />
              <p className="text-lg">{item.name}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
