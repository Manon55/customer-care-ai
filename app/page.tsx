import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Research from "./components/Research";
import Stats from "./components/Stats";
import Trends from "./components/Trends";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Research />
        <Stats />
        <Trends />
      </main>
      <Footer />
    </>
  );
}
