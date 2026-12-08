import BannerPng from "../../assets/banner-bg.jpg";
import { motion } from "framer-motion";
import { FadeLeft } from "../../utility/animation";
import { IoBagHandleOutline } from "react-icons/io5";
import BTN from "../BTN/BTN";
import FadeText from "../FadeText/FadeText";
const bgStyle = {
  backgroundImage: `url(${BannerPng})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",
};
const Banner3 = () => {
  return (
    <section className="container mb-12">
      {/* Same horizontal padding the nested .container used to add, without nesting containers */}
      <div
        style={bgStyle}
        className="flex justify-end px-4 sm:px-8 lg:px-16 xl:px-20 2xl:px-24
      space-y-6 md:space-y-0 py-14 rounded-3xl">
        {/* Brand info */}
        <BannerInfo />
      </div>
    </section>
  );
};

function BannerInfo() {
  return (
    // Pinned dark text: this sits on a light photo in both themes.
    <div className="flex flex-col justify-center text-stone-900">
      <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
        <motion.h2
          variants={FadeLeft(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl lg:text-6xl font-bold uppercase">
          Brand info
        </motion.h2>
        <FadeText fade={FadeLeft(0.7)}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maiores,
          nobis omnis minus nesciunt consequatur cupiditate sequi reprehenderit.
          Consequuntur itaque voluptates sint quasi nobis, ipsam iusto
          voluptatem necessitatibus eos aliquam. Facere!
        </FadeText>

        {/* button section */}
        <BTN fade={FadeLeft(1.1)}>
          <span>
            <IoBagHandleOutline />
          </span>
          Order Now
        </BTN>
      </div>
    </div>
  );
}

export default Banner3;
