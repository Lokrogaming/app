import React from 'react';
import { Button } from './ui/button';
import { 
  Github, 
  MessageCircle, 
  Video, 
  Heart,
  ArrowUp,
  Code,
  Gamepad2
} from 'lucide-react';
import { mockData } from '../data/mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={mockData.profile.logo} 
                  alt="Lokrogamer Logo"
                  className="w-10 h-10 rounded-full"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%2300ff88' rx='20'/%3E%3Ctext x='50%25' y='50%25' font-family='monospace' font-size='16' fill='black' text-anchor='middle' dy='0.35em'%3EL%3C/text%3E%3C/svg%3E";
                  }}
                />
                <h3 className="text-2xl font-bold text-white">Lokrogamer</h3>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                {mockData.profile.bio}
              </p>
              <div className="flex space-x-4">
                <a 
                  href={mockData.profile.social.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors group"
                >
                  <Video className="w-5 h-5 text-gray-400 group-hover:text-pink-400 transition-colors" />
                </a>
                <a 
                  href={mockData.profile.social.discord.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors group"
                >
                  <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                </a>
                <a 
                  href={mockData.profile.social.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors group"
                >
                  <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-green-400 transition-colors" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Code className="w-5 h-5 mr-2 text-green-400" />
                Projects
              </h3>
              <ul className="space-y-3">
                {mockData.projects.map((project) => (
                  <li key={project.id}>
                    <a 
                      href={project.url}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {project.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Games */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Gamepad2 className="w-5 h-5 mr-2 text-purple-400" />
                Top Games
              </h3>
              <ul className="space-y-3">
                {mockData.games.slice(0, 4).map((game) => (
                  <li key={game.id}>
                    <span className="text-gray-400 text-sm">
                      {game.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>© {currentYear} Lokrogamer. Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for the gaming community</span>
            </div>

            {/* Back to Top */}
            <Button
              onClick={scrollToTop}
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-400 hover:bg-gray-800 hover:text-white transition-all group"
            >
              <ArrowUp className="w-4 h-4 mr-2 group-hover:animate-bounce" />
              Back to Top
            </Button>
          </div>
        </div>

        {/* Fun Stats Bar */}
        <div className="py-4 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Status: Available for collaboration</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span>Currently streaming: {mockData.games.find(g => g.status === 'streaming')?.name || 'None'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span>Latest project: {mockData.projects[0]?.name}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;