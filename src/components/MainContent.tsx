import React from 'react';
import HomeView from './views/HomeView';
import SearchView from './views/SearchView';
import LibraryView from './views/LibraryView';
import RoomsView from './views/RoomsView';
import ProfileView from './views/ProfileView';
import { Track, User, Room } from '../types';

interface MainContentProps {
  currentView: string;
  tracks: Track[];
  user: User;
  rooms: Room[];
  currentRoom: Room | null;
  onPlayTrack: (track: Track) => void;
  onJoinRoom: (room: Room) => void;
  onRateTrack: (trackId: string, rating: number, review?: string) => void;
}

const MainContent: React.FC<MainContentProps> = ({
  currentView,
  tracks,
  user,
  rooms,
  currentRoom,
  onPlayTrack,
  onJoinRoom,
  onRateTrack,
}) => {
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView tracks={tracks} onPlayTrack={onPlayTrack} />;
      case 'search':
        return <SearchView tracks={tracks} onPlayTrack={onPlayTrack} onRateTrack={onRateTrack} />;
      case 'library':
        return <LibraryView user={user} onPlayTrack={onPlayTrack} />;
      case 'rooms':
        return <RoomsView 
          rooms={rooms} 
          currentRoom={currentRoom}
          user={user}
          onJoinRoom={onJoinRoom} 
          onPlayTrack={onPlayTrack}
        />;
      case 'profile':
        return <ProfileView user={user} />;
      default:
        return <HomeView tracks={tracks} onPlayTrack={onPlayTrack} />;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto bg-gradient-to-b from-transparent to-black/20 p-6">
      {renderView()}
    </main>
  );
};

export default MainContent;