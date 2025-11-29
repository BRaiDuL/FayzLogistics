"use client";

import { useTranslation } from "react-i18next";
import { useTheme } from "../contexts/ThemeContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const backgroundImages = [
  "https://plus.unsplash.com/premium_photo-1661955588369-b0d28de38b45?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHVya2V5JTIwY291bnRyeXxlbnwwfHwwfHx8MA%3D%3D",
  "https://www.eiu.com/n/wp-content/uploads/2022/03/shutterstock_1923669935-scaled.jpg",
  "https://images.unsplash.com/photo-1716146705025-dadcab92b491?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hpbmElMjBjaXR5fGVufDB8fDB8fHww",
];

const HeroSection = () => {
  const { t } = useTranslation();
  const { isDark } = useTheme();

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Swiper */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        effect="fade"
        loop
        className="absolute inset-0 z-0"
      >
        {backgroundImages.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${img})`,
                backgroundBlendMode: "overlay",
                backgroundColor: isDark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.2)",
              }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
        <div className="w-full max-w-3xl sm:max-w-5xl mx-auto animate-fade-in">
          <div className="mb-6 sm:mb-8 transform hover:scale-105 transition-transform duration-300">
            <div className="flex justify-center items-center gap-[20px]">
              <h1
                className={`pt-[40px] pb-[100px] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 animate-slide-up leading-tight ${isDark
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
                    : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"
                  }`}
              >
                {t("nav.logo")}
              </h1>
            </div>

            <h1
              className={`text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 animate-slide-up leading-tight ${isDark
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500"
                  : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800"
                }`}
            >
              {t("hero.title")}
              <span
                className={`block animate-gradient-x ${isDark
                    ? "bg-gradient-to-r from-pink-300 via-purple-400 to-indigo-500 bg-clip-text text-transparent"
                    : "bg-gradient-to-r from-pink-600 via-purple-700 to-indigo-800 bg-clip-text text-transparent"
                  }`}
              >
                {t("hero.subtitle")}
              </span>
            </h1>
          </div>

          <p
            className={`text-lg sm:text-2xl md:text-3xl mb-6 sm:mb-10 animate-slide-up font-light backdrop-blur-sm ${isDark ? "text-gray-200" : "text-white"
              }`}
            style={{ animationDelay: "0.3s" }}
          >
            {t("hero.description")}
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center text-base sm:text-lg animate-slide-up"
            style={{ animationDelay: "0.6s" }}
          >
            {/* Optional buttons can be added here */}
          </div>
        </div>
      </div>

      {/* Floating Icons */}
      <div
        className={`absolute top-20 left-6 text-4xl sm:text-7xl animate-float transition-colors duration-300 cursor-pointer ${isDark ? "text-white/20 hover:text-cyan-300" : "text-white/30 hover:text-cyan-500"
          }`}
      >
        📦
      </div>
      <div
        className={`absolute top-40 right-6 text-3xl sm:text-5xl animate-float transition-colors duration-300 cursor-pointer ${isDark ? "text-white/20 hover:text-blue-300" : "text-white/30 hover:text-blue-500"
          }`}
        style={{ animationDelay: "2s" }}
      >
        🚛
      </div>
      <div
        className={`absolute bottom-20 left-6 text-4xl sm:text-6xl animate-float transition-colors duration-300 cursor-pointer ${isDark ? "text-white/20 hover:text-purple-300" : "text-white/30 hover:text-purple-500"
          }`}
        style={{ animationDelay: "4s" }}
      >
        ✈️
      </div>
      <div
        className={`absolute top-1/2 right-6 text-3xl sm:text-4xl animate-float transition-colors duration-300 cursor-pointer ${isDark ? "text-white/15 hover:text-pink-300" : "text-white/20 hover:text-pink-500"
          }`}
        style={{ animationDelay: "6s" }}
      >
        🌍
      </div>
    </section>
  );
};

export default HeroSection;
