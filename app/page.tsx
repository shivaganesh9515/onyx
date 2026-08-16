import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Philosophy from "./components/Philosophy";
import Training from "./components/Training";
import Sanctuary from "./components/Sanctuary";
import Membership from "./components/Membership";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Stats />
        <Philosophy />
        <Training />
        <Sanctuary />
        <Membership />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
