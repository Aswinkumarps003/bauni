import React from 'react';
import { Cat } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 text-center text-gray-500 relative z-10 bg-white/30 backdrop-blur-sm">
      <div className="flex items-center justify-center gap-2 mb-4 animate-bounce">
        <Cat size={24} className="text-rose-400" />
        <Cat size={24} className="text-blue-400 delay-100" />
        <Cat size={24} className="text-yellow-400 delay-200" />
      </div>
      <p className="font-hand text-xl text-gray-700">Never stop being you, Baunii 💖</p>
      <p className="text-xs mt-4 opacity-50">Made with 🧠 brain rot and 💻 code</p>
    </footer>
  );
};

export default Footer;