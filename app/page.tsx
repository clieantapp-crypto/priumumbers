import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { FeaturedNumbers } from "@/components/featured-numbers";
import { Categories } from "@/components/categories";
import { HowItWorks } from "@/components/how-it-works";
import { Footer } from "@/components/footer";
import { Init } from "@/components/init";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Init />
      <Header />
      <Hero />
      <FeaturedNumbers />
      <Categories />
      <HowItWorks />
      <Footer />
    </main>
  );
}
