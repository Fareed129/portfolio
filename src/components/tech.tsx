import { motion } from "framer-motion";
import { SKILLS_CATEGORIES } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

export const Tech = () => {
  return (
    <SectionWrapper idName="skills">
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Skills.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILLS_CATEGORIES.map((category, index) => (
          <motion.div
            key={category.title}
            variants={fadeIn("up", "spring", index * 0.1, 0.75)}
            className="bg-tertiary p-6 rounded-2xl shadow-card border border-white/5"
          >
            <h3 className="text-white text-[20px] font-bold mb-4 border-b border-white/10 pb-2">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3 mt-4">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-[#111827] text-white px-4 py-2 rounded-lg border border-white/10 text-[14px] font-medium shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
