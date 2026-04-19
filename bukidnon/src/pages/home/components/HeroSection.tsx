import { useEffect, useRef } from "react";
import bcfLogoBrown from "@/assets/BCF-logo-brown.png";
import heroVideo from "@/assets/HERO.webm";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applyPlaybackRate = () => {
      video.defaultPlaybackRate = 0.5;
      video.playbackRate = 0.5;
    };

    applyPlaybackRate();
    video.addEventListener("loadedmetadata", applyPlaybackRate);
    video.addEventListener("canplay", applyPlaybackRate);

    return () => {
      video.removeEventListener("loadedmetadata", applyPlaybackRate);
      video.removeEventListener("canplay", applyPlaybackRate);
    };
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        >
          <source src={heroVideo} type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-brown-900/55 via-brown-900/30 to-brown-900/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/55 via-forest-900/20 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08)_0%,_rgba(255,255,255,0.02)_28%,_rgba(9,26,15,0.22)_62%,_rgba(9,26,15,0.48)_100%)]"></div>
      </div>

      {/* Decorative leaf elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-sage-400/10 blur-2xl"></div>
        <div className="absolute bottom-40 right-20 w-48 h-48 rounded-full bg-orange-500/10 blur-3xl"></div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 w-full">
        <div className="max-w-5xl mx-auto w-full">
          {/* Festival badge */}
          <div className="inline-flex items-center space-x-2 px-5 mb-8">
            <img
              alt="Bukidnon Coffee Festival"
              className="h-28 sm:h-40 md:h-48 w-auto object-contain brightness-0 invert"
              src={bcfLogoBrown}
            />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-white mb-4 leading-tight tracking-wide font-display">
            BUKIDNON
          </h1>
          <div className="text-2xl sm:text-4xl md:text-6xl font-light text-sage-300 tracking-widest mb-4 font-display italic">
            Coffee Festival
          </div>
          <div className="flex items-center justify-center mb-8">
            <div className="w-16 h-px bg-orange-400/60"></div>
            <div className="w-2 h-2 bg-orange-400 rounded-full mx-3"></div>
            <span className="text-orange-300 text-sm tracking-widest uppercase font-medium">
              Bukidnon, Philippines
            </span>
            <div className="w-2 h-2 bg-orange-400 rounded-full mx-3"></div>
            <div className="w-16 h-px bg-orange-400/60"></div>
          </div>

          <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            Celebrating the finest mountain-grown coffee in the Philippines —
            where heritage, community, and exceptional flavor come together in
            one unforgettable festival.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://coffee.bukidnon.biz/register"
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-base font-bold transition-all duration-300 hover:scale-105 flex items-center space-x-3 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-calendar-event-line"></i>
              <span>REGISTER NOW</span>
            </a>
            <a
              href="#about"
              className="border-2 border-sage-400 text-sage-300 hover:bg-sage-400 hover:text-forest-900 px-10 py-4 rounded-full text-base font-bold transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
            >
              ABOUT THE FESTIVAL
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-white/60">
            <span className="text-xs mb-2 tracking-widest uppercase">
              Scroll
            </span>
            <i className="ri-arrow-down-line text-lg"></i>
          </div>
        </div>
      </div>
    </section>
  );
}
