import { Button } from '@/components/ui/button';
import lhaLogo from '@/assets/lha-logo.png';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0e1624] to-[#0c1420] overflow-hidden flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/src/assets/vector.png')] bg-repeat opacity-20"></div>
      </div>
      
      {/* Blur Effects */}
      <div
        className="blur-object"
        style={{
          background: '#18b169',
          top: '-200px',
          right: '-200px',
          opacity: '0.3',
        }}
      ></div>
      
      {/* Background Icons */}
      <div className="absolute top-20 right-10 opacity-20">
        <div className="w-32 h-32 rounded-full border border-[#18b169]"></div>
      </div>
      <div className="absolute bottom-20 left-10 opacity-20">
        <div className="w-24 h-24 rounded-full bg-[#18b169]/20"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
        {/* Logo for Mobile */}
        <div className="md:hidden mb-6">
          <img
            src={lhaLogo}
            alt="Latino Hustlers Academy"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-white mb-2 font-inter">
            Latino Hustlers Academy
          </h1>
        </div>

        {/* Decorative / Logos */}
        <div className="mb-6">
          <img
            src="https://cdn.prod.website-files.com/680f972e4a4114f52df04510/68828943eea4e3b178bb8445_Icon_2.png"
            alt="Decorative icon"
            width="200"
            className="mx-auto mb-4"
          />
          <h1 style={{ fontFamily: 'Varela, sans-serif', fontSize: '65px', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>
  Latino Hustlers Academy
</h1>
  <img
  src="https://cdn.prod.website-files.com/680f972e4a4114f52df04510/688289e3f27a47205621276a_Jouw%20Merk%20Hier%20(26).png"
  alt="Brand Icon"
  width="240"
  height="12"
  style={{ display: 'block', margin: '-15px auto 0 auto' }}
/>
        </div>

        {/* Main Headline */}
        <h1 className="text-1xl md:text-1xl lg:text-2xl font-bold text-white leading-tight mb-6 font-inter">
          <span className="block">
            Escape Low-Pay Jobs. Escape The Ordinary.
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed font-inter">
          Latino Hustlers Academy is your first step toward financial freedom
          and remote independence. Join us today and take control of your
          future.
        </p>

        {/* CTA Button */}
    <Button
  asChild
  className="bg-[#18b169] hover:bg-[#15a05b] text-white font-regular text-19px px-24 py-8 rounded-full transition-all duration-300"
>
  <a href="\pay.html">
    JOIN NOW
  </a>
</Button> 
      </div>
    </section>  
  );
};

export default Hero;
