import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import SignatureDishes from "@/components/sections/SignatureDishes";
import Menu from "@/components/sections/Menu";
import Experience from "@/components/sections/Experience";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import OpeningHours from "@/components/sections/OpeningHours";
import LocationContact from "@/components/sections/LocationContact";
import Reservation from "@/components/sections/Reservation";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SignatureDishes />
        <Menu />
        <Experience />
        <Gallery />
        <Testimonials />
        <OpeningHours />
        <LocationContact />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
