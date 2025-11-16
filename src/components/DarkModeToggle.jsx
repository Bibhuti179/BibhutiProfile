import React, { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  // Apply or remove dark mode class
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="fixed top-5 right-5 px-4 py-2 rounded-xl bg-black/40 text-white backdrop-blur shadow-lg
      hover:bg-black/60 transition-all dark:bg-white/40 dark:text-black dark:hover:bg-white/60"
    >
      {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
    </button>
  );
}
