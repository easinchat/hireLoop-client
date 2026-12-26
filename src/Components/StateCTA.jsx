"use client";
import Image from "next/image";
import { motion } from "motion/react";

const StatsCTA = () => {
  const stats = [
    { icon: "♧", value: "50K", label: "Active Jobs" },
    { icon: "▥", value: "12K", label: "Companies" },
    { icon: "◎", value: "2M", label: "Job Seekers" },
    { icon: "☆", value: "97%", label: "Satisfaction Rate" },
  ];

  return (
    <section
      className="relative w-full min-h-[580px] md:min-h-[650px] 
      overflow-hidden bg-black bg-cover bg-center"
      style={{
        backgroundImage: "url('/cta-bg.png')",
      }}
    >
      {/* Natural Purple Glow */}
      <div
        style={{
          backgroundImage: "url('/globe.png')",
        }}
        className="absolute left-1/2 top-[40%] -translate-x-1/2
        w-[650px] h-[350px] rounded-full
        bg-violet-700/20 blur-[120px]"
      />

      {/* Globe */}
      <div className="absolute inset-0 pointer-events-none flex justify-center">
        <Image
          src="/globe.svg"
          alt="Global HireLoop Network"
          width={900}
          height={900}
          priority
          className="absolute w-[650px] sm:w-[750px] md:w-[900px]
          max-w-none h-auto top-[220px] md:top-[210px]
          opacity-90 object-contain
          [filter:drop-shadow(0_-10px_35px_rgba(100,60,255,0.25))]"
        />
      </div>

      {/* Top Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 pt-8 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2
          rounded-full border border-white/10
          bg-white/[0.04] px-4 py-2"
        >
          <span>💼</span>

          <span className="text-[10px] tracking-widest text-gray-300">
            50,000+ NEW JOBS THIS MONTH
          </span>
        </div>

        {/* Heading */}
        <h1
          className="mt-7 text-3xl md:text-5xl
          font-semibold tracking-tight text-white"
        >
          Find Your Dream Job Today
        </h1>

        <motion.p
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}
          className="mt-3 text-sm text-gray-400 leading-relaxed"
        >
          HireLoop connects top talent with world-class companies. Browse
          thousands of
          <br className="hidden md:block" />
          curated opportunities and land your next role — faster.
        </motion.p>

        {/* Search Bar */}
        <div
          className="mt-7 max-w-[650px] mx-auto
          flex flex-col sm:flex-row items-center gap-2
          rounded-xl border border-white/10
          bg-[#151515] p-2 shadow-2xl"
        >
          <input
            type="text"
            placeholder="⌕  Job title, skill or company"
            className="w-full flex-1 min-w-0 bg-transparent
            px-3 py-2 text-sm text-white outline-none
            placeholder:text-gray-500"
          />

          <div className="hidden sm:block w-px h-7 bg-white/10" />

          <input
            type="text"
            placeholder="◎  Location or Remote"
            className="w-full flex-1 min-w-0 bg-transparent
            px-3 py-2 text-sm text-white outline-none
            placeholder:text-gray-500"
          />

          <button
            className="w-full sm:w-10 h-10 shrink-0
            rounded-lg bg-indigo-600 hover:bg-indigo-500
            text-white transition"
            aria-label="Search jobs"
          >
            ⌕
          </button>
        </div>

        {/* Trending */}
        <div
          className="mt-4 flex flex-wrap items-center
          justify-center gap-2"
        >
          <span className="text-xs text-gray-500 mr-1">Trending Position</span>

          {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-white/10
                bg-white/[0.04] px-3 py-1
                text-[10px] text-gray-300"
              >
                {item}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Globe Text */}
      <div
        className="absolute z-10 left-0 right-0
        bottom-[170px] md:bottom-[175px] text-center px-4"
      >
        <h2
          className="text-xl md:text-2xl
          font-medium text-white/90 leading-snug"
        >
          Assisting over 15,000 job seekers
          <br />
          find their dream positions.
        </h2>
      </div>

      {/* Statistics */}
      <div
        className="absolute z-20 bottom-7 md:bottom-10
        left-0 right-0 max-w-6xl mx-auto px-5"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="min-h-[120px] md:min-h-[155px]
              rounded-xl border border-white/[0.08]
              bg-black/90 backdrop-blur-xl
              p-4 md:p-5 shadow-xl
              hover:border-violet-500/30 transition"
            >
              <span className="block text-white text-sm mb-7">{stat.icon}</span>

              <h3
                className="text-3xl md:text-4xl
                font-semibold text-white tracking-tight"
              >
                {stat.value}
              </h3>

              <p className="mt-2 text-[10px] md:text-xs text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCTA;
