import { Button } from '@/components/ui/button';
import academyImage from '@/assets/17.png';

const WhyChoose = () => {
  const reasons = [
    {
      title: '1. Learn from a Real Freelancer Who Did It',
      description:
        "Latino Hustlers Academy students are landing high-paying clients on Upwork earning thousands per month as virtual assistants, project managers, and recruiters. Are you ready to join them?",
    },
    {
      title: '2. Join a Driven Latino Community',
      description:
        "Inside the community, you'll find beginners, growing freelancers, and top earners who've all been where you are. You'll network, collaborate, and grow with others who share your hustle, background, and vision.",
    },
    {
      title: '3. Real Mentorship That Actually Helps',
      description:
        "You'll get feedback on your Upwork profile, proposals, and strategy, not generic advice. Our team plus Alberto himself host live calls, review student work, and offer one on one support. If you're stuck, we help you move forward quickly. No one wins alone. That's why we built this together.",
    },
    {
      title: '4. A Clear Plan You Can Actually Follow',
      description:
        'Latino Hustlers University gives you step by step guidance, weekly tasks, and templates you can copy and paste. We keep it simple so you stay focused and start winning jobs ASAP.',
    },
  ];

  return (
    <section className="relative py-20 bg-primary-darker overflow-hidden">
      {/* Blur Effects */}
      <div className="blur-object bo-bl"></div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose <span className="text-accent-green">Latino Hustlers Academy?</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <img
              src={academyImage}
              alt="Latino Hustlers Academy Community"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-8">
            {reasons.map((reason, index) => (
              <div key={index} className="group">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-green transition-colors">
                  {reason.title}
                </h3>
                <p className="text-text-gray leading-relaxed">{reason.description}</p>
              </div>
            ))}

            {/* CTA */}
            <div className="mt-5 flex justify-center lg:justify-start">
  <Button
    aria-label="Join the community"
    className="w-[316px] h-[64px] bg-[#18b169] hover:bg-[#15a05b] text-white font-regular text-[19px] flex items-center justify-center rounded-full"
  >
    <a href="/pay.html">JOIN THE COMMUNITY</a>
  </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
