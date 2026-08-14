import { motion } from "framer-motion";
import { EDUCATION } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const EducationCard = ({ year, degree, institution, college, description, index }: any) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.2, 0.75)}
      className="bg-tertiary p-6 rounded-2xl flex flex-col md:flex-row gap-4 shadow-card border border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-2 h-full bg-[#3B82F6]"></div>
      <div className="md:w-[150px] flex-shrink-0">
        <p className="text-[#3B82F6] font-bold text-[24px]">{year}</p>
      </div>
      <div>
        <h3 className="text-white text-[22px] font-bold">{degree}</h3>
        <p className="text-secondary text-[16px] font-medium mt-1">
          {institution} {college && `• ${college}`}
        </p>
        {description && (
          <p className="text-white-100 text-[14px] mt-3 max-w-2xl leading-[24px]">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
};

const Education = () => {
  return (
    <SectionWrapper idName="education">
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Education.</h2>
      </motion.div>

      <div className="mt-10 flex flex-col gap-6">
        {EDUCATION.map((edu, index) => (
          <EducationCard key={edu.degree} index={index} {...edu} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Education;
