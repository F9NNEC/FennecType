import React, { useState, useEffect } from "react";

export const SplashScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Start fade out transition after 1.5 seconds
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 900);

    // Remove component from DOM after transition is complete (2.2 seconds)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 pointer-events-none ${isFadingOut ? "opacity-0" : "opacity-100"
        }`}
    >
      <div className="flex flex-col items-center justify-center animate-fade-in" style={{ animationDuration: '1s' }}>
        <div className="flex flex-row items-center justify-center gap-6">
          <div className="p-2 rounded-xl bg-primary-container/10 flex items-center justify-center shadow-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4080 4080" className="text-primary w-24 h-24 fill-current drop-shadow-md">
              <path d="M1339.9 2039.6c-284.4 569-516.9 1034.7-516.7 1034.9.3.3 50.8-37 176.8-130.9 59.6-44.5 141.8-105.7 201.5-150.1 34.1-25.4 73.5-54.7 87.5-65.1 77.2-57.5 130.5-97.2 231.5-172.4 158.3-117.8 269.1-200.3 296.7-220.9 13-9.7 23.7-18.1 23.8-18.6 0-.6-11.8-10.9-26.2-23s-37.9-31.8-52.3-43.9c-16-13.4-26-22.5-25.9-23.5 0-2.3 231.6-366.1 232.9-366.1.6 0 18.8 15 40.5 33.2 56.2 47.2 192.6 161.7 257.1 215.8 13.4 11.2 50.7 42.5 82.9 69.5s78.1 65.5 102 85.5c58.8 49.2 81.2 68 83.1 69.6 1.3 1.2 12.2-6.6 83.1-59.4 135.9-101.1 212.9-158.4 308-229.2 49.8-37.1 107.9-80.3 128.9-96 201.9-150.3 202.9-151 202.9-151.8 0-.4-37.5-21.8-83.3-47.7-45.7-25.8-96-54.2-111.7-63.1s-66.5-37.6-113-63.9-96.2-54.4-110.5-62.5-75.7-42.9-136.5-77.2c-60.8-34.4-204.8-115.8-320-181s-240.5-136.1-278.5-157.5c-37.9-21.5-105-59.4-149-84.3s-83.9-47.4-88.6-50.1c-4.8-2.7-8.9-4.9-9.2-4.9s-233.3 465.6-517.8 1034.6" />
            </svg>
          </div>
          <h1 className="font-sans font-bold text-5xl md:text-7xl tracking-tight text-on-surface drop-shadow-md">
            FennecType
          </h1>
        </div>
        <div className="mt-4 flex gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse" style={{ animationDelay: '200ms' }}></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary/80 animate-pulse" style={{ animationDelay: '400ms' }}></div>
        </div>
      </div>
    </div>
  );
};
