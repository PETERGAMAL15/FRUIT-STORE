import { motion } from "framer-motion";

// Paragraph that animates with the given variant the first time it scrolls into view.
const FadeText = ({ fade, className, children }) => {
  return (
    <motion.p
      variants={fade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}>
      {children}
    </motion.p>
  );
};

export default FadeText;
