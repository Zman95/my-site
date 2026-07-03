// This is your home page. Notice how short and readable it is: instead of one
// giant file, it just imports each component ("LEGO brick") and stacks them in
// the order they should appear. Each brick lives in its own file in /components.
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import AskAI from "@/components/AskAI";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SideScenery from "@/components/SideScenery";

export default function Home() {
  return (
    <>
      <SideScenery />
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <AskAI />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
