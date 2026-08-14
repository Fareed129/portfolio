import { motion } from "framer-motion";
import { STRENGTHS } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Strengths = () => {
  return (
    <SectionWrapper idName="strengths">
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>How I Work.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {STRENGTHS.map((strength, index) => (
          <motion.div
            key={strength.title}
            variants={fadeIn("up", "spring", index * 0.1, 0.75)}
            className="bg-tertiary p-6 rounded-2xl shadow-card border border-white/5 flex flex-col items-start gap-4 hover:border-[#3B82F6]/50 transition-colors duration-300"
          >
            <div className="w-10 h-10 rounded-full bg-[#3B82F6]/10 flex justify-center items-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#3B82F6]" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
               </svg>
            </div>
            <div>
              <h3 className="text-white text-[18px] font-bold">{strength.title}</h3>
              <p className="mt-2 text-secondary text-[14px] leading-[22px]">{strength.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Strengths;
