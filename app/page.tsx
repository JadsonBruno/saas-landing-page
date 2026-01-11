import { Navbar } from "./components/organisms/Navbar";
import { Hero } from "./components/organisms/Hero";
import { WhatYouGet } from "./components/organisms/WhatYouGet";
import { ForWho } from "./components/organisms/ForWho";
import { Features } from "./components/organisms/Features";
import { Testimonials } from "./components/organisms/Testimonials";
import { Integrations } from "./components/organisms/Integrations";
import { Pricing } from "./components/organisms/Pricing";
import { FAQ } from "./components/organisms/FAQ";
import { Footer } from "./components/organisms/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <WhatYouGet />
      <ForWho />
      <Features />
      <Testimonials />
      <Integrations />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}
