import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../components';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme';
import { fonts } from '../theme/fonts';

const SPLASH_DURATION_MS = 5000;

function AnimatedLoader() {
  const dotOne = useRef(new Animated.Value(0)).current;
  const dotTwo = useRef(new Animated.Value(0)).current;
  const dotThree = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createPulse = (value: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(value, {
            toValue: 1,
            duration: 420,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 420,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      );

    const animation = Animated.parallel([
      createPulse(dotOne, 0),
      createPulse(dotTwo, 140),
      createPulse(dotThree, 280),
    ]);

    animation.start();
    return () => animation.stop();
  }, [dotOne, dotTwo, dotThree]);

  const dots = [dotOne, dotTwo, dotThree];

  return (
    <View style={styles.loaderRow}>
      {dots.map((dot, index) => (
        <Animated.View
          key={index}
          style={[
            styles.loaderDot,
            {
              opacity: dot.interpolate({
                inputRange: [0, 1],
                outputRange: [0.35, 1],
              }),
              transform: [
                {
                  translateY: dot.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -8],
                  }),
                },
                {
                  scale: dot.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.85, 1.1],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

export function SplashScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const loaderFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const intro = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 70,
        useNativeDriver: true,
      }),
      Animated.timing(loaderFade, {
        toValue: 1,
        duration: 700,
        delay: 350,
        useNativeDriver: true,
      }),
    ]);

    intro.start();

    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, SPLASH_DURATION_MS);

    return () => {
      intro.stop();
      clearTimeout(timer);
    };
  }, [fadeAnim, loaderFade, navigation, scaleAnim]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.logoWrap,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}>
          <View style={styles.logoBadge}>
            <AppText variant="display" style={styles.logoText}>
              On
              <AppText variant="display" style={styles.logoAccent}>
                Way
              </AppText>
            </AppText>
          </View>
          <AppText variant="subHeader" color={colors.textSecondary} style={styles.tagline}>
            Smart delivery management
          </AppText>
        </Animated.View>

        <Animated.View style={{ opacity: loaderFade }}>
          <AnimatedLoader />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoBadge: {
    marginBottom: 10,
  },
  logoText: {
    fontFamily: fonts.extraBold,
    fontSize: 42,
    lineHeight: 48,
    color: colors.text,
    letterSpacing: -0.5,
  },
  logoAccent: {
    fontFamily: fonts.extraBold,
    fontSize: 42,
    lineHeight: 48,
    color: colors.primary,
  },
  tagline: {
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  loaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  loaderDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
});
