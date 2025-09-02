import React from 'react';
import { Button } from './ui/button';
import { ChevronDown, Video, MessageCircle } from 'lucide-react';
import { useProfile } from '../hooks/useApi';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const Hero = () => {
  const { data: profile, loading, error } = useProfile();

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
        <LoadingSpinner size="large" text="Loading profile..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
        <ErrorMessage message="Failed to load profile information" />
      </section>
    );
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl animate-bounce"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src={profile?.logo} 
            alt={`${profile?.name} Logo`}
            className="w-24 h-24 mx-auto rounded-full border-4 border-green-500/50 shadow-lg"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' fill='%2300ff88' rx='48'/%3E%3Ctext x='50%25' y='50%25' font-family='monospace' font-size='32' fill='black' text-anchor='middle' dy='0.35em'%3EL%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          <span className="block">Hey, I'm</span>
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            {profile?.name || 'Lokrogamer'}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
          {profile?.title || 'Streamer & Developer'}
        </p>

        {/* Bio */}
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          {profile?.bio || 'Building the future of gaming and development.'}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            onClick={scrollToProjects}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-green-500/25"
          >
            View My Work
          </Button>
          <Button 
            variant="outline"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white px-8 py-3 text-lg rounded-full transition-all transform hover:scale-105"
          >
            Get In Touch
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-16">
          <a 
            href={profile?.social?.tiktok?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <Video className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>TikTok</span>
          </a>
          <a 
            href={profile?.social?.discord?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Discord</span>
          </a>
          <a 
            href={profile?.social?.whatsapp?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <ChevronDown 
            className="w-8 h-8 text-gray-400 mx-auto cursor-pointer hover:text-white transition-colors" 
            onClick={scrollToProjects}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;