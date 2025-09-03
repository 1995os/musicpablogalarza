import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Song } from '../types/navigation';

interface SongItemProps {
  song: Song;
  onPress: (song: Song) => void;
  isPlaying?: boolean;
  showDuration?: boolean;
}

const SongItem: React.FC<SongItemProps> = ({ 
  song, 
  onPress, 
  isPlaying = false,
  showDuration = true 
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(song)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: song.cover }} style={styles.coverImage} />
      
      <View style={styles.textContainer}>
        <Text 
          style={[styles.title, isPlaying && styles.playingTitle]} 
          numberOfLines={1}
        >
          {song.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {song.artist}
        </Text>
      </View>

      {isPlaying && (
        <View style={styles.playingIndicator}>
          <MaterialIcons name="equalizer" size={20} color="#10B981" />
        </View>
      )}

      {showDuration && (
        <Text style={styles.duration}>
          {song.duration}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    backgroundColor: 'transparent',
  },
  coverImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  playingTitle: {
    color: '#10B981',
  },
  artist: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  playingIndicator: {
    marginRight: 12,
  },
  duration: {
    color: '#9CA3AF',
    fontSize: 14,
    marginLeft: 12,
  },
});

export default SongItem;