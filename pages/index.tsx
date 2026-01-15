import Hero from "@/src/components/Hero/Hero";
import UseCases from "@/src/components/UseCases";
import Testimonials from "@/src/components/Testimonials";
import FAQ from "@/src/components/FAQ";
import Footer from "@/src/components/Footer";
import SocialProof from "@/src/components/SocialProof";

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <UseCases />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}
