export default function Internship() {
  const internships = [
    {
      title: "Java Full Stack Internship",
      description: `
Worked on a full-stack web application using Java as the backend. 
Gained hands-on experience with JSP, Servlets, JDBC, and MySQL for backend 
operations, and HTML, CSS, JavaScript on the frontend. Implemented features 
like user registration, login authentication, and library integration. Also 
learned MVC architecture and how different web layers communicate.`,
      skills: ["JSP", "Servlets", "JDBC", "MySQL", "HTML", "CSS", "JavaScript", "MVC Architecture"],
    },

    {
      title: "Machine Learning Internship",
      description: `
Focused on understanding the fundamentals of machine learning, including 
data preprocessing, model training, prediction, and performance evaluation. 
Worked with Python libraries like Pandas, NumPy, Matplotlib, and Scikit-learn. 
Built simple classification models using algorithms such as Decision Trees, KNN, 
and Logistic Regression.`,
      skills: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Scikit-learn",
        "Decision Trees",
        "KNN",
        "Logistic Regression",
        "ML Model Evaluation",
      ],
    },

    {
      title: "Flipkart Clone – E-Commerce Website",
      description: `
Developed a complete e-commerce website inspired by Flipkart. Built backend 
using Spring Framework and MySQL, and frontend using AngularJS. Implemented 
features such as user login/logout, product search & filtering, and database 
integration. Added an admin panel for managing products. Gained strong 
experience in frontend-backend integration, Spring Security, MySQL CRUD 
operations, and responsive UI.`,
      skills: [
        "Spring Framework",
        "Spring Security",
        "AngularJS",
        "MySQL",
        "Product Management",
        "Full-Stack Integration",
      ],
    },
  ];

  return (
    <section
      id="internship"
      className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white px-6 py-20"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        💼 Internship Project Details
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {internships.map((item, index) => (
          <div
            key={index}
            className="bg-gray-100 dark:bg-gray-900 p-6 rounded-xl border border-gray-300 dark:border-gray-700 
                       hover:shadow-lg hover:border-purple-500 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-400">
              {item.title}
            </h3>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {item.description}
            </p>

            <h4 className="mt-4 font-semibold">Skills & Tools:</h4>
            <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
              {item.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
