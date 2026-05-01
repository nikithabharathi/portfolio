import { Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "AI Workforce Intelligence & Risk Optimization Platform",
      description: "An advanced AI system designed to predict project risks and delays, analyze workforce performance, and optimize tasks. Features include workload balancing, NLP-based feedback analysis, and simulation models for effective planning.",
      tags: ["AI", "NLP", "Optimization", "Predictive Modeling"],
      featured: true,
      github: "#",
      demo: "#"
    },
    {
      title: "Student Buddy – AI Assistant",
      description: "A Chrome extension providing real-time academic assistance, utilizing intelligent search and contextual understanding to aid students in their daily workflows.",
      tags: ["Chrome Extension", "AI Assistant", "Javascript"],
      featured: false,
      github: "#",
      demo: "#"
    },
    {
      title: "Car Speed Detection System",
      description: "A robust computer vision system engineered for accurate vehicle speed estimation in real-time video feeds, designed for traffic monitoring applications.",
      tags: ["Computer Vision", "Python", "OpenCV"],
      featured: false,
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px bg-white/10 flex-grow hidden md:block"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-white whitespace-nowrap">Featured Work</h2>
          <div className="h-px bg-white/10 flex-grow"></div>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`glass-card p-6 md:p-10 flex flex-col gap-6 w-full ${project.featured ? 'border-blue-500/30' : 'opacity-90'}`}
            >
              <div className="w-full flex flex-col justify-center">
                {project.featured && (
                  <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold mb-3 tracking-wider uppercase">
                    <Star size={16} className="fill-current" /> Featured Project
                  </div>
                )}
                
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {project.title}
                </h3>
                
                <div className="bg-white/5 p-5 rounded-xl border border-white/5 mb-6 text-gray-300 leading-relaxed">
                  {project.description}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium px-4 py-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
