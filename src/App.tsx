import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MainContent from './components/MainContent';
import MusicPlayer from './components/MusicPlayer';
import { Track, User, Room } from './types';
import { mockTracks, mockUser, mockRooms } from './data/mockData';

function App() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'search' | 'library' | 'rooms' | 'profile'>('home');
  const [user] = useState<User>(mockUser);
  const [tracks] = useState<Track[]>(mockTracks);
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);

  const handlePlayTrack = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleJoinRoom = (room: Room) => {
    setCurrentRoom(room);
    setCurrentView('rooms');
  };

  const handleRateTrack = (trackId: string, rating: number, review?: string) => {
    // Update track rating logic would go here
    console.log('Rating track:', trackId, 'with', rating, 'stars');
    if (review) {
      console.log('Review:', review);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      <Sidebar 
        currentView={currentView}
        onViewChange={setCurrentView}
        user={user}
      />
      
      <div className="flex-1 flex flex-col">
        <Header 
          user={user}
          currentView={currentView}
        />
        
        <MainContent
          currentView={currentView}
          tracks={tracks}
          user={user}
          rooms={rooms}
          currentRoom={currentRoom}
          onPlayTrack={handlePlayTrack}
          onJoinRoom={handleJoinRoom}
          onRateTrack={handleRateTrack}
        />
      </div>

      {currentTrack && (
        <MusicPlayer
          track={currentTrack}
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying(!isPlaying)}
          onRateTrack={handleRateTrack}
        />
      )}
    </div>
  );
}

export default App;