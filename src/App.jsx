import Hero from "./components/Hero/Hero";
import NavBar from "./components/NavBar/NavBar";
import Menus from "./components/Menus/Menus";
import Banner from "./components/Banner/Banner";
import Banner2 from "./components/Banner/Banner2";
import Banner3 from "./components/Banner/Banner3";
import Footer from "./components/Footer/Footer";
const App = () => {
  return (
    <>
      {/* overflow-x-clip (not hidden) so the sticky navbar keeps working */}
      <main className="overflow-x-clip">
        <NavBar />
        <Hero />
        <Menus />
        <Banner />
        <Banner2 />
        <Banner3 />
        <Footer />
      </main>
    </>
  );
};

export default App;
