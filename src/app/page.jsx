import Cursor from "../components/Cursor";
import SnowCanvas from "../components/SnowCanvas";
import ScrollProgress from "../components/ScrollProgress";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Countdown from "../components/Countdown";
import Lineup from "../components/Lineup";
import Story from "../components/Story";
import Gallery from "../components/Gallery";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-full focus:bg-neon-pink focus:px-5 focus:py-3 focus:font-display focus:text-sm focus:tracking-wider focus:text-black"
      >
        Saltar para o conteúdo
      </a>
      <Cursor />
      <ScrollProgress />
      <div className="grain" aria-hidden="true" />
      <Nav />

      <main className="relative">
        <Hero />
        <Marquee />
        <Countdown />
        <Lineup />
        <Story />
        <Gallery />
        <Newsletter />
      </main>

      <Footer />
      <SnowCanvas density={0.35} z={30} />
    </>
  );
}