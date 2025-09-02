import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Users, Gamepad2 } from 'lucide-react';
import { usePartners } from '../hooks/useApi';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const Partners = () => {
  const { data: partners, loading, error } = usePartners();

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'away':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'online':
        return 'Online';
      case 'away':
        return 'Away';
      case 'offline':
        return 'Offline';
      default:
        return 'Unknown';
    }
  };

  if (loading) {
    return (
      <section id="partners" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-blue-400 mr-3" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                My <span className="text-blue-400">Partners</span>
              </h2>
            </div>
          </div>
          <LoadingSpinner size="large" text="Loading partners..." />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="partners" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-blue-400 mr-3" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                My <span className="text-blue-400">Partners</span>
              </h2>
            </div>
          </div>
          <ErrorMessage message="Failed to load partners" />
        </div>
      </section>
    );
  }

  return (
    <section id="partners" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-blue-400 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              My <span className="text-blue-400">Partners</span>
            </h2>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            My closest friends and gaming companions who make every stream and project better
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {partners?.map((partner) => (
            <Card key={partner.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 group relative overflow-hidden">
              {/* Status Indicator */}
              <div className="absolute top-4 right-4 z-10">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(partner.status)} animate-pulse`}></div>
                  <span className="text-xs text-gray-400">{getStatusText(partner.status)}</span>
                </div>
              </div>

              <CardContent className="p-6 text-center">
                {/* Avatar */}
                <div className="relative mb-4">
                  <img 
                    src={partner.avatar} 
                    alt={partner.name}
                    className="w-20 h-20 rounded-full mx-auto border-4 border-gray-600 group-hover:border-blue-500 transition-colors shadow-lg"
                  />
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full ${getStatusColor(partner.status)} border-2 border-gray-800`}></div>
                </div>

                {/* Name and Role */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {partner.name}
                </h3>
                <p className="text-gray-400 mb-4">
                  {partner.role}
                </p>

                {/* Favorite Games */}
                <div className="mb-4">
                  <div className="flex items-center justify-center mb-2">
                    <Gamepad2 className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-400">Favorite Games</span>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {partner.games?.slice(0, 3).map((game, index) => (
                      <Badge 
                        key={index}
                        variant="secondary" 
                        className="text-xs bg-blue-500/20 text-blue-400 border-blue-500/50"
                      >
                        {game}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Connection Quality */}
                <div className="flex items-center justify-center space-x-2">
                  <div className="flex space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <div 
                        key={i}
                        className={`w-1 h-4 rounded-full ${
                          partner.status === 'online' 
                            ? 'bg-green-500' 
                            : partner.status === 'away' 
                            ? 'bg-yellow-500' 
                            : 'bg-gray-500'
                        }`}
                        style={{ 
                          animationDelay: `${i * 0.1}s`,
                          animation: partner.status === 'online' ? 'pulse 1s infinite' : 'none'
                        }}
                      ></div>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">Connection</span>
                </div>
              </CardContent>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </Card>
          ))}
        </div>

        {/* Fun Stats */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <div className="text-3xl font-bold text-blue-400 mb-2">{partners?.length || 0}</div>
              <div className="text-gray-400">Core Partners</div>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <div className="text-3xl font-bold text-green-400 mb-2">12+</div>
              <div className="text-gray-400">Games Played Together</div>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <div className="text-3xl font-bold text-purple-400 mb-2">∞</div>
              <div className="text-gray-400">Epic Moments</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;