import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Audio } from 'expo-av';
import { Song } from '../types/navigation';

// Music Data
const songs: Song[] = [
  {
    id: '1',
    title: 'Radio Void',
    artist: 'Chill Electronic',
    genre: 'Electronic',
    duration: '2:39',
    src: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/21f2107e-78bf-4e28-bc00-d950a63e4ed0?se=2025-09-03T16%3A40%3A27Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22radio_void.mp3%22&sig=3ER2%2BLM88MhGtoIiMgKN6IxYUP2Mrd0waBL7aI9xt0c%3D',
    cover: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/dfea25e2-aedf-40fc-aa53-edcb9719adb4?se=2025-09-03T16%3A40%3A34Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22lofi_cover.jpg%22&sig=yT%2Bg5WWZJLtkqVqu6DVJE9gniJN7jyytburNe0Ql%2BYo%3D'
  },
  {
    id: '2',
    title: 'Lights',
    artist: 'Ambient Relaxing',
    genre: 'Ambient',
    duration: '2:50',
    src: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/ede69552-f5e7-44d1-8bb4-f394990c1f08?se=2025-09-03T16%3A40%3A27Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22lights.mp3%22&sig=rnOFa7bHu9OSkgoErS4Ep3BENRXPF8qFWflSCqvuKY4%3D',
    cover: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/b298a897-24bf-442c-bdeb-cc260addc0fc?se=2025-09-03T16%3A40%3A34Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22electronic_cover.jpg%22&sig=jYIeeWfCNLbVqO3M7aT2JSf1fJB8sPEV5OtN/7kR8AE%3D'
  },
  {
    id: '3',
    title: 'Crystal Dancefloor',
    artist: 'Electronic Dance',
    genre: 'Dance',
    duration: '4:17',
    src: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/b9613daf-bf09-49dc-8b84-a75535b73dc5?se=2025-09-03T16%3A40%3A27Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22crystal_dancefloor.mp3%22&sig=PJk95dy4gmjdKr%2BixA2U1ybJ7oowPb/PYN8On46qgJM%3D',
    cover: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/560e678b-7bfc-479f-9c1a-696ba104582e?se=2025-09-03T16%3A40%3A34Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22outrun_cover.jpg%22&sig=1I/OAcJHpHA/3/jVNaaD8dsVrEAbiEBxaKPFCJxtW3s%3D'
  },
  {
    id: '4',
    title: 'Alex Chill',
    artist: 'Alex McCulloch',
    genre: 'Chill',
    duration: '5:16',
    src: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/6f1401a5-5a2a-4f3d-8173-5b94622b38af?se=2025-09-03T16%3A40%3A27Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22alex_chill.mp3%22&sig=OW0f2XckLDiW4SjkHQqkXTGcbZCu1WWRO38HzFz6yX4%3D',
    cover: 'https://gensparkstorageprodwest.blob.core.windows.net/web-drive/35c40f61-563a-46a3-9635-2605eef706dd/e5b2b14a-5b69-49c8-8064-bcb26fcff061?se=2025-09-03T16%3A40%3A34Z&sp=r&sv=2025-05-05&sr=b&rscd=attachment%3B%20filename%3D%22chill_cover.jpg%22&sig=/Fk0Fw8WnKt8FGM3J60vgRJC1ldUwq9jQjluR3umTDo%3D'
  }
];

interface MusicState {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  currentIndex: number;
  progress: number;
  duration: number;
  volume: number;
  searchQuery: string;
  filteredSongs: Song[];
  sound: Audio.Sound | null;
}

type MusicAction =
  | { type: 'SET_SONGS'; payload: Song[] }
  | { type: 'SET_CURRENT_SONG'; payload: Song }
  | { type: 'SET_PLAYING'; payload: boolean }
  | { type: 'SET_CURRENT_INDEX'; payload: number }
  | { type: 'SET_PROGRESS'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTERED_SONGS'; payload: Song[] }
  | { type: 'SET_SOUND'; payload: Audio.Sound | null }
  | { type: 'NEXT_SONG' }
  | { type: 'PREV_SONG' };

const initialState: MusicState = {
  songs,
  currentSong: songs[0] || null,
  isPlaying: false,
  currentIndex: 0,
  progress: 0,
  duration: 0,
  volume: 0.5,
  searchQuery: '',
  filteredSongs: songs,
  sound: null,
};

function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case 'SET_SONGS':
      return { ...state, songs: action.payload };
    case 'SET_CURRENT_SONG':
      return { ...state, currentSong: action.payload };
    case 'SET_PLAYING':
      return { ...state, isPlaying: action.payload };
    case 'SET_CURRENT_INDEX':
      return { ...state, currentIndex: action.payload };
    case 'SET_PROGRESS':
      return { ...state, progress: action.payload };
    case 'SET_DURATION':
      return { ...state, duration: action.payload };
    case 'SET_VOLUME':
      return { ...state, volume: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_FILTERED_SONGS':
      return { ...state, filteredSongs: action.payload };
    case 'SET_SOUND':
      return { ...state, sound: action.payload };
    case 'NEXT_SONG':
      const nextIndex = (state.currentIndex + 1) % state.songs.length;
      return { ...state, currentIndex: nextIndex, currentSong: state.songs[nextIndex] };
    case 'PREV_SONG':
      const prevIndex = state.currentIndex === 0 ? state.songs.length - 1 : state.currentIndex - 1;
      return { ...state, currentIndex: prevIndex, currentSong: state.songs[prevIndex] };
    default:
      return state;
  }
}

interface MusicContextType {
  state: MusicState;
  playSong: (song: Song, index?: number) => Promise<void>;
  pauseSong: () => Promise<void>;
  resumeSong: () => Promise<void>;
  nextSong: () => Promise<void>;
  prevSong: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  setVolume: (volume: number) => Promise<void>;
  searchSongs: (query: string) => void;
  playSongAtIndex: (index: number) => Promise<void>;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

interface MusicProviderProps {
  children: ReactNode;
}

export const MusicProvider: React.FC<MusicProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(musicReducer, initialState);

  useEffect(() => {
    return () => {
      if (state.sound) {
        state.sound.unloadAsync();
      }
    };
  }, []);

  const playSong = async (song: Song, index?: number) => {
    try {
      const trackIndex = index !== undefined ? index : state.songs.findIndex(s => s.id === song.id);
      
      // Unload previous sound
      if (state.sound) {
        await state.sound.unloadAsync();
      }

      // Create new sound
      const { sound } = await Audio.Sound.createAsync(
        { uri: song.src },
        { shouldPlay: true, volume: state.volume }
      );

      dispatch({ type: 'SET_SOUND', payload: sound });
      dispatch({ type: 'SET_CURRENT_SONG', payload: song });
      dispatch({ type: 'SET_CURRENT_INDEX', payload: trackIndex });
      dispatch({ type: 'SET_PLAYING', payload: true });

      // Set up status update
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          dispatch({ type: 'SET_PROGRESS', payload: status.positionMillis || 0 });
          dispatch({ type: 'SET_DURATION', payload: status.durationMillis || 0 });
          dispatch({ type: 'SET_PLAYING', payload: status.isPlaying || false });
        }
      });

    } catch (error) {
      console.log('Error playing song:', error);
    }
  };

  const pauseSong = async () => {
    try {
      if (state.sound) {
        await state.sound.pauseAsync();
        dispatch({ type: 'SET_PLAYING', payload: false });
      }
    } catch (error) {
      console.log('Error pausing song:', error);
    }
  };

  const resumeSong = async () => {
    try {
      if (state.sound) {
        await state.sound.playAsync();
        dispatch({ type: 'SET_PLAYING', payload: true });
      }
    } catch (error) {
      console.log('Error resuming song:', error);
    }
  };

  const nextSong = async () => {
    try {
      const nextIndex = (state.currentIndex + 1) % state.songs.length;
      await playSong(state.songs[nextIndex], nextIndex);
    } catch (error) {
      console.log('Error playing next song:', error);
    }
  };

  const prevSong = async () => {
    try {
      const prevIndex = state.currentIndex === 0 ? state.songs.length - 1 : state.currentIndex - 1;
      await playSong(state.songs[prevIndex], prevIndex);
    } catch (error) {
      console.log('Error playing previous song:', error);
    }
  };

  const seekTo = async (position: number) => {
    try {
      if (state.sound) {
        await state.sound.setPositionAsync(position);
        dispatch({ type: 'SET_PROGRESS', payload: position });
      }
    } catch (error) {
      console.log('Error seeking:', error);
    }
  };

  const setVolume = async (volume: number) => {
    try {
      if (state.sound) {
        await state.sound.setVolumeAsync(volume);
        dispatch({ type: 'SET_VOLUME', payload: volume });
      }
    } catch (error) {
      console.log('Error setting volume:', error);
    }
  };

  const searchSongs = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    
    if (query.trim() === '') {
      dispatch({ type: 'SET_FILTERED_SONGS', payload: state.songs });
    } else {
      const filtered = state.songs.filter(song =>
        song.title.toLowerCase().includes(query.toLowerCase()) ||
        song.artist.toLowerCase().includes(query.toLowerCase()) ||
        song.genre.toLowerCase().includes(query.toLowerCase())
      );
      dispatch({ type: 'SET_FILTERED_SONGS', payload: filtered });
    }
  };

  const playSongAtIndex = async (index: number) => {
    if (index >= 0 && index < state.songs.length) {
      await playSong(state.songs[index], index);
    }
  };

  const value: MusicContextType = {
    state,
    playSong,
    pauseSong,
    resumeSong,
    nextSong,
    prevSong,
    seekTo,
    setVolume,
    searchSongs,
    playSongAtIndex,
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
    </MusicContext.Provider>
  );
};