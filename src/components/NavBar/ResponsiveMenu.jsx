import { motion, AnimatePresence } from "framer-motion";
import { NavBarMenu } from "./navLinks";

const ResponsiveMenu = ({ open, onClose }) => {
  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.5 }}
          className="z-20 w-full top-20 left-0 fixed md:hidden block">
          {/*  menu list */}
          <MenuList onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

function MenuList({ onClose }) {
  return (
    <div className="text-xl font-semibold uppercase bg-primary text-white rounded-3xl py-10 m-6">
      <ul className="flex flex-col items-center gap-10">
        {NavBarMenu.map((link) => (
          <li key={link.id}>
            <a href={link.url} onClick={onClose}>
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ResponsiveMenu;
