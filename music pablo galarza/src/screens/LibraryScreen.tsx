import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useMusic } from '../context/MusicContext';
import SongItem from '../components/SongItem';
import MiniPlayer from '../components/MiniPlayer';
import { Song } from '../types/navigation';

const LibraryScreen: React.FC = () => {
  const { state, playSong, playSongAtIndex } = useMusic();

  const handleSongPress = async (song: Song) => {
    const index = state.songs.findIndex(s => s.id === song.id);
    await playSongAtIndex(index);
  };

  const renderSongItem = ({ item }: { item: Song }) => (
    <SongItem
      song={item}
      onPress={handleSongPress}
      isPlaying={state.currentSong?.id === item.id && state.isPlaying}
    />
  );

  const libraryStats = [
    {
      title: 'Canciones',
      count: state.songs.length,
      icon: 'music-note',
      color: '#10B981',
    },
    {
      title: 'Artistas',
      count: new Set(state.songs.map(song => song.artist)).size,
      icon: 'person',
      color: '#3B82F6',
    },
    {
      title: 'Géneros',
      count: new Set(state.songs.map(song => song.genre)).size,
      icon: 'category',
      color: '#8B5CF6',
    },
  ];

  const renderStatCard = ({ item }: { item: any }) => (
    <View style={styles.statCard}>
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <MaterialIcons name={item.icon as any} size={24} color="#FFFFFF" />
      </View>
      <Text style={styles.statTitle}>{item.title}</Text>
      <Text style={styles.statCount}>{item.count}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Tu Biblioteca</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <FlatList
            data={libraryStats}
            renderItem={renderStatCard}
            keyExtractor={(item) => item.title}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.statsList}
          />
        </View>

        {/* All Songs */}
        <View style={styles.songsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Todas las canciones</Text>
            <TouchableOpacity style={styles.shuffleButton}>
              <MaterialIcons name="shuffle" size={20} color="#10B981" />
              <Text style={styles.shuffleText}>Aleatorio</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={state.songs}
            renderItem={renderSongItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.songsList}
          />
        </View>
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statsContainer: {
    marginBottom: 32,
  },
  statsList: {
    paddingHorizontal: 16,
  },
  statCard: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 100,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statTitle: {
    color: '#9CA3AF',
    fontSize: 12,
    marginBottom: 4,
  },
  statCount: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  songsSection: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  shuffleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  shuffleText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  songsList: {
    paddingHorizontal: 0,
  },
});

export default LibraryScreen;
