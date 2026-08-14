import { motion } from "framer-motion";
import { LANGUAGES } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Languages = () => {
  return (
    <SectionWrapper idName="languages">
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Language & Typing.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {LANGUAGES.map((lang, index) => (
          <motion.div
            key={lang.language}
            variants={fadeIn("up", "spring", index * 0.2, 0.75)}
            className="bg-tertiary p-6 rounded-2xl flex flex-col gap-3 shadow-card border border-white/5"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-white text-[22px] font-bold">{lang.language}</h3>
              <span className="text-[#3B82F6] font-medium px-3 py-1 bg-[#3B82F6]/10 rounded-full text-sm">
                {lang.proficiency}
              </span>
            </div>
            <p className="text-secondary text-[16px]">{lang.details}</p>
            <div className="mt-2 bg-[#111827] p-4 rounded-xl border border-white/5 flex items-center justify-between">
              <span className="text-white-100 text-sm">Typing Speed</span>
              <span className="text-white font-bold text-lg">{lang.typingSpeed}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Languages;
