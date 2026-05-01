

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
          <div className="h-px bg-white/10 flex-grow"></div>
        </div>

        <div className="max-w-4xl space-y-6">
          <p className="text-lg text-gray-400 leading-relaxed">
            I am an aspiring AI and machine learning developer with a passion for building intelligent, real-world applications. My focus is on leveraging data to create automated systems and optimize processes.
          </p>
          <p className="text-lg text-gray-400 leading-relaxed">
            With a strong foundation in Artificial Intelligence and Data Science, I thrive on solving complex problems and turning conceptual ideas into impactful, functional software.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
