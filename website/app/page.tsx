import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Why from "@/components/Why";
import PromptsSection from "@/components/PromptsSection";
import ScenariosSection from "@/components/ScenariosSection";
import ResourceTypes from "@/components/ResourceTypes";
import SetupSection from "@/components/SetupSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      {/* <Why /> */}
      <PromptsSection />
      <ScenariosSection />
      <ResourceTypes />
      <SetupSection />
      <Footer />
    </>
  );
}
