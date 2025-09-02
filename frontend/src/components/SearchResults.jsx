import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Gamepad2, Rocket, Search } from 'lucide-react';

const SearchResults = ({ results, query, onClose, loading = false }) => {
  if (!query.trim() && !loading) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20">
      <div className="bg-gray-900 border border-gray-700 rounded-lg w-full max-w-2xl mx-4 max-h-96 overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Search className="w-5 h-5 text-green-500" />
            {loading ? (
              <span className="text-white font-medium">Searching...</span>
            ) : (
              <>
                <span className="text-white font-medium">
                  Search Results for "{query}"
                </span>
                <Badge variant="secondary" className="bg-green-500/20 text-green-300">
                  {results?.length || 0} found
                </Badge>
              </>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>
        
        <div className="p-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 border-t-green-500"></div>
            </div>
          ) : results?.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-2">No results found</div>
              <div className="text-sm text-gray-500">
                Try searching for games like "Forza" or startups like "Portfoleez"
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {results?.map((item) => (
                <Card key={item.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800 transition-colors cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        {item.type === 'game' ? (
                          <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                            <Gamepad2 className="w-5 h-5 text-blue-400" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                            <Rocket className="w-5 h-5 text-green-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-white font-medium truncate">
                            {item.name}
                          </h3>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              item.type === 'game' 
                                ? 'border-blue-500/50 text-blue-400' 
                                : 'border-green-500/50 text-green-400'
                            }`}
                          >
                            {item.category}
                          </Badge>
                        </div>
                        {item.description && (
                          <p className="text-sm text-gray-400 mt-1 truncate">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;