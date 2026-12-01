import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Alert, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';

export default function InicioScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [carnet, setCarnet] = useState('');

  const handleCargar = () => {
    if (nombre.trim() === '' || carnet.trim() === '') {
      Alert.alert('Error', 'Por favor ingrese su nombre completo y número de carnet.');
      return;
    }
    navigation.navigate('Aves', { nombre, carnet });
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.title}>Inicio</Text>

          <Text style={styles.label}>COLOCAR NOMBRE COMPLETO</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Juan Pérez"
            value={nombre}
            onChangeText={setNombre}
            autoCapitalize="words"
          />

          <Text style={styles.label}>NÚMERO DE CARNET</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: 061812151"
            value={carnet}
            onChangeText={setCarnet}
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.button} onPress={handleCargar}>
            <Text style={styles.buttonText}>Cargar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 30, width: '100%', maxWidth: 400,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 8, elevation: 4,
  },
  title: { fontSize: 36, fontWeight: 'bold', textAlign: 'center', marginBottom: 40, color: '#222' },
  label: { fontSize: 13, fontWeight: '700', color: '#555', marginTop: 15, marginBottom: 6, letterSpacing: 0.5 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: '#fafafa' },
  button: {
    backgroundColor: '#4CAF50', paddingVertical: 14, paddingHorizontal: 40,
    borderRadius: 8, marginTop: 35, alignItems: 'center', alignSelf: 'center',
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});