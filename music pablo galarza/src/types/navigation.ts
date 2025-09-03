export type RootStackParamList = {
  MainTabs: undefined;
  Player: undefined;
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Library: undefined;
};

export type Song = {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: string;
  src: string;
  cover: string;
};

export type Playlist = {
  id: string;
  name: string;
  songs: Song[];
  cover?: string;
};
