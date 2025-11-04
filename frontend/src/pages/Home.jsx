import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import WhyChooseSection from "../components/WhyChooseSection";
import AboutUs from "../components/AboutUs";
import MenuPage from "../components/MenuPage";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhyChooseSection></WhyChooseSection>
      <AboutUs></AboutUs>
      <MenuPage></MenuPage>
    </>
  );
}
