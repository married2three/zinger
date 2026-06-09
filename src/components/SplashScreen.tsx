import { useState, useEffect } from "react";
import splashLogo from "@/assets/zinger-logo.png";

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [fadeOut, setFadeOut] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = splashLogo;
    img.onload = () => setImageLoaded(true);
    const fallback = setTimeout(() => setImageLoaded(true), 500);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!imageLoaded) return;
    const fadeTimer = setTimeout(() => setFadeOut(true), 5500);
    const finishTimer = setTimeout(() => onFinish(), 6000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [imageLoaded, onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <img
        src={splashLogo}
        alt="Zinger"
        className={`w-56 h-56 sm:w-72 sm:h-72 object-contain transition-opacity duration-300 ${
          imageLoaded ? "opacity-100 animate-pulse" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default SplashScreen;
