import { Button } from '@/components/ui/button';
import {
  UserCheck,
  ClipboardList,
  Users,
  Search,
  Edit,
  MessageCircle,
  Target,
  TrendingUp,
} from 'lucide-react';

const Curriculum = () => {
  const leftSkills = [
    {
      icon: <UserCheck className="w-12 h-12 text-accent-green" />,
      title: 'Virtual Assistance',
      description:
        'Learn the core skills clients need most, managing email, calendars, and admin tasks so you can start earning steady income from home without technical experience.',
    },
    {
      icon: <ClipboardList className="w-12 h-12 text-accent-green" />,
      title: 'Project Management',
      description:
        "Train to become the organized remote pro companies rely on. Manage deadlines, delegate tasks, and lead teams even if you've never managed a project before.",
    },
    {
      icon: <Users className="w-12 h-12 text-accent-green" />,
      title: 'Recruiting',
      description:
        'Break into the booming world of remote hiring. Learn how to find, screen, and recommend top talent for companies across the globe and get paid well for it.',
    },
    {
      icon: <Search className="w-12 h-12 text-accent-green" />,
      title: 'Upwork Profile Optimization',
      description:
        'Stand out in a crowded marketplace by building a profile that instantly builds trust, showcases your strengths, and positions you as the obvious choice.',
    },
  ];

  const rightSkills = [
    {
      icon: <Edit className="w-12 h-12 text-accent-green" />,
      title: 'Proposal Writing',
      description:
        'No more guessing. Learn how to write job proposals that hook clients in the first line, highlight your value, and dramatically boost your chances of landing work.',
    },
    {
      icon: <MessageCircle className="w-12 h-12 text-accent-green" />,
      title: 'Client Communication',
      description:
        'Understand how to speak with clients professionally, set expectations, manage feedback, and build long-term relationships that keep paying you month after month.',
    },
    {
      icon: <Target className="w-12 h-12 text-accent-green" />,
      title: 'Job Search Strategy',
      description:
        'Stop wasting time on dead-end listings. Learn how to search smarter using filters, keywords, and timing to find the best jobs and win them consistently.',
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-accent-green" />,
      title: 'Freelance SEO and Visibility',
      description:
        "Discover how Upwork's algorithm works so you can boost your visibility, use the right skills and categories, and show up where the top clients are looking.",
    },
  ];

  return (
    <section className="relative py-20 bg-primary-dark overflow-hidden">
      {/* Blur Effects */}
      <div className="blur-object bo-bl"></div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="
              text-4xl md:text-5xl font-bold text-white
              mb-8
              leading-[1] md:leading-[1]
              tracking-wide md:tracking-wider
            "
          >
            What Will You Learn In The
            <br />
            <span className="block mt-2 md:mt-3 text-accent-green">
              Latino Hustlers Academy?
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column */}
          <div className="space-y-8">
            {leftSkills.map((skill, index) => (
              <div
                key={index}
                className="glass-card p-6 group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">{skill.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-green transition-colors">
                      {skill.title}
                    </h3>
                    <p className="text-text-gray leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        {/* Right Column */}
          <div className="space-y-8">
            {rightSkills.map((skill, index) => (
              <div
                key={index}
                className="glass-card p-6 group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">{skill.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-green transition-colors">
                      {skill.title}
                    </h3>
                    <p className="text-text-gray leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Big pill CTA like your screenshot */}
        <div className="mt-8 flex justify-center">
          <Button
            size="lg"
            aria-label="Join now"
            className="
              w-full max-w-[980px]
              rounded-full
              bg-[#18b169] hover:bg-[#15a05b]
              text-white uppercase font-extrabold tracking-wide
              text-xl md:text-2xl
              h-16 md:h-24 px-10
              shadow-[0_20px_40px_rgba(24,177,105,0.35)]
              hover:shadow-[0_24px_60px_rgba(24,177,105,0.45)]
              transition-transform duration-300
              hover:-translate-y-0.5
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30
            "
          >
            <a href="/pay.html "> JOIN NOW </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
