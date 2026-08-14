import { motion } from "framer-motion";
import { Tilt } from "react-tilt";

import { styles } from "../styles";
import { cn } from "../utils/lib";

// Hero
export const Hero = () => {
  return (
    <section className="relative w-full min-h-screen mx-auto flex items-start md:items-center justify-center pt-32 pb-10 md:pt-20">
      <div
        className={cn(
          styles.paddingX,
          "max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 w-full"
        )}
      >
        {/* LEFT COLUMN */}
        <div className="flex-1 flex flex-col justify-center items-start">
          <p className="text-[#3B82F6] font-bold text-sm tracking-widest uppercase mb-2">
            Technology • Data • Digital
          </p>
          <h1 className={cn(styles.heroHeadText, "text-white")}>
            MO. FAREED
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-white mt-2">
            Building practical digital solutions for real-world problems.
          </p>
          <p className={cn(styles.heroSubText, "mt-4 text-secondary max-w-lg")}>
            I work across data, web, digital communication and technology — turning everyday requirements into organized, practical digital solutions.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href="#projects"
              className="px-8 py-3 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
            >
              View My Work
            </a>
            <a
              href="/Mo-Fareed-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-transparent border-2 border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white rounded-lg font-medium transition-colors"
            >
              Download Resume
            </a>
          </div>

          <div className="flex items-center gap-2 mt-8 text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">Haldwani, Uttarakhand</span>
          </div>
        </div>

        {/* RIGHT COLUMN (PHOTO) */}
        <div className="flex-1 flex justify-center items-center">
          <Tilt
            options={{
              max: 15,
              scale: 1.05,
              speed: 400,
            }}
            className="w-full max-w-[350px] sm:max-w-[400px] p-[2px] rounded-[30px] bg-gradient-to-br from-[#3B82F6] to-transparent shadow-card"
          >
            <div className="bg-tertiary rounded-[30px] p-2 flex justify-center items-center">
              <img
                src="/images/profile/new-profile.png"
                alt="Mo. Fareed"
                className="w-full h-auto object-cover rounded-[24px]"
              />
            </div>
          </Tilt>
        </div>
      </div>

      {/* Scroll to about section */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
