import { motion } from "framer-motion";

// Animates the first time it scrolls into view (not on page load),
// so buttons further down the page animate together with their section.
const Btn = ({ fade, children }) => {
  return (
    <motion.div
      variants={fade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex justify-center md:justify-start">
      <button type="button" className="primary-btn flex items-center gap-2">
        {children}
      </button>
    </motion.div>
  );
};

export default Btn;
