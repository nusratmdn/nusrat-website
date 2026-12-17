
import Background from "./components/Background/Background";
import Hero from "./components/Hero/Hero";
import HeroSlideshow from "./components/Hero/HeroSlideshow";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05070A]">
      <HeroSlideshow />
      <Background />
      <Hero />
    </main>
  );
}
