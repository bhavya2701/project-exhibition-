export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  coverUrl: string;
  audioUrl?: string;
  rating: number;
  reviewCount: number;
  genres: string[];
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl: string;
  playlists: Playlist[];
  friends: string[];
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
  coverUrl: string;
  isPublic: boolean;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  hostId: string;
  hostName: string;
  currentTrack: Track | null;
  participants: RoomParticipant[];
  messages: ChatMessage[];
  isPublic: boolean;
}

export interface RoomParticipant {
  id: string;
  username: string;
  avatarUrl: string;
  isHost: boolean;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  message: string;
  timestamp: Date;
}

export interface Review {
  id: string;
  userId: string;
  username: string;
  trackId: string;
  rating: number;
  comment?: string;
  timestamp: Date;
}