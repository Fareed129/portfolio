import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

// About
export const About = () => {
  return (
    <SectionWrapper idName="about">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        <div className="flex-1">
          {/* Title */}
          <motion.div variants={textVariant()}>
            <h2 className={styles.sectionHeadText}>About Me.</h2>
          </motion.div>

          {/* Body */}
          <motion.div
            variants={fadeIn(undefined, undefined, 0.1, 1)}
            className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px] flex flex-col gap-4"
          >
            <p>
              I am Mo. Fareed, a B.Sc. Mathematics graduate from Kumaun University with a practical interest in technology and digital solutions.
            </p>
            <p>
              My work combines analytical thinking with practical computer and digital skills. I work with Advanced Excel, data management, documentation, website handling, SEO, digital marketing and web technologies.
            </p>
            <p>
              I enjoy solving practical problems — organizing information, improving digital workflows, creating useful web solutions and communicating information clearly through digital platforms.
            </p>
            <p>
              My goal is to continue developing as a technology and digital professional while contributing to organizations through reliable, organized and practical digital work.
            </p>
          </motion.div>
        </div>

        {/* Profile Card */}
        <motion.div
          variants={fadeIn("left", "tween", 0.2, 1)}
          className="w-full md:w-[350px] bg-tertiary rounded-2xl p-6 shadow-card border border-white/5"
        >
          <div className="flex flex-col gap-4">
            <div className="border-b border-white/10 pb-4">
              <p className="text-secondary text-sm uppercase tracking-wider">Based in</p>
              <p className="text-white font-medium text-lg">Haldwani, Uttarakhand</p>
            </div>
            <div className="border-b border-white/10 pb-4">
              <p className="text-secondary text-sm uppercase tracking-wider">Education</p>
              <p className="text-white font-medium text-lg">B.Sc. Mathematics</p>
            </div>
            <div className="border-b border-white/10 pb-4">
              <p className="text-secondary text-sm uppercase tracking-wider">Experience</p>
              <p className="text-white font-medium text-lg">Web & Digital Operations</p>
            </div>
            <div>
              <p className="text-secondary text-sm uppercase tracking-wider">Focus</p>
              <p className="text-[#3B82F6] font-medium text-lg">Technology • Data • Digital</p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
