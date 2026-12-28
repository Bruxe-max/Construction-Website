import CapabilitiesScroll from "@/components/CapabilitiesScroll";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import RfqProvider from "@/components/RfqProvider";

export default function Home() {
  return (
    <RfqProvider>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <CapabilitiesScroll />
      </main>
      <Footer />
    </RfqProvider>
  );
}