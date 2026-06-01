import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import HomeScreen from '../screen/homeScreen';

export function AppNavigator() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <HomeScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});
