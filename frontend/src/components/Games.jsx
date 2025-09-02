import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Gamepad2, Trophy, Clock, Users, Filter } from 'lucide-react';
import { useGames } from '../hooks/useApi';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const Games = () => {
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  
  const { data: games, loading, error } = useGames({ 
    genre: selectedGenre, 
    status: selectedStatus 
  });

  // Get unique genres and statuses from games data
  const genres = ['all', ...new Set(games?.map(game => game.genre) || [])];
  const statuses = ['all', ...new Set(games?.map(game => game.status) || [])];

  const getStatusColor = (status) => {
    switch (status) {
      case 'currently playing':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'streaming':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
      case 'competitive':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'regularly playing':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'casual':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'building':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getGenreColor = (genre) => {
    switch (genre) {
      case 'Racing':
        return 'bg-red-500/20 text-red-400';
      case 'Sandbox':
        return 'bg-green-500/20 text-green-400';
      case 'Battle Royale':
        return 'bg-purple-500/20 text-purple-400';
      case 'Platform':
        return 'bg-blue-500/20 text-blue-400';
      case 'Simulation':
        return 'bg-orange-500/20 text-orange-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  if (loading) {
    return (
      <section id="games" className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Gamepad2 className="w-8 h-8 text-purple-400 mr-3" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                My <span className="text-purple-400">Games</span>
              </h2>
            </div>
          </div>
          <LoadingSpinner size="large" text="Loading games..." />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="games" className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Gamepad2 className="w-8 h-8 text-purple-400 mr-3" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                My <span className="text-purple-400">Games</span>
              </h2>
            </div>
          </div>
          <ErrorMessage message="Failed to load games" />
        </div>
      </section>
    );
  }

  return (
    <section id="games" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Gamepad2 className="w-8 h-8 text-purple-400 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              My <span className="text-purple-400">Games</span>
            </h2>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The games I love to play, stream, and compete in
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <Filter className="w-5 h-5 text-gray-400 mr-2" />
            <span className="text-gray-400">Filter Games</span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            {/* Genre Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="text-sm text-gray-400 mr-2">Genre:</span>
              {genres.map(genre => (
                <Button
                  key={genre}
                  size="sm"
                  variant={selectedGenre === genre ? "default" : "outline"}
                  onClick={() => setSelectedGenre(genre)}
                  className={`text-xs capitalize ${
                    selectedGenre === genre 
                      ? 'bg-purple-600 hover:bg-purple-700' 
                      : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {genre}
                </Button>
              ))}
            </div>

            {/* Status Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="text-sm text-gray-400 mr-2">Status:</span>
              {statuses.map(status => (
                <Button
                  key={status}
                  size="sm"
                  variant={selectedStatus === status ? "default" : "outline"}
                  onClick={() => setSelectedStatus(status)}
                  className={`text-xs capitalize ${
                    selectedStatus === status 
                      ? 'bg-green-600 hover:bg-green-700' 
                      : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {status === 'all' ? 'all' : status.replace('_', ' ')}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games?.map((game) => (
            <Card key={game.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 group overflow-hidden">
              <CardHeader className="pb-4">
                {/* Game Image */}
                <div className="mb-4 rounded-lg overflow-hidden">
                  <img 
                    src={game.image} 
                    alt={game.name}
                    className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg text-white group-hover:text-purple-400 transition-colors">
                    {game.name}
                  </CardTitle>
                  <Badge className={`${getStatusColor(game.status)} text-xs`}>
                    {game.status}
                  </Badge>
                </div>

                <div className="flex items-center space-x-2">
                  <Badge className={`${getGenreColor(game.genre)} text-xs`}>
                    {game.genre}
                  </Badge>
                  <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                    {game.platform}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Game Stats */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">Hours Played</span>
                    </div>
                    <span className="text-sm font-medium text-white">{game.hours}h</span>
                  </div>

                  {game.rank && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Trophy className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-400">Rank</span>
                      </div>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50 text-xs">
                        {game.rank}
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">Skill Level</span>
                    <span className="text-xs text-gray-400">
                      {game.hours > 1000 ? 'Expert' : game.hours > 500 ? 'Advanced' : game.hours > 200 ? 'Intermediate' : 'Beginner'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${Math.min((game.hours / 1000) * 100, 100)}%` 
                      }}
                    ></div>
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  size="sm" 
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Join Game
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results Message */}
        {games?.length === 0 && (
          <div className="text-center py-12">
            <Gamepad2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No games found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more games</p>
          </div>
        )}

        {/* Gaming Stats */}
        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-2xl font-bold text-purple-400 mb-2">
                {games?.length || 0}
              </div>
              <div className="text-gray-400 text-sm">Games Played</div>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">
                {games?.reduce((total, game) => total + (game.hours || 0), 0) || 0}h
              </div>
              <div className="text-gray-400 text-sm">Total Hours</div>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-2xl font-bold text-green-400 mb-2">
                {games?.filter(game => game.rank)?.length || 0}
              </div>
              <div className="text-gray-400 text-sm">Ranked Games</div>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-2">
                {games?.filter(game => game.status === 'currently playing')?.length || 0}
              </div>
              <div className="text-gray-400 text-sm">Currently Playing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Games;