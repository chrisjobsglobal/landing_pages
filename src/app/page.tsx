import {
  Navbar,
  Hero,
  ScienceSection,
  HowItWorks,
  Benefits,
  Ingredients,
  Reviews,
  CTASection,
  Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ScienceSection />
      <HowItWorks />
      <Benefits />
      <Ingredients />
      <Reviews />
      <CTASection />
      <Footer />
    </main>
  );
}
