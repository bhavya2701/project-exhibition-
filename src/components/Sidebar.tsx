import React from 'react';
import { Home, Search, Library, Users, User as UserIcon, Heart, Plus } from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: 'home' | 'search' | 'library' | 'rooms' | 'profile') => void;
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, user }) => {
  const menuItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'library', icon: Library, label: 'Your Library' },
    { id: 'rooms', icon: Users, label: 'Social Rooms' },
  ];

  return (
    <div className="w-64 bg-black/20 backdrop-blur-lg border-r border-white/10 flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          BT-fy
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id as any)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                    currentView === item.id
                      ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-white border border-purple-400/30'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Playlists */}
        <div className="mt-8">
          <div className="flex items-center justify-between px-3 py-2">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
              Playlists
            </h3>
            <button className="text-gray-400 hover:text-white transition-colors">
              <Plus size={16} />
            </button>
          </div>
          
          <ul className="mt-2 space-y-1">
            {user.playlists.map((playlist) => (
              <li key={playlist.id}>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded transition-all duration-200">
                  {playlist.name}
                </button>
              </li>
            ))}
            <li>
              <button className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded transition-all duration-200">
                <Heart size={16} />
                <span>Liked Songs</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={() => onViewChange('profile')}
          className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
            currentView === 'profile'
              ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-white border border-purple-400/30'
              : 'text-gray-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <img
            src={user.avatarUrl}
            alt={user.username}
            className="w-8 h-8 rounded-full border-2 border-purple-400/30"
          />
          <div className="flex-1 text-left">
            <p className="text-sm font-medium">{user.username}</p>
            <p className="text-xs text-gray-400">Profile</p>
          </div>
          <UserIcon size={16} />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;