import React, { useState } from 'react';
import { Music, Heart, Clock, Plus, Grid3X3, List } from 'lucide-react';
import { User } from '../../types';
import TrackCard from '../TrackCard';

interface LibraryViewProps {
  user: User;
  onPlayTrack: (track: any) => void;
}

const LibraryView: React.FC<LibraryViewProps> = ({ user, onPlayTrack }) => {
  const [currentTab, setCurrentTab] = useState<'playlists' | 'liked' | 'recent'>('playlists');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const tabs = [
    { id: 'playlists', label: 'Playlists', icon: Music },
    { id: 'liked', label: 'Liked Songs', icon: Heart },
    { id: 'recent', label: 'Recently Played', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Your Library</h1>
          <p className="text-gray-400">Your music collection</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-purple-400 hover:to-blue-400 transition-all duration-200">
            <Plus size={18} />
            <span>Create Playlist</span>
          </button>
          
          <div className="flex bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white/20 text-white' : 'text-gray-400'}`}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white/20 text-white' : 'text-gray-400'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-6 border-b border-white/10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex items-center space-x-2 pb-4 px-2 border-b-2 transition-all duration-200 ${
                currentTab === tab.id
                  ? 'border-purple-400 text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="space-y-6">
        {currentTab === 'playlists' && (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-3'}>
            {user.playlists.map((playlist) => (
              <div
                key={playlist.id}
                className={`bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200 cursor-pointer ${
                  viewMode === 'list' ? 'flex items-center space-x-4' : ''
                }`}
              >
                <img
                  src={playlist.coverUrl}
                  alt={playlist.name}
                  className={`rounded-lg ${viewMode === 'grid' ? 'w-full aspect-square mb-4' : 'w-16 h-16'}`}
                />
                <div className={viewMode === 'list' ? 'flex-1' : ''}>
                  <h3 className="font-medium text-white mb-1">{playlist.name}</h3>
                  <p className="text-gray-400 text-sm">{playlist.tracks.length} songs</p>
                  <p className="text-gray-500 text-xs mt-1">
                    {playlist.isPublic ? 'Public' : 'Private'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {currentTab === 'liked' && (
          <div className="text-center py-12">
            <Heart size={64} className="mx-auto text-gray-600 mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No liked songs yet</h3>
            <p className="text-gray-500">Songs you like will appear here</p>
          </div>
        )}

        {currentTab === 'recent' && (
          <div className="text-center py-12">
            <Clock size={64} className="mx-auto text-gray-600 mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No recent plays</h3>
            <p className="text-gray-500">Your recently played tracks will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LibraryView;