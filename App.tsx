/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Premiere App React</Text>
            <Text style={styles.subtitle}>Interface mobile de base</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Bienvenue 👋</Text>
            <Text style={styles.cardText}>
              Vous savez ! J'aime trop les femmes !
            </Text>
          </View>

          <View style={styles.menu}>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Profil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Messages</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Paramètres</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View style={styles.bottomNav}>
          <Text style={styles.navItem}>Accueil</Text>
          <Text style={styles.navItem}>Recherche</Text>
          <Text style={styles.navItem}>Compte</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
  },
  content: {
    padding: 20,
    paddingBottom: 90,
  },
  header: {
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#2563eb',
    padding: 25,
    borderRadius: 18,
    marginBottom: 25,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    color: '#e0e7ff',
  },
  menu: {
    gap: 15,
  },
  button: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 14,
    elevation: 3,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1e293b',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  navItem: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2563eb',
  },
});

export default App;