import React from 'react';
import { Play, Clock, TrendingUp } from 'lucide-react';
import { Track } from '../../types';
import TrackCard from '../TrackCard';

interface HomeViewProps {
  tracks: Track[];
  onPlayTrack: (track: Track) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ tracks, onPlayTrack }) => {
  const featuredTracks = tracks.slice(0, 6);
  const trendingTracks = tracks.filter(track => track.rating > 4.0).slice(0, 8);
  const recentlyPlayed = tracks.slice(2, 8);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
        <h1 className="text-4xl font-bold mb-2">Welcome to BT-fy</h1>
        <p className="text-gray-300 text-lg">Discover amazing music and connect with friends</p>
        <div className="flex items-center space-x-4 mt-6">
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-full font-medium hover:from-purple-400 hover:to-blue-400 transition-all duration-200 shadow-lg flex items-center space-x-2">
            <Play size={20} />
            <span>Start Listening</span>
          </button>
          <button className="border border-white/20 text-white px-6 py-3 rounded-full font-medium hover:bg-white/5 transition-all duration-200 flex items-center space-x-2">
            <TrendingUp size={20} />
            <span>Trending Now</span>
          </button>
        </div>
      </div>

      {/* Featured Tracks */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <TrendingUp className="text-purple-400" size={24} />
          <span>Featured Tracks</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredTracks.map((track) => (
            <TrackCard key={track.id} track={track} onPlay={onPlayTrack} />
          ))}
        </div>
      </section>

      {/* Trending This Week */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <TrendingUp className="text-blue-400" size={24} />
          <span>Trending This Week</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingTracks.map((track) => (
            <TrackCard key={track.id} track={track} onPlay={onPlayTrack} variant="large" />
          ))}
        </div>
      </section>

      {/* Recently Played */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <Clock className="text-green-400" size={24} />
          <span>Recently Played</span>
        </h2>
        <div className="space-y-2">
          {recentlyPlayed.map((track, index) => (
            <div
              key={track.id}
              className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-all duration-200 group cursor-pointer"
              onClick={() => onPlayTrack(track)}
            >
              <span className="w-6 text-center text-gray-400 group-hover:text-white">
                {index + 1}
              </span>
              <img
                src={track.coverUrl}
                alt={track.title}
                className="w-12 h-12 rounded"
              />
              <div className="flex-1">
                <h4 className="font-medium text-white group-hover:text-purple-400 transition-colors">
                  {track.title}
                </h4>
                <p className="text-gray-400">{track.artist}</p>
              </div>
              <span className="text-gray-400">{Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}</span>
              <button className="opacity-0 group-hover:opacity-100 p-2 text-white hover:text-purple-400 transition-all duration-200">
                <Play size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;