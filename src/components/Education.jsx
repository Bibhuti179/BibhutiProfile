import { motion } from "framer-motion";

export default function Education() {
  const educationData = [
    {
      degree: "B.Tech (CSE)",
      year: "2022 - 2026",
      institute: "Gandhi Institute of Engineering and Technology University, Gunupur",
      board: "GIET UNIVERSITY",
      result: "7.4 CGPA",
    },
    {
      degree: "+2 Science",
      year: "2020-2022",
      institute: "Binayak Acharya H.S. School, Berhampur",
      board: "CHSE",
      result: "71.5%",
    },
    {
      degree: "10th",
      year: "2020",
      institute: "S R K Bidyapeetha, Erendra",
      board: "HSE",
      result: "65.17%",
    },
  ];

  return (
    <section id="education" className="section-container">
      <h1 className="section-title text-center">Education</h1>

      <div className="grid-container">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="card-box"
          >
            <h2 className="card-title">{edu.degree}</h2>
            <p className="card-year">{edu.year}</p>
            <p className="card-text">{edu.institute}</p>
            <p className="card-sub">Board: {edu.board}</p>
            <p className="card-sub">Result: {edu.result}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
