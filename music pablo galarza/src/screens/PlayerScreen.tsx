import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Dimensions,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { useMusic } from '../context/MusicContext';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type PlayerScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Player'>;

const { width, height } = Dimensions.get('window');

const PlayerScreen: React.FC = () => {
  const { state, playSong, pauseSong, resumeSong, nextSong, prevSong, seekTo, setVolume } = useMusic();
  const navigation = useNavigation<PlayerScreenNavigationProp>();
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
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

  const handlePlayPause = async () => {
    if (state.isPlaying) {
      await pauseSong();
    } else {
      await resumeSong();
    }
  };

  const formatTime = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!state.currentSong) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay música seleccionada</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="expand-more" size={32} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reproduciendo</Text>
        <TouchableOpacity style={styles.moreButton}>
          <MaterialIcons name="more-vert" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Album Art */}
      <View style={styles.albumContainer}>
        <Animated.Image
          source={{ uri: state.currentSong.cover }}
          style={[styles.albumArt, { transform: [{ rotate: spin }] }]}
        />
      </View>

      {/* Song Info */}
      <View style={styles.songInfo}>
        <Text style={styles.songTitle} numberOfLines={2}>
          {state.currentSong.title}
        </Text>
        <Text style={styles.artistName} numberOfLines={1}>
          {state.currentSong.artist}
        </Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <Slider
          style={styles.progressSlider}
          minimumValue={0}
          maximumValue={state.duration || 1}
          value={state.progress}
          onValueChange={seekTo}
          minimumTrackTintColor="#10B981"
          maximumTrackTintColor="#374151"
          thumbStyle={styles.sliderThumb}
        />
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(state.progress)}</Text>
          <Text style={styles.timeText}>{formatTime(state.duration)}</Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.controlButton}>
          <MaterialIcons name="shuffle" size={24} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton} onPress={prevSong}>
          <MaterialIcons name="skip-previous" size={32} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.playButton} onPress={handlePlayPause}>
          <MaterialIcons
            name={state.isPlaying ? 'pause' : 'play-arrow'}
            size={40}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton} onPress={nextSong}>
          <MaterialIcons name="skip-next" size={32} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton}>
          <MaterialIcons name="repeat" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      {/* Volume Control */}
      <View style={styles.volumeContainer}>
        <MaterialIcons name="volume-down" size={20} color="#9CA3AF" />
        <Slider
          style={styles.volumeSlider}
          minimumValue={0}
          maximumValue={1}
          value={state.volume}
          onValueChange={setVolume}
          minimumTrackTintColor="#10B981"
          maximumTrackTintColor="#374151"
          thumbStyle={styles.volumeThumb}
        />
        <MaterialIcons name="volume-up" size={20} color="#9CA3AF" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  moreButton: {
    padding: 8,
  },
  albumContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  albumArt: {
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
  },
  songInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  songTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  artistName: {
    color: '#9CA3AF',
    fontSize: 18,
    textAlign: 'center',
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  progressSlider: {
    height: 40,
  },
  sliderThumb: {
    backgroundColor: '#10B981',
    width: 16,
    height: 16,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  controlButton: {
    padding: 16,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  volumeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  volumeSlider: {
    flex: 1,
    height: 40,
    marginHorizontal: 16,
  },
  volumeThumb: {
    backgroundColor: '#10B981',
    width: 12,
    height: 12,
  },
});

export default PlayerScreen;