import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { useMusic } from '../context/MusicContext';
import SongCard from '../components/SongCard';
import SongItem from '../components/SongItem';
import MiniPlayer from '../components/MiniPlayer';
import { Song } from '../types/navigation';

const HomeScreen: React.FC = () => {
  const { state, playSong, playSongAtIndex } = useMusic();

  const handleSongPress = async (song: Song) => {
    const index = state.songs.findIndex(s => s.id === song.id);
    await playSongAtIndex(index);
  };

  const renderSongCard = ({ item }: { item: Song }) => (
    <SongCard song={item} onPress={handleSongPress} size="large" />
  );

  const renderSongItem = ({ item }: { item: Song }) => (
    <SongItem
      song={item}
      onPress={handleSongPress}
      isPlaying={state.currentSong?.id === item.id && state.isPlaying}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Bienvenido de vuelta</Text>
        </View>

        {/* Recently Played */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reproducido recientemente</Text>
          <FlatList
            data={state.songs}
            renderItem={renderSongCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* Trending */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tendencias</Text>
          <FlatList
            data={state.songs}
            renderItem={renderSongItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.verticalList}
          />
        </View>

        {/* Made for You */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hecho para ti</Text>
          <FlatList
            data={state.songs.slice(0, 2)}
            renderItem={renderSongCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>
      </ScrollView>
      
      {state.currentSong && <MiniPlayer />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
    paddingBottom: 100, // Space for mini player
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  horizontalList: {
    paddingHorizontal: 8,
  },
  verticalList: {
    paddingHorizontal: 0,
  },
});

export default HomeScreen;
