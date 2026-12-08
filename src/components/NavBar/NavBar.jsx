import { useState } from "react";
import { MdClose, MdMenu, MdOutlineShoppingCart } from "react-icons/md";
import ResponsiveMenu from "./ResponsiveMenu";
import { motion } from "framer-motion";
import Logo from "../Logo/Logo";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import { NavBarMenu } from "./navLinks";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav
        className="sticky top-0 z-30 bg-white/80 dark:bg-stone-900/80
          backdrop-blur-md shadow-sm dark:shadow-black/40 transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="container flex justify-between items-center py-4 md:pt-4">
          {/* logo section  */}
          <Logo />
          <div className="flex items-center gap-4">
            {/* menu section  */}
            <Menu />
            {/* light / dark theme switch (all screen sizes) */}
            <ThemeToggle />
            {/* Mobile Hamburger menu section  */}
            <Hamburger isOpen={isOpen} setIsOpen={setIsOpen} />
          </div>
        </motion.div>
      </nav>
      {/* Mobile Menu section */}
      <ResponsiveMenu open={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

function Menu() {
  return (
    <div className=" hidden md:block">
      <ul className="flex items-center text-gray-600 dark:text-stone-300 gap-6">
        {NavBarMenu.map((link) => (
          <li key={link.id} className="text-xl">
            <a
              href={link.url}
              className=" inline-block py-1 px-3 font-semibold hover:text-primary hover:shadow-[0_3px_0_-1px_#ef4444] dark:hover:text-primary-light">
              {link.title}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            aria-label="Shopping cart"
            className="text-2xl p-2 rounded-full hover:bg-primary hover:text-white duration-200">
            <MdOutlineShoppingCart />
          </button>
        </li>
      </ul>
    </div>
  );
}

function Hamburger({ isOpen, setIsOpen }) {
  return (
    <button
      type="button"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      onClick={() => setIsOpen(!isOpen)}
      className="md:hidden block text-4xl">
      {isOpen ? <MdClose /> : <MdMenu />}
    </button>
  );
}

export default NavBar;
