import { Button } from '@/components/ui/button';
import communityImage from '@/assets/22.png';
import academyDashboard from '@/assets/23.png';

const Community = () => {
  return (
    <>
      {/* Community Section */}
      <section className="relative py-20 bg-primary-darker overflow-hidden">
        {/* Blur Effects */}
        <div className="blur-object bo-bl"></div>
        
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div>
  <img 
    src={communityImage} 
    alt="Latino Community" 
    className="w-[476px] h-[580px] rounded-2xl shadow-2xl object-cover"
  />
</div>

            {/* Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Community Built For <span className="text-accent-green">Latinos Who Take Action</span>
              </h2>
              
              <div className="space-y-6 text-text-gray leading-relaxed">
                <p>
                  The people winning inside Latino Hustlers Academy aren't special. They just took action while others stayed stuck. 
                  Most people hesitate over $19, the same amount they'll waste this weekend on drinks with broke friends still complaining about money.
                </p>
                
                <p>
                  There's no room here for excuses. If you want to change your life, you need to surround yourself with people who actually move.
                </p>
                
                <p>
                  Inside the Academy, you'll join a private community of Latinos who show up daily, share wins, swap leads, and push each other to grow.
                </p>
                
                <p className="text-white font-semibold">
                  You're not here to be average. You're here to earn.
                </p>
              </div>

              <div className="mt-8 flex justify-center">
          <Button
            size="lg"
            aria-label="Join the community"
            className="
              w-full max-w-[980px]
              rounded-full
              bg-[#18b169] hover:bg-[#15a05b]
              text-white uppercase font-bold tracking-wide
              text-[20px] md:text-[19px]
              h-16 md:h-24 px-10
              shadow-[0_20px_40px_rgba(24,177,105,0.35)]
              hover:shadow-[0_24px_60px_rgba(24,177,105,0.45)]
              transition-transform duration-300
              hover:-translate-y-0.5
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30
            "
          >
            <a href="/pay.html"> JOIN THE COMMUNITY </a>
          </Button>
        </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Dashboard Section */}
      <section className="relative py-20 bg-primary-dark overflow-hidden">
        {/* Blur Effects */}
        <div className="blur-object bo-bl"></div>
        
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Inside <span className="text-accent-green">The Academy</span>
              </h2>
              
              <div className="space-y-6 text-text-gray leading-relaxed">
                <p>
                  We built everything inside Skool to give you fast, focused results. No clutter. No distractions. 
                  Just the step-by-step system, support, and structure you need to start earning on Upwork.
                </p>
                
                <p>
                  You'll get access to all video modules, templates, assignments, and community in one place. 
                  Track your progress, ask questions, and stay connected 24/7.
                </p>
                
                <p>
                  Whether you're on your phone or laptop, you can learn anytime, anywhere. And more importantly, 
                  you stay accountable because you're growing alongside real hustlers.
                </p>
              </div>

              <div className="mt-8 flex justify-center">
          <Button
            size="lg"
            aria-label="BOOK NOW"
            className="
              w-full max-w-[980px]
              rounded-full
              bg-[#18b169] hover:bg-[#15a05b]
              text-white uppercase font-bold tracking-wide
              text-[20px] md:text-[19px]
              h-16 md:h-24 px-10
              shadow-[0_20px_40px_rgba(24,177,105,0.35)]
              hover:shadow-[0_24px_60px_rgba(24,177,105,0.45)]
              transition-transform duration-300
              hover:-translate-y-0.5
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30
            "
          >
            <a href="/pay.html"> BOOK NOW </a>
          </Button>
        </div>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <img 
                src={academyDashboard} 
                alt="Academy Dashboard" 
                className="w-[476px] h-[424px] rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Community;