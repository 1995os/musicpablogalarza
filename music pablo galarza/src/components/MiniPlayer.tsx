import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useMusic } from '../context/MusicContext';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type MiniPlayerNavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

const MiniPlayer: React.FC = () => {
  const { state, playSong, pauseSong, resumeSong } = useMusic();
  const navigation = useNavigation<MiniPlayerNavigationProp>();
  const spinValue = new Animated.Value(0);

  React.useEffect(() => {
    if (state.isPlaying) {
      Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 20000,
          useNativeDriver: true,
        })
      ).start();
    } else {
      spinValue.stopAnimation();
    }
  }, [state.isPlaying]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  if (!state.currentSong) {
    return null;
  }

  const handlePlayPause = async () => {
    if (state.isPlaying) {
      await pauseSong();
    } else {
      await resumeSong();
    }
  };

  const handlePress = () => {
    navigation.navigate('Player');
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.9}>
      <View style={styles.content}>
        <Animated.Image
          source={{ uri: state.currentSong.cover }}
          style={[styles.coverImage, { transform: [{ rotate: spin }] }]}
        />
        
        <View style={styles.songInfo}>
          <Text style={styles.title} numberOfLines={1}>
            {state.currentSong.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {state.currentSong.artist}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.playButton}
          onPress={handlePlayPause}
          activeOpacity={0.7}
        >
          <MaterialIcons
            name={state.isPlaying ? 'pause' : 'play-arrow'}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.expandButton}
          onPress={handlePress}
          activeOpacity={0.7}
        >
          <MaterialIcons name="expand-more" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1F2937',
    borderTopWidth: 1,
    borderTopColor: '#374151',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 24,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coverImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  artist: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  expandButton: {
    padding: 8,
  },
});

export default MiniPlayer;