import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>APP 01</Text >
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e68f0c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    color: '#000000',
    fontSize: 30,
    fontWeight: 'bold',
  } 
});
