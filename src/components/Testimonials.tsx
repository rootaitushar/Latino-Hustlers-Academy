import { ChevronLeft, ChevronRight } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Fernando",
      location: "La Paz, Bolivia",
      content:
        "Latino Hustlers Academy changed everything for me. The support was clear, the steps worked, and I landed five clients fast.",
      avatar: "/src/assets/26.png",
    },
    {
      name: "Bianca",
      location: "Asunción, Paraguay",
      content:
        "I wasn't sure if it would work for me, but the step-by-step support made all the difference. This program is the real deal, for real.",
      avatar: "/src/assets/27.png",
    },
    {
      name: "Javier R.",
      location: "Córdoba, Argentina",
      content:
        "I've tried other courses, but this one stands out. It's focused, practical, and most importantly, results driven and recommended!",
      avatar: "/src/assets/28.jpg",
    },
  ];

  return (
    <>
      {/* Testimonials Section */}
      <section className="relative py-20 bg-primary-darker overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[3.5rem] md:leading-[3.5rem]">
              What Others Who Trusted <br />
              Our Academy are Saying
            </h2>
          </div>

          <div className="relative flex items-center">
            {/* Left Arrow */}
            <button className="absolute -left-6 md:-left-12 z-10 w-12 h-12 rounded-full border border-white flex items-center justify-center hover:bg-white/10 transition">
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-6 w-full">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="testimonial bg-gradient-to-b from-white/5 to-white/0 rounded-2xl shadow-lg p-8 relative flex flex-col justify-between text-center"
                  style={{ width: "386px", height: "373px" }} // fixed size
                >
                  {/* Stars + Quotes */}
                  <div className="flex justify-between items-start mb-6">
                    <img src="/src/assets/24.png" alt="Stars" className="h-5" />
                    <img src="/src/assets/25.png" alt="Quote" className="h-8" />
                  </div>

                  {/* Content */}
                  <p className="text-white italic flex-1 leading-relaxed mb-6 text-[20px] font-inter">
                    {t.content}
                  </p>

                  {/* Author */}
                  <div className="pt-4 border-t border-white/10 flex items-center space-x-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="text-left">
                      <h4 className="text-white font-semibold">{t.name}</h4>
                      <p className="text-white/60 text-sm">{t.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button className="absolute -right-6 md:-right-12 z-10 w-12 h-12 rounded-full border border-white flex items-center justify-center hover:bg-white/10 transition">
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </section>

      {/* 👇 Your New Section Placed Below Testimonials 👇 */}
      <section className="section hero-section py-20 bg-primary-dark relative">
  <div className="container mx-auto px-4 lg:px-8">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      {/* Left: Image */}
      <div className="flex justify-center">
        <img
          src="/src/assets/28.png"
          alt="Alberto Piñeres"
          className="rounded-lg shadow-lg max-w-full h-auto"
        />
      </div>

      {/* Right: Text */}
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-snug mb-6">
          Meet The Guy Behind <br />
          <span className="text-accent-green">The Real Upwork Wins</span>
        </h2>
        <p className="text-lg text-[#fffff] leading-relaxed mb-8">
          Hey my name is Alberto Piñeres. I spent 3 years stuck in a $750/month
          customer service job at Amazon until a friend told me he made $1,000
          in a week on Upwork. That changed everything.
          <br />
          <br />
          My first months were rough. I blamed the platform, the competition,
          everything but myself. I wasted hours on useless YouTube videos. Then,
          after months of trial and error, it finally clicked.
          <br />
          <br />
          I learned how to optimize my profile, apply strategically, and stand
          out. I went from $4/hour to $60/hour, earning over $150K on Upwork,
          living life on my terms.
          <br />
          <br />
          Now, I’ve put everything I learned into{" "}
          <strong>The Upwork Playbook</strong>, a step-by-step guide to landing
          clients, setting rates, and earning what you deserve. You’ll also
          learn how to become a Virtual Assistant, Project Manager, or Recruiter
          and start making money fast, no experience needed.
        </p>

        <a
  href="/pay.html"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block bg-accent-green hover:bg-accent-green-hover text-white font-semibold text-xl rounded-full shadow-lg transition flex items-center justify-center"
  style={{ width: "561px", height: "78px" }}
>
  BOOK YOUR SPOT NOW
</a>

      </div>
    </div>
  </div>
  <div className="blur-object bo-bl bo-bl-new"></div>
</section>
    </>
  );
};

export default Testimonials;
