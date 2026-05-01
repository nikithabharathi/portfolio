import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#020202] py-8 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Nikitha Bharathi G K. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a href="https://github.com/nikithabharathi" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <FaGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/nikithabharathigk" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <FaLinkedin size={18} />
          </a>
          <a href="mailto:hello@example.com" className="text-gray-500 hover:text-white transition-colors">
            <Mail size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
