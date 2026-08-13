import React, {useCallback, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import YoutubePlayer from 'react-native-youtube-iframe';
import {AppText, ErrorState} from '@shared/components';
import {colors, spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Trailer'>;

/**
 * Fullscreen trailer player.
 * - Starts playing automatically.
 * - Closes itself when playback ends.
 * - Can be dismissed early with the Done button.
 */
export const TrailerScreen: React.FC = () => {
  const navigation = useNavigation();
  const {params} = useRoute<Props['route']>();
  const {width, height} = useWindowDimensions();

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // Guards against goBack() firing twice if 'ended' and Done race each other.
  const closed = useRef(false);

  const close = useCallback(() => {
    if (closed.current) {
      return;
    }
    closed.current = true;
    navigation.goBack();
  }, [navigation]);

  const onChangeState = useCallback(
    (state: string) => {
      if (state === 'ended') {
        close();
      }
    },
    [close],
  );

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {failed ? (
        <ErrorState
          title="Trailer unavailable"
          message="This trailer could not be played. Please try another title."
          onRetry={close}
        />
      ) : (
        <View style={styles.playerWrapper}>
          <YoutubePlayer
            height={height}
            width={width}
            play
            videoId={params.videoKey}
            initialPlayerParams={{controls: true, modestbranding: true, rel: false}}
            onReady={() => setReady(true)}
            onChangeState={onChangeState}
            onError={() => setFailed(true)}
            webViewProps={{allowsFullscreenVideo: true}}
          />
          {!ready ? (
            <View style={styles.loading} pointerEvents="none">
              <ActivityIndicator size="large" color={colors.primary} />
            </View>
          ) : null}
        </View>
      )}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close trailer"
        hitSlop={12}
        onPress={close}
        style={styles.done}>
        <AppText variant="button" color={colors.textInverse}>
          Done
        </AppText>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.black, justifyContent: 'center'},
  playerWrapper: {justifyContent: 'center'},
  loading: {...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center'},
  done: {
    position: 'absolute',
    top: spacing.xxl,
    left: spacing.xl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
});
