import { ReactNode } from 'react';
import {
  Modal,
  StyleSheet,
  useWindowDimensions,
  ViewStyle,
} from 'react-native';
import { pushToModalStack } from './store';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export const openBottomSheet = (
  getParams: (close: () => void) => {
    render: ReactNode;
    onDismiss?: () => void;
    styles?: ViewStyle | (() => ViewStyle);
  },
) => {
  pushToModalStack(close => {
    const params = getParams(close);
    return (
      <BottomSheet
        children={params.render}
        styles={params.styles}
        onDismiss={params.onDismiss}
      />
    );
  });
};

const BottomSheet = ({
  children,
  onDismiss,
  styles: stylesProp,
}: {
  styles?: ViewStyle | (() => ViewStyle);
  children: ReactNode;
  onDismiss?: () => void;
}) => {
  const dimensions = useWindowDimensions();
  const top = useSharedValue(dimensions.height);
  const animatedStyles = useAnimatedStyle(() => ({
    top: withTiming(top.value, { duration: 200 }),
  }));

  const stylesP = typeof stylesProp === 'function' ? stylesProp() : stylesProp;

  return (
    <Modal
      transparent
      visible
      onDismiss={onDismiss} // на Android: onDismiss появился только в RN 0.79+, иначе лови back через onRequestClose
      onRequestClose={onDismiss}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[styles.sheet, stylesP, animatedStyles]}
        onLayout={event => {
          if (top.value < dimensions.height) return;
          console.log('aboba');
          top.value = dimensions.height - event.nativeEvent.layout.height;
        }}
      >
        {children}
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end', // ← весь смысл: контент прижат к низу
  },
  sheet: {
    width: '100%',
    position: 'absolute',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
});
