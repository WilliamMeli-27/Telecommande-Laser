import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  ImageStyle,
  ViewStyle,
} from 'react-native';

interface LogoProps {
  size?: number; 
}

export const Logo: React.FC<LogoProps> = ({ size = 120 }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')}
        style={[
          styles.image,
          { width: size, height: size }
        ]}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  image: {
    width: 120,
    height: 120,
  } as ImageStyle,
});