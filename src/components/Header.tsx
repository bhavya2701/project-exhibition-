import React, { useState } from 'react';
import { Search, Bell, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  currentView: string;
}

const Header: React.FC<HeaderProps> = ({ user, currentView }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const getViewTitle = () => {
    switch (currentView) {
      case 'home': return 'Good evening';
      case 'search': return 'Search';
      case 'library': return 'Your Library';
      case 'rooms': return 'Social Rooms';
      case 'profile': return 'Profile';
      default: return 'BT-fy';
    }
  };

  return (
    <header className="flex items-center justify-between p-4 bg-gradient-to-r from-black/30 to-transparent backdrop-blur-sm border-b border-white/10">
      {/* Navigation */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full bg-black/20 text-gray-400 hover:text-white hover:bg-black/30 transition-all duration-200">
            <ChevronLeft size={20} />
          </button>
          <button className="p-2 rounded-full bg-black/20 text-gray-400 hover:text-white hover:bg-black/30 transition-all duration-200">
            <ChevronRight size={20} />
          </button>
        </div>
        <h2 className="text-2xl font-bold">{getViewTitle()}</h2>
      </div>

      {/* Search */}
      {currentView === 'search' && (
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="What do you want to listen to?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 focus:bg-white/15 transition-all duration-200"
            />
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center space-x-3">
        <button className="p-2 rounded-full bg-black/20 text-gray-400 hover:text-white hover:bg-black/30 transition-all duration-200 relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></span>
        </button>
        <button className="p-2 rounded-full bg-black/20 text-gray-400 hover:text-white hover:bg-black/30 transition-all duration-200">
          <Settings size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 p-0.5">
          <img
            src={user.avatarUrl}
            alt={user.username}
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;