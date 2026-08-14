import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const ResumeCTA = () => {
  return (
    <SectionWrapper idName="resume">
      <motion.div
        variants={fadeIn("up", "spring", 0.2, 0.75)}
        className="bg-gradient-to-r from-tertiary to-[#111827] p-10 rounded-[30px] border border-[#3B82F6]/20 shadow-[0_0_40px_rgba(59,130,246,0.1)] flex flex-col md:flex-row items-center justify-between gap-10"
      >
        <div className="flex-1">
          <motion.div variants={textVariant()}>
            <h2 className={styles.sectionHeadText}>Want the Complete Profile?</h2>
          </motion.div>
          <p className="mt-4 text-secondary text-[18px] max-w-2xl leading-[30px]">
            Download my one-page resume for a quick overview of my education, experience, skills and projects.
          </p>
        </div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-shrink-0"
        >
          <a
            href="/Mo-Fareed-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#3B82F6] hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-[18px] transition-colors shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Resume
          </a>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
};

export default ResumeCTA;
