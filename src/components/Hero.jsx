import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import student from "../assets/student.jpg";

const Hero = ({ dark, setDark }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row items-center 
      justify-center px-6 pt-24 overflow-hidden bg-white dark:bg-gray-900 dark:text-white"
    >
      {/* 🌈 TRUE AIRFLOW LIQUID BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        {/* LAYER 1 */}
        <motion.div
          className="absolute inset-0 blur-[140px] opacity-50"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 50%, rgba(255,0,120,0.5), rgba(0,180,255,0.5), rgba(255,140,0,0.5))",
          }}
          animate={{
            x: pos.x * 0.03,
            y: pos.y * 0.02,
          }}
          transition={{ type: "spring", stiffness: 20, damping: 35 }}
        />

        {/* LAYER 2 */}
        <motion.div
          className="absolute inset-0 blur-[200px] opacity-35"
          style={{
            background:
              "radial-gradient(circle at 30% 70%, rgba(0,255,160,0.4), rgba(255,0,120,0.4), rgba(0,100,255,0.4))",
          }}
          animate={{
            x: [-120, 120, -120],
            y: [30, -30, 30],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* LAYER 3 */}
        <motion.div
          className="absolute inset-0 blur-[250px] opacity-25"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,240,0,0.3), rgba(0,255,255,0.3), rgba(255,0,200,0.3))",
          }}
          animate={{
            x: pos.x * 0.015,
            y: pos.y * 0.015,
          }}
          transition={{ type: "spring", stiffness: 15, damping: 40 }}
        />
      </div>

      {/* TEXT */}
      <div className="z-10 max-w-xl text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-bold">
          Hi, I'm{" "}
          <span className="text-blue-600 dark:text-blue-300">Bibhuti</span>
        </h1>

        <p className="mt-4 text-lg opacity-90 leading-relaxed">
          I build modern UI, full-stack applications and turn creative ideas into
          interactive digital experiences.
        </p>

        {/* ⭐ RESUME BUTTONS */}
        <div className="mt-6 flex flex-col md:flex-row gap-4">
          
          {/* VIEW RESUME */}
          <a
            href="/BibhutiPradhan.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow-lg 
                       hover:bg-purple-700 transition-all duration-300"
          >
            View Resume 👀
          </a>
          
          {/* DOWNLOAD RESUME */}
          {/*<a
            href="/BibhutiPradhan.pdf"
            download
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg 
                       hover:bg-blue-700 transition-all duration-300"
          >
            Download Resume 📄
          </a>
          */}
        </div>
      </div>

      {/* IMAGE */}
      <motion.img
        src={student}
        alt="student"
        className="w-72 md:w-96 mt-10 md:mt-0 rounded-2xl shadow-xl object-cover z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />
    </div>
  );
};

export default Hero;
