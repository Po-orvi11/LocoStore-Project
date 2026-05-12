

import Footer from "../../OuterParts/Footer";
import HeroSection from "./HeroSection";
import Navbar from "./Navbar";
import Products from "../../OuterParts/Products";

export default function HomePage() {

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar/>
    <main className="flex-1 ">
        <HeroSection />
        <Products />
      </main>
      <Footer />
    </div>
  );
}
