import { ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full text-center md:text-left flex flex-col md:flex-row items-center justify-between">
        
        <div className="md:w-3/5 space-y-6 z-10">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-blue-400 mb-4 backdrop-blur-sm">
            AI & Machine Learning Developer
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-tight">
            Nikitha <br/> Bharathi <span className="text-gradient">G K</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mt-6 mb-8 mx-auto md:mx-0">
            Building intelligent systems and automating the future. 
            Transforming complex data into real-world applications.
          </p>

          <div className="flex flex-col sm:flex-row items-center md:justify-start justify-center gap-4 pt-4">
            <a 
              href="#projects" 
              className="group flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3.5 rounded-full font-semibold border border-white/20 text-white hover:bg-white/5 transition-all duration-300"
            >
              Contact Me
            </a>
            <a 
              href="https://github.com/nikithabharathi" 
              target="_blank" rel="noreferrer"
              className="p-3.5 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all duration-300 flex items-center justify-center"
              title="GitHub Profile"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
