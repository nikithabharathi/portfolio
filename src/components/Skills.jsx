
const Skills = () => {
  const skills = [
    "Python", "Java", "Artificial Intelligence", 
    "Machine Learning", "Computer Vision", "Natural Language Processing"
  ];

  return (
    <section id="skills" className="py-20 relative bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Expertise</h2>
          <p className="text-gray-400 max-w-2xl">Technologies and domains I specialize in to build intelligent solutions.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="px-6 py-3 md:px-8 md:py-4 glass-card text-gray-300 font-medium hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
