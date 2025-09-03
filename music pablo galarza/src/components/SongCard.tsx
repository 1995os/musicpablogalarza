import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Song } from '../types/navigation';

interface SongCardProps {
  song: Song;
  onPress: (song: Song) => void;
  size?: 'small' | 'medium' | 'large';
}

const { width } = Dimensions.get('window');

const SongCard: React.FC<SongCardProps> = ({ song, onPress, size = 'medium' }) => {
  const getCardSize = () => {
    switch (size) {
      case 'small':
        return { width: 120, height: 120 };
      case 'large':
        return { width: (width - 60) / 2, height: (width - 60) / 2 };
      default:
        return { width: (width - 60) / 2, height: 160 };
    }
  };

  const cardSize = getCardSize();

  return (
    <TouchableOpacity
      style={[styles.container, { width: cardSize.width, height: cardSize.height }]}
      onPress={() => onPress(song)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: song.cover }} style={styles.coverImage} />
      <View style={styles.overlay}>
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {song.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {song.artist}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 8,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#374151',
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  artist: {
    color: '#9CA3AF',
    fontSize: 12,
  },
});

export default SongCard;