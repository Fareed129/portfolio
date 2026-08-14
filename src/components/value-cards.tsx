import { motion } from "framer-motion";
import { VALUE_CARDS } from "../constants";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { SectionWrapper } from "../hoc";

const ValueCard = ({ title, description, index }: { title: string; description: string; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-tertiary rounded-2xl p-6 min-h-[120px] flex flex-col justify-center items-center text-center shadow-card border border-white/5 hover:-translate-y-2 transition-transform duration-300"
    >
      <h3 className="text-white text-[20px] font-bold tracking-wider mb-2 text-[#3B82F6]">
        {title}
      </h3>
      <p className="text-secondary text-[14px]">
        {description}
      </p>
    </motion.div>
  );
};

const ValueCards = () => {
  return (
    <SectionWrapper idName="value-cards">
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {VALUE_CARDS.map((card, index) => (
          <ValueCard key={card.title} index={index} {...card} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ValueCards;
