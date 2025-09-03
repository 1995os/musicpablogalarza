import TrackPlayer, { Event } from 'react-native-track-player';

export const PlaybackService = async function() {
  // This service needs to be registered for the module to work
  // but we'll add a few event handlers that may help you with implementing the main service logic:
  TrackPlayer.addEventListener(Event.RemotePlay, () => TrackPlayer.play());

  TrackPlayer.addEventListener(Event.RemotePause, () => TrackPlayer.pause());

  TrackPlayer.addEventListener(Event.RemoteStop, () => TrackPlayer.stop());

  TrackPlayer.addEventListener(Event.RemoteNext, () => TrackPlayer.skipToNext());

  TrackPlayer.addEventListener(Event.RemotePrevious, () => TrackPlayer.skipToPrevious());

  TrackPlayer.addEventListener(Event.RemoteSeek, (event) => TrackPlayer.seekTo(event.position));

  TrackPlayer.addEventListener(Event.RemoteDuck, (event) => {
    if (event.permanent) {
      TrackPlayer.stop();
    } else {
      if (event.paused) {
        TrackPlayer.pause();
      } else {
        TrackPlayer.play();
      }
    }
  });
};
