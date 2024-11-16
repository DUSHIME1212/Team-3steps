import About from "@/components/About";
import Hero from "@/components/Hero";
import Listings from "@/components/Listings";
import Testinmonial from "@/components/Testinmonial";


export default function Home() {
  return (
    <main className="">
      <Hero />
      <About />
      <Listings />
      <Testinmonial />
    </main>
  );
}
