import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackgroundEffects from "./components/BackgroundEffects";

export default function Home() {
  return (
    <main className="overflow-hidden">

      <BackgroundEffects />

      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />

    </main>
  );
}