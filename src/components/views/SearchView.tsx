import React, { useState } from 'react';
import { Search, Filter, Star } from 'lucide-react';
import { Track } from '../../types';
import TrackCard from '../TrackCard';

interface SearchViewProps {
  tracks: Track[];
  onPlayTrack: (track: Track) => void;
  onRateTrack: (trackId: string, rating: number, review?: string) => void;
}

const SearchView: React.FC<SearchViewProps> = ({ tracks, onPlayTrack, onRateTrack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [minRating, setMinRating] = useState(0);

  const genres = ['all', 'pop', 'rock', 'hip-hop', 'electronic', 'jazz', 'classical'];

  const filteredTracks = tracks.filter(track => {
    const matchesSearch = track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         track.album.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesGenre = selectedGenre === 'all' || track.genres.some(genre => 
      genre.toLowerCase() === selectedGenre.toLowerCase()
    );
    
    const matchesRating = track.rating >= minRating;

    return matchesSearch && matchesGenre && matchesRating;
  });

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
        <h1 className="text-3xl font-bold mb-4">Search Music</h1>
        
        {/* Search Input */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for songs, artists, or albums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 focus:bg-white/15 transition-all duration-200"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-gray-400" />
            <span className="text-gray-300">Filters:</span>
          </div>
          
          {/* Genre Filter */}
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-white focus:outline-none focus:border-purple-400/50"
          >
            {genres.map(genre => (
              <option key={genre} value={genre} className="bg-gray-800">
                {genre.charAt(0).toUpperCase() + genre.slice(1)}
              </option>
            ))}
          </select>

          {/* Rating Filter */}
          <div className="flex items-center space-x-2">
            <Star size={16} className="text-yellow-400" />
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={minRating}
              onChange={(e) => setMinRating(parseFloat(e.target.value))}
              className="accent-purple-500"
            />
            <span className="text-gray-300 min-w-[3rem]">{minRating}+ stars</span>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">
            {searchQuery ? `Results for "${searchQuery}"` : 'All Tracks'}
          </h2>
          <span className="text-gray-400">{filteredTracks.length} tracks found</span>
        </div>

        {filteredTracks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTracks.map((track) => (
              <TrackCard 
                key={track.id} 
                track={track} 
                onPlay={onPlayTrack}
                variant="large"
                showRating={true}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search size={64} className="mx-auto text-gray-600 mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No tracks found</h3>
            <p className="text-gray-500">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchView;