import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Shield, Clock } from 'lucide-react';
import pricingHero from '@/assets/18.png'; // collage image on the right

const Pricing = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);
      const diff = midnight.getTime() - now.getTime();

      if (diff > 0) {
        setTimeLeft({
          hours: Math.floor(diff / (1000 * 60 * 60)),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const features = [
    'A step-by-step system to land jobs on Upwork',
    'All core skills you need to start earning fast',
    'Full access to The Earners Engine™ video program',
    'Profile audit and proposal feedback (limited time)',
    'Templates, job filters, cover letter scripts, etc',
    'Lifetime Access to private Latino Hustlers community',
    'Learn to become a VA, PM or Recruiter',
    'Built by a real Upworker who made $150k+',
    'No prior experience',
    'No extra tools or investment needed to start making money',
    "Bonus: 'Land Your First Client in 7 Days' Guide",
  ];

  return (
    <section id="price" className="relative py-12 bg-primary-darker overflow-hidden">
      {/* Soft background flares */}
      <div className="blur-object bo-tr-green" />
      <div className="blur-object bo-bl" />

      <div className="container mx-auto px-4 lg:px-8">
        {/* Tighter column spacing */}
        <div className="grid lg:grid-cols-2 items-start gap-4 md:gap-5 lg:gap-6 xl:gap-6 2xl:gap-8">
          {/* LEFT: Pricing Card */}
          <div className="order-2 lg:order-1">
            <div className="glass-card p-8 max-w-[520px] mx-auto lg:mx-0">
              {/* Price */}
              <div className="text-center mb-5">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <span className="text-2xl text-text-gray line-through">$49</span>
                  <span className="text-5xl font-bold text-accent-green">$19</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Shield className="w-5 h-5 text-accent-green" />
                  <span className="text-white text-sm italic">Cancel anytime</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-6">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
                    <span className="text-white text-sm leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Warning */}
              <div className="bg-accent-green/10 border border-accent-green/20 rounded-lg p-4 mb-5">
                <h4 className="text-white font-bold text-sm mb-1.5">
                  <span className="text-accent-green">LAST CHANCE:</span> Lock lifetime access for
                  $19 today. Next price: $49. Don&apos;t miss out.
                </h4>
                <p className="text-text-gray text-xs">✅ 7-Day Money-Back Guarantee (No Risk).</p>
              </div>

              {/* CTA */}
              <Button
                size="lg"
                aria-label="Book your spot now"
                className="
                  w-full rounded-full
                  bg-[#18b169] hover:bg-[#15a05b]
                  text-white uppercase font-extrabold tracking-wide
                  text-lg md:text-xl h-14 md:h-20
                  shadow-[0_16px_36px_rgba(24,177,105,0.35)]
                  hover:shadow-[0_20px_52px_rgba(24,177,105,0.45)]
                  transition-transform duration-300 hover:-translate-y-0.5
                  mb-3
                "
              >
                <a href="/pay.html">BOOK YOUR SPOT NOW</a>
              </Button>

              {/* Countdown */}
              <div className="flex items-center justify-center space-x-2 text-sm text-text-muted">
                <Clock className="w-4 h-4" />
                <span>Offer ends in:</span>
                <span className="text-white font-medium tabular-nums">
                  {String(timeLeft.hours).padStart(2, '0')}:
                  {String(timeLeft.minutes).padStart(2, '0')}:
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Heading + Image; pulled closer with stronger negative margin */}
          <div className="order-1 lg:order-2 lg:-ml-12 xl:-ml-16 2xl:-ml-24">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
              Your decision right now
              <br />
              <span className="text-accent-green">Will change your life forever</span>
            </h2>

            <div className="mx-auto max-w-[980px]">
              <img
                src={pricingHero}
                alt="Upwork success devices collage"
                className="block w-full h-auto object-contain"
                width={980}
                height={750}
                draggable="false"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
