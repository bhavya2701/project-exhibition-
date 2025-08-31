import React from 'react';
import { Play, Star, MoreHorizontal } from 'lucide-react';
import { Track } from '../types';

interface TrackCardProps {
  track: Track;
  onPlay: (track: Track) => void;
  variant?: 'small' | 'large';
  showRating?: boolean;
}

const TrackCard: React.FC<TrackCardProps> = ({ 
  track, 
  onPlay, 
  variant = 'small',
  showRating = false 
}) => {
  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlay(track);
  };

  if (variant === 'large') {
    return (
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200 group cursor-pointer">
        <div className="relative mb-4">
          <img
            src={track.coverUrl}
            alt={track.title}
            className="w-full aspect-square rounded-lg object-cover"
          />
          <button
            onClick={handlePlay}
            className="absolute bottom-2 right-2 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-200"
          >
            <Play size={20} fill="currentColor" />
          </button>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-white truncate group-hover:text-purple-400 transition-colors">
            {track.title}
          </h3>
          <p className="text-gray-400 text-sm truncate">{track.artist}</p>
          <p className="text-gray-500 text-xs truncate">{track.album}</p>
          
          {showRating && (
            <div className="flex items-center space-x-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={i < Math.floor(track.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                />
              ))}
              <span className="text-xs text-gray-400 ml-1">
                {track.rating.toFixed(1)} ({track.reviewCount})
              </span>
            </div>
          )}
          
          <div className="flex flex-wrap gap-1 mt-2">
            {track.genres.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="px-2 py-1 bg-white/10 rounded-full text-xs text-gray-400"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-all duration-200 group cursor-pointer"
      onClick={() => onPlay(track)}
    >
      <div className="relative mb-3">
        <img
          src={track.coverUrl}
          alt={track.title}
          className="w-full aspect-square rounded-lg object-cover"
        />
        <button
          onClick={handlePlay}
          className="absolute inset-0 w-full h-full bg-black/60 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white shadow-lg">
            <Play size={20} fill="currentColor" />
          </div>
        </button>
      </div>
      
      <div>
        <h3 className="font-medium text-white text-sm truncate mb-1 group-hover:text-purple-400 transition-colors">
          {track.title}
        </h3>
        <p className="text-gray-400 text-xs truncate">{track.artist}</p>
      </div>
    </div>
  );
};

export default TrackCard;