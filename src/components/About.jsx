import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="content-box"
      >
        <h1 className="section-title text-white">About Me</h1>

        <p className="section-text text-white">
          Hi, I'm <span className="highlight font-bold text-white">Bibhuti Pradhan</span>, 
          a 4th-year B.Tech student at GIET University, Gunupur, with strong skills in 
          frontend development, MERN stack, and Java full-stack application development.
          I specialize in creating clean, responsive, and user-friendly interfaces using 
          HTML, CSS, JavaScript, React, and modern UI tools. Along with my frontend 
          expertise, I have hands-on experience in backend development using Node.js (MERN) 
          as well as Java technologies such as JSP, Servlets, JDBC, and MySQL for full-stack 
          web applications. I recently completed an internship at Seeree and am actively 
          seeking opportunities where I can apply my MERN stack skills, frontend development 
          abilities, and Java full-stack knowledge to real-world software projects.
        </p>

        <p className="section-text text-white">
          I enjoy building modern web applications using React, JavaScript, Tailwind,
          Python, and Java.
        </p>

        {/* LinkedIn Button */}
        <div className="mt-6">
          <motion.a
            href="https://www.linkedin.com/in/bibhuti-pradhan-3938b1306/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl shadow-md font-semibold hover:bg-blue-700 transition"
          >
            Visit My LinkedIn →
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
