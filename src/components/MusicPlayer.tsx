import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Star, MessageCircle } from 'lucide-react';
import { Track } from '../types';
import RatingModal from './RatingModal';

interface MusicPlayerProps {
  track: Track;
  isPlaying: boolean;
  onPlayPause: () => void;
  onRateTrack: (trackId: string, rating: number, review?: string) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ track, isPlaying, onPlayPause, onRateTrack }) => {
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [progress, setProgress] = useState(45);
  const [volume, setVolume] = useState(70);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-900/90 to-blue-900/90 backdrop-blur-lg border-t border-white/10 p-4">
        <div className="flex items-center justify-between max-w-screen-xl mx-auto">
          {/* Track Info */}
          <div className="flex items-center space-x-4 flex-1">
            <img
              src={track.coverUrl}
              alt={track.title}
              className="w-14 h-14 rounded-lg shadow-lg"
            />
            <div className="min-w-0">
              <h4 className="font-medium text-white truncate">{track.title}</h4>
              <p className="text-sm text-gray-300 truncate">{track.artist}</p>
              <div className="flex items-center space-x-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < Math.floor(track.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}
                  />
                ))}
                <span className="text-xs text-gray-400 ml-1">({track.reviewCount})</span>
              </div>
            </div>
            <button 
              onClick={() => setShowRatingModal(true)}
              className="p-2 text-gray-400 hover:text-purple-400 transition-colors"
              title="Rate this song"
            >
              <MessageCircle size={20} />
            </button>
            <button className="p-2 text-gray-400 hover:text-red-400 transition-colors">
              <Heart size={20} />
            </button>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center space-y-2 flex-1">
            <div className="flex items-center space-x-4">
              <button className="text-gray-400 hover:text-white transition-colors">
                <SkipBack size={20} />
              </button>
              <button
                onClick={onPlayPause}
                className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white hover:from-purple-400 hover:to-blue-400 transition-all duration-200 shadow-lg"
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <SkipForward size={20} />
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className="flex items-center space-x-2 w-full max-w-md">
              <span className="text-xs text-gray-400">{formatTime(Math.floor(track.duration * progress / 100))}</span>
              <div className="flex-1 h-1 bg-gray-600 rounded-full relative">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                  style={{ width: `${progress}%` }}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={(e) => setProgress(parseInt(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <span className="text-xs text-gray-400">{formatTime(track.duration)}</span>
            </div>
          </div>

          {/* Volume */}
          <div className="flex items-center space-x-3 flex-1 justify-end">
            <Volume2 size={20} className="text-gray-400" />
            <div className="w-24 h-1 bg-gray-600 rounded-full relative">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                style={{ width: `${volume}%` }}
              />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {showRatingModal && (
        <RatingModal
          track={track}
          onClose={() => setShowRatingModal(false)}
          onSubmit={(rating, review) => {
            onRateTrack(track.id, rating, review);
            setShowRatingModal(false);
          }}
        />
      )}
    </>
  );
};

export default MusicPlayer;