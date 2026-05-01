import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-24 relative bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px bg-white/10 flex-grow hidden md:block"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-white whitespace-nowrap">Education</h2>
          <div className="h-px bg-white/10 flex-grow"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center md:items-start border border-blue-500/20 group">
            <div className="p-5 bg-blue-500/10 rounded-2xl text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300">
              <GraduationCap size={40} />
            </div>
            
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                B.Tech – Artificial Intelligence & Data Science
              </h3>
              <p className="text-xl text-gray-300 mb-4 font-medium">
                National Engineering College, Kovilpatti
              </p>
              
              <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <p className="text-blue-300 font-semibold tracking-wide">
                  CGPA: <span className="text-white">7.9 / 10</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
