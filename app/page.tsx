import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Featured, Categories, WhyUs, About, FinalCTA } from "@/components/Sections";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Featured />
        <Categories />
        <WhyUs />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
