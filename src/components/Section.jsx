import { motion } from "framer-motion";

const Section = ({ id, title, children }) => {
  return (
    <section id={id} className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-8"
        >
          {title}
        </motion.h2>
        {children}
      </div>
    </section>
  );
};

export default Section;