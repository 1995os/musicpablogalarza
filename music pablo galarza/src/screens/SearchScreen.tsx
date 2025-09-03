import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useMusic } from '../context/MusicContext';
import SearchBar from '../components/SearchBar';
import SongItem from '../components/SongItem';
import GenreCard from '../components/GenreCard';
import MiniPlayer from '../components/MiniPlayer';
import { Song } from '../types/navigation';

const SearchScreen: React.FC = () => {
  const { state, searchSongs, playSong, playSongAtIndex } = useMusic();

  const handleSongPress = async (song: Song) => {
    const index = state.songs.findIndex(s => s.id === song.id);
    await playSongAtIndex(index);
  };

  const handleGenrePress = (genre: string) => {
    searchSongs(genre);
  };

  const genres = [
    { title: 'Electronic', colors: ['#8B5CF6', '#EC4899'] },
    { title: 'Chill', colors: ['#06B6D4', '#10B981'] },
    { title: 'Ambient', colors: ['#10B981', '#3B82F6'] },
    { title: 'Dance', colors: ['#F59E0B', '#EF4444'] },
  ];

  const renderSongItem = ({ item }: { item: Song }) => (
    <SongItem
      song={item}
      onPress={handleSongPress}
      isPlaying={state.currentSong?.id === item.id && state.isPlaying}
    />
  );

  const renderGenreCard = ({ item }: { item: any }) => (
    <GenreCard
      title={item.title}
      colors={item.colors}
      onPress={() => handleGenrePress(item.title)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <SearchBar
          value={state.searchQuery}
          onChangeText={searchSongs}
          onClear={() => searchSongs('')}
        />

        {state.searchQuery ? (
          <FlatList
            data={state.filteredSongs}
            renderItem={renderSongItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.resultsList}
          />
        ) : (
          <View style={styles.genresContainer}>
            <Text style={styles.genresTitle}>Explorar por género</Text>
            <FlatList
              data={genres}
              renderItem={renderGenreCard}
              keyExtractor={(item) => item.title}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.genresList}
            />
          </View>
        )}
      </View>
      
      {state.currentSong && <MiniPlayer />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    paddingBottom: 100, // Space for mini player
  },
  resultsList: {
    paddingHorizontal: 0,
  },
  genresContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  genresTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  genresList: {
    paddingBottom: 20,
  },
});

export default SearchScreen;
