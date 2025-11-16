import React from "react";

const themes = ["theme-blue", "theme-red", "theme-green", "theme-gold"];

export default function ThemeSwitcher() {
  const changeTheme = (theme) => {
    document.documentElement.classList.remove(...themes);
    document.documentElement.classList.add(theme);
  };

  return (
    <div className="flex gap-3 mt-4">
      {themes.map((theme) => (
        <button
          key={theme}
          onClick={() => changeTheme(theme)}
          className="w-7 h-7 rounded-full border-2 border-white shadow-lg hover:scale-110 transition-transform"
          style={{ background: `var(--primary)` }}
        />
      ))}
    </div>
  );
}
