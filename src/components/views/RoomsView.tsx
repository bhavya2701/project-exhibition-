import React, { useState } from 'react';
import { Users, Plus, Crown, MessageCircle, Music, Send } from 'lucide-react';
import { Room, User } from '../../types';

interface RoomsViewProps {
  rooms: Room[];
  currentRoom: Room | null;
  user: User;
  onJoinRoom: (room: Room) => void;
  onPlayTrack: (track: any) => void;
}

const RoomsView: React.FC<RoomsViewProps> = ({ rooms, currentRoom, user, onJoinRoom, onPlayTrack }) => {
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && currentRoom) {
      // Add message logic would go here
      setNewMessage('');
    }
  };

  if (currentRoom) {
    return (
      <div className="h-full flex flex-col">
        {/* Room Header */}
        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold flex items-center space-x-2">
                <Music className="text-purple-400" />
                <span>{currentRoom.name}</span>
              </h1>
              <p className="text-gray-400 mt-1">{currentRoom.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                Hosted by {currentRoom.hostName} • {currentRoom.participants.length} listeners
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors border border-red-500/30">
                Leave Room
              </button>
            </div>
          </div>

          {/* Current Track */}
          {currentRoom.currentTrack && (
            <div className="mt-4 p-4 bg-black/20 rounded-lg flex items-center space-x-4">
              <img
                src={currentRoom.currentTrack.coverUrl}
                alt={currentRoom.currentTrack.title}
                className="w-16 h-16 rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-medium text-white">Now Playing</h3>
                <p className="text-lg font-semibold text-purple-400">{currentRoom.currentTrack.title}</p>
                <p className="text-gray-400">{currentRoom.currentTrack.artist}</p>
              </div>
              <button
                onClick={() => onPlayTrack(currentRoom.currentTrack)}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-3 rounded-full hover:from-purple-400 hover:to-blue-400 transition-all duration-200"
              >
                <Music size={20} />
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 flex space-x-6">
          {/* Chat */}
          <div className="flex-1 flex flex-col bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl">
            <div className="p-4 border-b border-white/10">
              <h2 className="font-semibold flex items-center space-x-2">
                <MessageCircle size={18} />
                <span>Chat</span>
              </h2>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {currentRoom.messages.map((message) => (
                <div key={message.id} className="flex items-start space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold">
                    {message.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-white text-sm">{message.username}</span>
                      <span className="text-gray-500 text-xs">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm mt-1">{message.message}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg text-white hover:from-purple-400 hover:to-blue-400 disabled:from-gray-600 disabled:to-gray-600 transition-all duration-200"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </div>

          {/* Participants */}
          <div className="w-80 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4">
            <h2 className="font-semibold mb-4 flex items-center space-x-2">
              <Users size={18} />
              <span>Listeners ({currentRoom.participants.length})</span>
            </h2>
            <div className="space-y-3">
              {currentRoom.participants.map((participant) => (
                <div key={participant.id} className="flex items-center space-x-3">
                  <img
                    src={participant.avatarUrl}
                    alt={participant.username}
                    className="w-10 h-10 rounded-full border-2 border-purple-400/30"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-1">
                      <span className="text-white font-medium">{participant.username}</span>
                      {participant.isHost && (
                        <Crown size={14} className="text-yellow-400" />
                      )}
                    </div>
                    <p className="text-gray-400 text-xs">
                      {participant.isHost ? 'Host' : 'Listener'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Social Rooms</h1>
            <p className="text-gray-400">Listen to music together with friends</p>
          </div>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-purple-400 hover:to-blue-400 transition-all duration-200">
            <Plus size={18} />
            <span>Create Room</span>
          </button>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-200 cursor-pointer"
            onClick={() => onJoinRoom(room)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">{room.name}</h3>
              <div className="flex items-center space-x-1 text-gray-400">
                <Users size={14} />
                <span className="text-xs">{room.participants.length}</span>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm mb-4">{room.description}</p>
            
            {room.currentTrack && (
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={room.currentTrack.coverUrl}
                  alt={room.currentTrack.title}
                  className="w-12 h-12 rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{room.currentTrack.title}</p>
                  <p className="text-gray-400 text-xs truncate">{room.currentTrack.artist}</p>
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold">
                  {room.hostName.charAt(0).toUpperCase()}
                </div>
                <span className="text-gray-400 text-sm">{room.hostName}</span>
              </div>
              
              <span className={`px-2 py-1 rounded-full text-xs ${
                room.isPublic ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
              }`}>
                {room.isPublic ? 'Public' : 'Private'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomsView;