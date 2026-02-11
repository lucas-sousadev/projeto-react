import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Background } from '@react-navigation/elements';

export default function HomeScreen() {
  return (
    // Painel de boas-vindas pros cria do morro com fundo branco e texto preto
  <View style={{
    backgroundColor: 'white',
    color: 'black',
    padding: 16,
    borderRadius: 10,
    boxShadow: '1px 4px 6px rgba(214, 207, 207)', 
    margin: 10,
    }
  }>
  <Text>Olá Dev!</Text>
  <TextInput placeholder='Digite algo' style={{
    color: 'black',
    fontSize: 16,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 8,
    padding: 8
  }}></TextInput>
  </View>
  )
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
