import React, {useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ImageStyle,
  StyleProp,
  StyleSheet,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors} from '@theme';

type Props = {
  uri?: string;
  style?: StyleProp<ImageStyle>;
  resizeMode?: 'cover' | 'contain';
};

/** Image with loading + missing-artwork fallback, used by every media tile. */
export const PosterImage: React.FC<Props> = ({
  uri,
  style,
  resizeMode = 'cover',
}) => {
  const [loading, setLoading] = useState(Boolean(uri));
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    return (
      <View style={[styles.fallback, style]}>
        <Icon name="image-outline" size={28} color={colors.border} />
      </View>
    );
  }

  return (
    <View style={style}>
      <Image
        source={{uri}}
        resizeMode={resizeMode}
        style={StyleSheet.absoluteFill}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setFailed(true);
        }}
      />
      {loading ? (
        <View style={[StyleSheet.absoluteFill, styles.center]}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {alignItems: 'center', justifyContent: 'center'},
});
