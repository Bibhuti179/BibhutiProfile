import {
  CheckCircle,
  Award,
  BadgeCheck,
  GraduationCap,
  Star,
  Trophy,
  Medal,
} from "lucide-react";

export default function Certifications() {
  const certificates = [
    { title: "University Level Hackathon Certificate", icon: Star },
    { title: "Java Full Stack Certificate — Great Learning", icon: GraduationCap },
    { title: "Java Spring Boot Certificate — SEEREE", icon: Award },
    { title: "Machine Learning with Python — Yhills", icon: BadgeCheck },
    { title: "Smart India Hackathon (SIH) Certificate", icon: CheckCircle },
  ];

  const achievements = [
    { title: "Gold Badge in Java DSA on HackerRank", icon: Medal },
    { title: "2nd Prize in 200m Running", icon: Trophy },
  ];

  return (
    <section
      id="certifications"
      className="
        min-h-screen 
        bg-white text-black                  /* Light mode */
        dark:bg-gray-950 dark:text-white     /* Dark mode */
        px-6 py-20
      "
    >
      {/* Certifications */}
      <h2 className="text-4xl font-bold text-center mb-12">
        🎓 Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
        {certificates.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="
                flex items-center gap-4 
                bg-gray-100 text-black border border-gray-300      /* Light */
                dark:bg-gray-900 dark:text-white dark:border-gray-700  /* Dark */
                p-5 rounded-xl 
                hover:border-purple-500 hover:shadow-purple-500/40 
                transition-all duration-300
              "
            >
              <Icon className="w-10 h-10 text-purple-500 dark:text-purple-400" />
              <p className="text-lg">{item.title}</p>
            </div>
          );
        })}
      </div>

      {/* Achievements */}
      <h2 className="text-4xl font-bold text-center mb-10">
        🏆 Achievements & Extracurricular Activities
      </h2>

      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {achievements.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="
                flex items-center gap-4 
                bg-gray-100 text-black border border-gray-300       /* Light */
                dark:bg-gray-900 dark:text-white dark:border-gray-700 /* Dark */
                p-5 rounded-xl 
                hover:border-yellow-500 hover:shadow-yellow-500/40 
                transition-all duration-300
              "
            >
              <Icon className="w-10 h-10 text-yellow-500 dark:text-yellow-400" />
              <p className="text-lg">{item.title}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
