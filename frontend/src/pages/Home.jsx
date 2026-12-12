import CtaBanner from "@/components/home/CtaBanner";
import About from "@/components/home/About";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <div className="pt-8">
        <CtaBanner />
      </div>
    </>
  );
}