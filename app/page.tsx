import Navbar from "@/app/components/navbar/navbar";
import Hero from "@/app/components/hero/hero";
import About from "@/app/components/about/about";
import Services from "@/app/components/services/services";
import Projects from "@/app/components/projects/projects";
import Process from "@/app/components/process/process";
import Steps from "@/app/components/steps/steps";
import Footer from "@/app/components/footer/footer";

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <Steps />
      <Footer />
    </main>
  );
}
