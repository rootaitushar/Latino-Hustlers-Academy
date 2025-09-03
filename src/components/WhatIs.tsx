import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import videoThumbnail from '@/assets/12.png';

const WhatIs = () => {
  return (
    <section id="what-is" className="relative py-20 bg-[#0e1624] overflow-hidden">
      {/* Subtle diagonal tint */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#18b169]/15 via-transparent to-[#18b169]/10 opacity-30" />
      </div>

      {/* Optional blurred accent */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#18b169]/15 blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Heading */}
       <h2
  className="text-center text-4xl md:text-5xl font-bold text-white leading-tight"
  style={{ fontFamily: 'Varela, sans-serif' }}
>
  What Is Latino Hustlers University?
</h2>

        {/* Video / Thumbnail */}
        <div className="mt-8">
          <div className="relative mx-auto max-w-4xl group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 border border-[#18b169]/20 shadow-2xl">
              <img
                src={videoThumbnail}
                alt="What is Latino Hustlers Academy Video"
                className="w-full h-auto rounded-3xl transition-transform duration-300 group-hover:scale-105"
              />

              {/* Play overlay */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="w-24 h-24 rounded-full bg-black/35 backdrop-blur-md ring-4 ring-white/15 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-10 h-10 text-white fill-white ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-headline */}
        <h3 className="mt-10 text-center text-2xl md:text-3xl font-light text-white font-inter">
          Your Life Doesn’t Have to Be Call Centers &amp; $5/hour Jobs.
        </h3>

        {/* Body copy */}
        <div className="mt-4 mx-auto max-w-3xl text-center">
          <p className="text-lg text-gray-300 leading-relaxed font-inter">
            The world has changed. Opportunities aren’t in offices, they’re online.
            Thousands of people are already making money remotely while you’re stuck
            working for pennies.<br /> Why not you?
          </p>
        </div>

        {/* Green highlight line */}
        <p className="mt-6 text-center text-[#18b169] font-light text-lg font-inter tracking-wide">
          PROVEN SYSTEM · REAL MENTORSHIP · RESULTS-DRIVEN COMMUNITY
        </p>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Button
            asChild
            className="bg-[#18b169] hover:bg-[#15a05b] text-white font-regular text-19px px-24 py-8 rounded-full shadow-xl transition-transform duration-300 hover:scale-105"
          >
            <a href="/pay.html">
              BOOK YOUR SPOT NOW
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhatIs;
