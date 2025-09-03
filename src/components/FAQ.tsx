import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const FAQ = () => {
  const [timeLeft, setTimeLeft] = useState("00:00:00");

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);

      const diff = midnight.getTime() - now.getTime();
      const hours = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
      const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(
        2,
        "0"
      );
      const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

      setTimeLeft(`${hours}:${minutes}:${seconds}`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const faqs = [
    {
      question: "Am I too young to join?",
      answer:
        "No. If you have internet and you're ready to learn, you can start. We’ve had students as young as 16 take action and land jobs.",
    },
    {
      question: "I have no money to invest. Can I still make money?",
      answer:
        "Yes. The only thing you need is your $19 access. The roles we teach, like Virtual Assistant, Project Manager, and Recruiter, require no upfront investment.",
    },
    {
      question: "Can I cancel my subscription?",
      answer:
        "You can cancel your subscription anytime if you found the platform isn’t suitable for you.",
    },
    {
      question: "How fast can I start making money?",
      answer:
        "Some students land their first job in the first 2 to 3 weeks. It depends on how fast you apply what you learn and how consistent you are.",
    },
    {
      question: "I don’t live in the U.S. Is that a problem?",
      answer:
        "Not at all. Our students come from Mexico, Colombia, the Philippines, the U.S., Spain, Argentina, and more. If you have internet, you're good.",
    },
    {
      question: "I only have 1 hour a day. Is that enough?",
      answer:
        "Absolutely. If you stay focused, even 1 hour a day can get you real results. We’ll show you how to spend that hour on what matters most.",
    },
  ];

  return (
    <section className="relative py-20 bg-primary-dark overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-snug">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-8 mb-20">
          {faqs.map((faq, i) => (
            <div key={i}>
              <h1 className="text-[25px] font-normal text-[#b6b6b6] mb-2">
                {faq.question}
              </h1>
              <p className="text-[15px] text-[#727272e6] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Final CTA Section */}
        <br />
        <br />
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join The Latino Hustlers Academy
          </h3>
          <p className="text-[#b6b6b6] text-lg mb-8">
            You’ve waited long enough. Stop hesitating and start earning on
            Upwork. Action gets results. Waiting gets you nowhere.
          </p>
          <a
            href="/pay.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-accent-green hover:bg-accent-green-hover text-white font-bold text-xl rounded-full shadow-lg mb-6 w-[528px] h-[78px]">
              JOIN THE COMMUNITY
            </Button>
          </a>
          {/* Countdown */}
          <div className="flex items-center justify-center gap-2 text-sm font-normal text-gray-300 opacity-90">
            <span className="text-base">⏳</span>
            <span>Offer ends in:</span>
            <strong className="text-white font-medium">{timeLeft}</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
