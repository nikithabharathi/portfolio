import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative bg-white/[0.02]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        
        <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-blue-400 mb-6">
          What's Next?
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
        
        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
          I'm currently looking for new opportunities in AI, Machine Learning, and Software Development. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a 
            href="https://github.com/nikithabharathi"
            target="_blank" rel="noreferrer" 
            className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
          >
            <FaGithub size={20} />
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/nikithabharathigk"
            target="_blank" rel="noreferrer"
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
          >
            <FaLinkedin size={20} />
            LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;
