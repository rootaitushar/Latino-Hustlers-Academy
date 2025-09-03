import { 
  UserCheck, 
  ClipboardList, 
  Search, 
  Edit, 
  MessageCircle, 
  Users, 
  Target, 
  TrendingUp 
} from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      icon: <UserCheck className="w-12 h-12 text-[#18b169]" />,
      title: "Virtual Assistance",
      description: "Master essential admin tasks"
    },
    {
      icon: <ClipboardList className="w-12 h-12 text-[#18b169]" />,
      title: "Project Management",
      description: "Lead teams and manage deadlines"
    },
    {
      icon: <Search className="w-12 h-12 text-[#18b169]" />,
      title: "Profile Optimization",
      description: "Stand out from the competition"
    },
    {
      icon: <Edit className="w-12 h-12 text-[#18b169]" />,
      title: "Proposal Writing",
      description: "Win more clients with better pitches"
    },
    {
      icon: <MessageCircle className="w-12 h-12 text-[#18b169]" />,
      title: "Client Communication",
      description: "Build lasting relationships"
    },
    {
      icon: <Users className="w-12 h-12 text-[#18b169]" />,
      title: "Recruiting Process",
      description: "Connect companies with talent"
    },
    {
      icon: <Target className="w-12 h-12 text-[#18b169]" />,
      title: "Job Search Strategy",
      description: "Find the right opportunities"
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-[#18b169]" />,
      title: "SEO & Visibility",
      description: "Get found by top clients"
    }
  ];

  return (
    <section className="relative py-20 bg-[#0c1420] overflow-hidden">
      {/* Blur Effects */}
      <div className="blur-object" style={{background: '#18b169', top: '-200px', right: '-200px', opacity: '0.3'}}></div>
      <div className="blur-object" style={{background: '#18b169', bottom: '-200px', left: '-200px', opacity: '0.3'}}></div>
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-inter">
            Learn the <span className="text-[#18b169]">Money-Making</span> Skills
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="mb-4 flex justify-center">
                {skill.icon}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#18b169] transition-colors font-inter">
                {skill.title}
              </h3>
              <p className="text-gray-400 text-sm font-inter">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;