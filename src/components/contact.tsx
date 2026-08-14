import { motion } from "framer-motion";
import { SOCIALS } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { slideIn, textVariant } from "../utils/motion";

export const Contact = () => {
  return (
    <SectionWrapper idName="contact">
      <div className="xl:mt-12 flex flex-col gap-10 overflow-hidden">
        <motion.div variants={textVariant()}>
          <h2 className={styles.sectionHeadText}>Let's Connect.</h2>
          <p className="mt-4 text-secondary text-[18px] max-w-3xl leading-[30px]">
            I'm open to opportunities involving technology, data management, website operations, digital communication and practical computer-based work.
          </p>
        </motion.div>

        <motion.div
          variants={slideIn("up", "tween", 0.2, 1)}
          className="bg-black-100 p-8 rounded-2xl border border-white/5 shadow-card"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact Details */}
            <div className="flex flex-col gap-8">
              <div>
                <p className="text-secondary text-sm uppercase tracking-wider mb-2">Location</p>
                <p className="text-white text-lg font-medium flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#3B82F6]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  Haldwani, Uttarakhand
                </p>
              </div>
              
              <div>
                <p className="text-secondary text-sm uppercase tracking-wider mb-2">Phone</p>
                <a href="tel:+919837346352" className="text-white hover:text-[#3B82F6] text-lg font-medium flex items-center gap-2 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#3B82F6]" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  +91 98373 46352
                </a>
              </div>

              <div>
                <p className="text-secondary text-sm uppercase tracking-wider mb-2">Email</p>
                <a href="mailto:fareed.work.in@gmail.com" className="text-white hover:text-[#3B82F6] text-lg font-medium flex items-center gap-2 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#3B82F6]" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  fareed.work.in@gmail.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-col gap-8">
              <p className="text-secondary text-sm uppercase tracking-wider">Socials</p>
              <div className="flex flex-col gap-4">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white hover:text-[#3B82F6] transition-colors p-4 bg-tertiary rounded-xl border border-white/5 w-fit"
                  >
                    <span className="font-medium">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
