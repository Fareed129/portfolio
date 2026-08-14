import { useState } from "react";
import { Tilt } from "react-tilt";
import { motion, AnimatePresence } from "framer-motion";

import { PROJECTS } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  badge,
  features,
  live_site_link,
  source_code_link,
}: any) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.3 }}
  >
    <Tilt
      options={{
        max: 15,
        scale: 1,
        speed: 450,
      }}
      className={cn(
        "bg-tertiary p-5 rounded-2xl w-full border shadow-card flex flex-col h-full",
        badge ? "border-[#3B82F6]" : "border-white/5"
      )}
    >
      <div className="relative w-full h-[230px]">
        {/* Work image */}
        <div className="w-full h-full bg-[#111827] rounded-2xl flex justify-center items-center overflow-hidden">
           <img
            src={image}
            alt={name}
            className="w-full h-full object-cover opacity-80"
            onError={(e) => {
              // fallback if image not found
              (e.target as HTMLImageElement).src = `https://placehold.co/600x400/111827/3B82F6?text=${name.replace(/ /g, '+')}`;
            }}
          />
        </div>

        {badge && (
          <div className="absolute top-3 left-3 bg-[#3B82F6] text-white text-[12px] font-bold px-3 py-1 rounded-full shadow-lg">
            {badge}
          </div>
        )}
      </div>

      {/* Work Info */}
      <div className="mt-5 flex-grow">
        <h3 className="text-white font-bold text-[22px]">{name}</h3>
        <p className="mt-2 text-secondary text-[14px] leading-[22px]">{description}</p>
        
        {features && features.length > 0 && (
          <ul className="mt-4 list-disc ml-5 space-y-1">
            {features.map((feature: string, idx: number) => (
              <li key={idx} className="text-white-100 text-[12px]">{feature}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Work Tag */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag: any, tagIdx: number) => (
          <p key={`Tag-${tagIdx}`} className={cn(tag.color, "text-[12px] font-medium")}>
            #{tag.name}
          </p>
        ))}
      </div>

      {/* Action Buttons */}
      {(source_code_link || live_site_link) && (
        <div className="mt-6 flex items-center gap-3">
          {live_site_link && (
            <a
              href={live_site_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-[#3B82F6] hover:bg-blue-600 text-white text-center text-sm font-medium py-2 px-4 rounded-lg transition-colors"
            >
              View Project
            </a>
          )}
          {source_code_link && (
            <a
              href={source_code_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-tertiary border border-[#3B82F6] hover:bg-[#3B82F6] text-white text-center text-sm font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Source Code
            </a>
          )}
        </div>
      )}
    </Tilt>
  </motion.div>
);

// Works
export const Works = () => {
  const [filter, setFilter] = useState("All");
  
  const categories = ["All", "Web", "Data", "Digital", "Design"];

  const filteredProjects = PROJECTS.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <SectionWrapper idName="projects">
      <>
        {/* Title */}
        <motion.div variants={textVariant()}>
          <h2 className={styles.sectionHeadText}>Selected Work.</h2>
          <p className="mt-2 text-[#3B82F6] text-[18px] max-w-3xl leading-[30px] font-medium">
            Practical projects across data, web and digital communication.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-5 py-2 rounded-full text-[14px] font-medium transition-all duration-300",
                filter === cat
                  ? "bg-[#3B82F6] text-white shadow-lg"
                  : "bg-tertiary text-secondary hover:text-white border border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Card */}
        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.name} index={i} {...project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </>
    </SectionWrapper>
  );
};
