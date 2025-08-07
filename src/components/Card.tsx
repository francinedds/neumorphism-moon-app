import React, { useEffect, useState } from 'react';
import {
  CalendarBlank,
  Moon,
  MoonStars,
  Circle,
  Star,
} from 'phosphor-react';

const Card = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Aplica o tema ao body
  useEffect(() => {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Pega tema salvo no carregamento
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      setTheme(systemPrefersLight ? 'light' : 'dark');
    }
  }, []);

  // Pega data de hoje
  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Calculo da fase da lua
  const getMoonPhase = (): { icon: React.ReactNode; label: string } => {
    const lp = 2551443;
    const now = Date.now() / 1000;
    const newMoon = new Date('2001-01-01T00:00:00Z').getTime() / 1000;
    const phase = ((now - newMoon) % lp) / lp;

    if (phase < 0.03 || phase > 0.97) {
      return { icon: <Moon size={24} color="#f8a38f" />, label: 'Lua Nova' };
    } else if (phase < 0.22) {
      return { icon: <Star size={24} color="#f8a38f" />, label: 'Crescente' };
    } else if (phase < 0.47) {
      return { icon: <Circle size={24} color="#f8a38f" />, label: 'Lua Cheia' };
    } else {
      return { icon: <MoonStars size={24} color="#f8a38f" />, label: 'Minguante' };
    }
  };

  const { icon, label } = getMoonPhase();

  return (
    <div className="info-card neumorphic">
      <div className="section">
        <label className="switch">
          <input
            type="checkbox"
            checked={theme === "light"}
            onChange={() => setTheme(theme === "light" ? "dark" : "light")}
          />
          <span className="slider"></span>
        </label>
      </div>

      <div className="section">
        <h2>Neuphormism Calendar</h2>
        <p
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          <CalendarBlank size={20} color="#f8a38f"/>
          {dateString}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
        }}
      >
        {icon}
        <span>{label}</span>
      </div>
    </div>
  );
};

export default Card;