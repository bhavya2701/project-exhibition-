import { Track, User, Room, RoomParticipant, ChatMessage } from '../types';

export const mockTracks: Track[] = [
  {
    id: '1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 200,
    coverUrl: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    reviewCount: 2547,
    genres: ['pop', 'electronic']
  },
  {
    id: '2',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    duration: 174,
    coverUrl: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    reviewCount: 1823,
    genres: ['pop', 'rock']
  },
  {
    id: '3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    duration: 203,
    coverUrl: 'https://images.pexels.com/photos/1694900/pexels-photo-1694900.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    reviewCount: 3291,
    genres: ['pop', 'electronic']
  },
  {
    id: '4',
    title: 'Good 4 U',
    artist: 'Olivia Rodrigo',
    album: 'SOUR',
    duration: 178,
    coverUrl: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    reviewCount: 1956,
    genres: ['pop', 'rock']
  },
  {
    id: '5',
    title: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    duration: 238,
    coverUrl: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    reviewCount: 2134,
    genres: ['indie', 'electronic']
  },
  {
    id: '6',
    title: 'As It Was',
    artist: 'Harry Styles',
    album: "Harry's House",
    duration: 167,
    coverUrl: 'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.9,
    reviewCount: 4102,
    genres: ['pop', 'indie']
  },
  {
    id: '7',
    title: 'Anti-Hero',
    artist: 'Taylor Swift',
    album: 'Midnights',
    duration: 200,
    coverUrl: 'https://images.pexels.com/photos/1699159/pexels-photo-1699159.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    reviewCount: 5847,
    genres: ['pop', 'indie']
  },
  {
    id: '8',
    title: 'Stay',
    artist: 'The Kid LAROI & Justin Bieber',
    album: 'Stay',
    duration: 141,
    coverUrl: 'https://images.pexels.com/photos/1576937/pexels-photo-1576937.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.3,
    reviewCount: 2876,
    genres: ['pop', 'hip-hop']
  }
];

export const mockUser: User = {
  id: 'user1',
  username: 'MusicLover2024',
  email: 'user@btfy.com',
  avatarUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
  friends: ['friend1', 'friend2', 'friend3', 'friend4', 'friend5'],
  playlists: [
    {
      id: 'pl1',
      name: 'Chill Vibes',
      tracks: mockTracks.slice(0, 3),
      coverUrl: 'https://images.pexels.com/photos/1671325/pexels-photo-1671325.jpeg?auto=compress&cs=tinysrgb&w=400',
      isPublic: true
    },
    {
      id: 'pl2',
      name: 'Workout Hits',
      tracks: mockTracks.slice(3, 6),
      coverUrl: 'https://images.pexels.com/photos/1552617/pexels-photo-1552617.jpeg?auto=compress&cs=tinysrgb&w=400',
      isPublic: false
    },
    {
      id: 'pl3',
      name: 'Late Night Studying',
      tracks: mockTracks.slice(1, 4),
      coverUrl: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
      isPublic: true
    }
  ]
};

const mockParticipants: RoomParticipant[] = [
  {
    id: 'user1',
    username: 'MusicLover2024',
    avatarUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    isHost: true
  },
  {
    id: 'user2',
    username: 'RockFan87',
    avatarUrl: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    isHost: false
  },
  {
    id: 'user3',
    username: 'IndieVibes',
    avatarUrl: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=400',
    isHost: false
  }
];

const mockMessages: ChatMessage[] = [
  {
    id: 'msg1',
    userId: 'user2',
    username: 'RockFan87',
    message: 'This song is amazing! 🎵',
    timestamp: new Date(Date.now() - 300000)
  },
  {
    id: 'msg2',
    userId: 'user3',
    username: 'IndieVibes',
    message: 'Love this vibe, perfect for studying',
    timestamp: new Date(Date.now() - 180000)
  },
  {
    id: 'msg3',
    userId: 'user1',
    username: 'MusicLover2024',
    message: 'Next up: some classic rock!',
    timestamp: new Date(Date.now() - 60000)
  }
];

export const mockRooms: Room[] = [
  {
    id: 'room1',
    name: 'Chill Study Session',
    description: 'Perfect background music for productivity',
    hostId: 'user1',
    hostName: 'MusicLover2024',
    currentTrack: mockTracks[4],
    participants: mockParticipants,
    messages: mockMessages,
    isPublic: true
  },
  {
    id: 'room2',
    name: 'Rock Classics Hour',
    description: 'Greatest rock anthems of all time',
    hostId: 'user4',
    hostName: 'RockMaster',
    currentTrack: mockTracks[1],
    participants: mockParticipants.slice(0, 2),
    messages: mockMessages.slice(0, 1),
    isPublic: true
  },
  {
    id: 'room3',
    name: 'Electronic Beats',
    description: 'High-energy electronic music',
    hostId: 'user5',
    hostName: 'BeatDrop',
    currentTrack: mockTracks[2],
    participants: [mockParticipants[0]],
    messages: [],
    isPublic: false
  },
  {
    id: 'room4',
    name: 'Late Night Jazz',
    description: 'Smooth jazz for the evening',
    hostId: 'user6',
    hostName: 'JazzCat',
    currentTrack: null,
    participants: mockParticipants.slice(1, 3),
    messages: mockMessages.slice(1, 2),
    isPublic: true
  }
];