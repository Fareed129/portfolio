import { motion } from "framer-motion";
import { CAPABILITIES } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const CapabilityCard = ({ title, description, skills, index }: any) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.1, 0.75)}
      className="bg-tertiary p-6 rounded-2xl w-full shadow-card border border-white/5"
    >
      <div className="flex flex-col h-full">
        <h3 className="text-white text-[20px] font-bold mb-4">{title}</h3>
        <p className="text-secondary text-[14px] mb-6 flex-grow">{description}</p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill: string) => (
            <span
              key={skill}
              className="text-[12px] bg-[#111827] text-[#94A3B8] px-3 py-1 rounded-full border border-white/5"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Capabilities = () => {
  return (
    <SectionWrapper idName="capabilities">
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>What I Can Do.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CAPABILITIES.map((capability, index) => (
          <CapabilityCard key={capability.title} index={index} {...capability} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Capabilities;
