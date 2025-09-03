import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhatIs from '@/components/WhatIs';
import Skills from '@/components/Skills';
import Results from '@/components/Results';
import WhyChoose from '@/components/WhyChoose';
import Curriculum from '@/components/Curriculum';
import Pricing from '@/components/Pricing';
import Steps from '@/components/Steps';
import Community from '@/components/Community';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <WhatIs />
      <Skills />
      <Results />
      <WhyChoose />
      <Curriculum />
      <Pricing />
      <Steps />
      <Community />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
