import React, { useState } from 'react';
import { User as UserIcon, Edit3, Music, Users, Star, Trophy, Settings } from 'lucide-react';
import { User } from '../../types';

interface ProfileViewProps {
  user: User;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user.username);

  const stats = [
    { label: 'Playlists', value: user.playlists.length, icon: Music, color: 'text-purple-400' },
    { label: 'Friends', value: user.friends.length, icon: Users, color: 'text-blue-400' },
    { label: 'Reviews', value: 127, icon: Star, color: 'text-yellow-400' },
    { label: 'Hours Listened', value: 1432, icon: Trophy, color: 'text-green-400' },
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
        <div className="flex items-start space-x-6">
          <div className="relative">
            <img
              src={user.avatarUrl}
              alt={user.username}
              className="w-32 h-32 rounded-full border-4 border-purple-400/30"
            />
            <button className="absolute bottom-0 right-0 bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-full text-white hover:from-purple-400 hover:to-blue-400 transition-all duration-200">
              <Edit3 size={16} />
            </button>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-2">
              {isEditing ? (
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-3xl font-bold bg-transparent border-b border-purple-400 focus:outline-none text-white"
                  onBlur={() => setIsEditing(false)}
                  onKeyDown={(e) => e.key === 'Enter' && setIsEditing(false)}
                  autoFocus
                />
              ) : (
                <h1 
                  className="text-3xl font-bold text-white cursor-pointer hover:text-purple-400 transition-colors"
                  onClick={() => setIsEditing(true)}
                >
                  {username}
                </h1>
              )}
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Edit3 size={20} />
              </button>
            </div>
            
            <p className="text-gray-400 mb-4">{user.email}</p>
            
            <div className="flex items-center space-x-4">
              <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:from-purple-400 hover:to-blue-400 transition-all duration-200">
                Edit Profile
              </button>
              <button className="border border-white/20 text-white px-6 py-2 rounded-lg hover:bg-white/5 transition-all duration-200 flex items-center space-x-2">
                <Settings size={16} />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-200"
            >
              <Icon size={24} className={`mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white">Created a new playlist "Chill Vibes"</p>
              <p className="text-gray-400 text-sm">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white">Joined "Indie Rock Lovers" room</p>
              <p className="text-gray-400 text-sm">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white">Rated "Bohemian Rhapsody" 5 stars</p>
              <p className="text-gray-400 text-sm">1 day ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Playlists */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Your Playlists</h2>
          <button className="text-purple-400 hover:text-purple-300 transition-colors">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {user.playlists.slice(0, 3).map((playlist) => (
            <div
              key={playlist.id}
              className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <img
                src={playlist.coverUrl}
                alt={playlist.name}
                className="w-full aspect-square rounded-lg mb-3"
              />
              <h3 className="font-medium text-white">{playlist.name}</h3>
              <p className="text-gray-400 text-sm">{playlist.tracks.length} songs</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;