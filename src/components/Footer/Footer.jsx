import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";
import Logo from "../Logo/Logo";

// TODO: replace "#" with the store's real social profile URLs
// (then add target="_blank" rel="noopener noreferrer" to the <a>).
const SocialLinks = [
  { id: 1, label: "Facebook", url: "#", icon: FaFacebook },
  { id: 2, label: "Twitter", url: "#", icon: FaTwitter },
  { id: 3, label: "Instagram", url: "#", icon: FaInstagram },
  { id: 4, label: "YouTube", url: "#", icon: FaYoutube },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary/10 py-12 mt-12">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        className="container flex flex-col md:flex-row justify-between
      items-center">
        {/* Logo Section */}
        <Logo />

        {/* Social Icons section */}
        <FooterLinks />
      </motion.div>
    </footer>
  );
};

function FooterLinks() {
  return (
    <div
      className="flex items-center gap-4 text-3xl
              text-gray-700 dark:text-stone-300 mt-6">
      {SocialLinks.map(({ id, label, url, icon: Icon }) => (
        <a
          key={id}
          href={url}
          aria-label={label}
          className="hover:text-primary dark:hover:text-primary-light duration-200">
          <Icon />
        </a>
      ))}
    </div>
  );
}
export default Footer;
