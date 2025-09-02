import React, { useEffect, useState } from "react";
import football from "./football.png"; // Replace with your football image

const HeroSection = () => {
  const [scale, setScale] = useState(1);

  const handleScroll = () => {
    const scrollY = window.scrollY;
    const newScale = 1 + scrollY / 500; // Adjust zoom sensitivity
    setScale(newScale > 2 ? 2 : newScale);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-100 overflow-hidden">
      <img
        src={football}
        alt="Football"
        className="transition-transform duration-200"
        style={{ transform: `scale(${scale})` }}
      />
    </div>
  );
};

export default HeroSection;
