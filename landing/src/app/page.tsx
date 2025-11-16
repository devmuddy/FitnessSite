import { FloatingHeader } from "@/components/ui/floating-header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Programs from "@/components/sections/Programs";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <FloatingHeader />
      <Hero />
      <About />
      <Programs />
      <Testimonials />
    </div>
  );
}