import React from "react";

export default function Projects() {
  const projects = [
    {
      name: "Online Crime Management System",
      language: "React.js, JavaScript, Java Spring Boot, MySQL",
      description:
        "Allows citizens to report crimes online and helps police officials manage them digitally. Built using Java Spring Boot, MySQL, ERB templates, React.js, and JavaScript. Features include FIR registration, case tracking, and separate login for users and police admins. Spring Boot MVC ensures structured development and smooth database interactions."
    },
    {
      name: "Travelling & Service Management (SIH Project)",
      language: "HTML, CSS, JavaScript, Java, JSP, MySQL",
      description:
        "Smart India Hackathon project where we built a platform connecting travellers with hotel & vehicle service providers across India. Includes user login, service listings, hotel/car booking, and provider registration. Worked on both frontend UI and backend development using Java & JSP."
    },
    {
      name: "Sustainable Shopping Website",
      language: "React, Node.js, Express.js, MySQL",
      description:
        "A platform encouraging eco-friendly shopping behavior. Users can explore and purchase sustainable products. Developed full-stack with Angular-based frontend concepts and Node.js + Express.js backend. Includes product listing, cart system, and user authentication."
    },
    {
      name: "Stock Market Screener",
      language: "React, Node.js, Express.js, Upstox API, NSE API",
      description:
        "Advanced stock screener using React.js, Node.js, Express.js, Upstox API, and NSE API. Supports image-based chart pattern detection with EMA, SMA, Bollinger Bands, and live stock data integration. Built secure, responsive UI and scalable full-stack system."
    }
  ];

  return (
    <section
      id="projects"
      className="
        min-h-screen 
        bg-white text-black 
        dark:bg-gray-950 dark:text-white 
        px-6 py-20
      "
    >
      <h2 className="text-4xl font-bold text-center mb-12">📁 Projects</h2>

      <div className="overflow-x-auto max-w-6xl mx-auto">
        <table
          className="
            w-full border-collapse 
            bg-gray-100 text-black border border-gray-300
            dark:bg-gray-900 dark:text-white dark:border-gray-700
            rounded-xl overflow-hidden
          "
        >
          <thead>
            <tr
              className="
                bg-gray-300 text-gray-900 
                dark:bg-gray-800 dark:text-gray-200
                text-left
              "
            >
              <th className="p-4 border border-gray-300 dark:border-gray-700">
                Project Name
              </th>
              <th className="p-4 border border-gray-300 dark:border-gray-700">
                Languages Used
              </th>
              <th className="p-4 border border-gray-300 dark:border-gray-700">
                Description
              </th>
            </tr>
          </thead>

          <tbody>
            {projects.map((proj, index) => (
              <tr
                key={index}
                className="
                  hover:bg-purple-100 dark:hover:bg-gray-800 
                  transition-all duration-300
                "
              >
                <td className="p-4 border border-gray-300 dark:border-gray-700 font-semibold">
                  {proj.name}
                </td>

                <td className="p-4 border border-gray-300 dark:border-gray-700 w-60">
                  {proj.language}
                </td>

                <td className="p-4 border border-gray-300 dark:border-gray-700">
                  {proj.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
