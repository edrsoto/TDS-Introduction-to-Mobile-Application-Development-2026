import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';

export default function AveCard({ ave }) {
  const familia = ave.genus || ave.family || 'Desconocida';
  const nombre = ave.sp || 'Nombre desconocido';
  const ubicacion = ave.loc || 'Ubicación desconocida';
  const descubridor = ave.rec || 'Desconocido';
  const audioUrl = ave.file ? ave.file['-url'] : null;

  const handlePlayAudio = () => {
    if (!audioUrl) {
      Alert.alert('Sin audio', 'No hay grabación disponible para esta ave.');
      return;
    }
    // Abre el audio en el reproductor nativo del sistema o en una pestaña web
    Linking.openURL(audioUrl).catch((err) => 
      Alert.alert('Error', 'No se pudo abrir el reproductor de audio.')
    );
  };

  return (
    <View style={styles.card}>
      {/* Placeholder de imagen (cuadro con X como en el wireframe) */}
      <View style={styles.imagePlaceholder}>
        <View style={[styles.diagonal, styles.diagonalA]} />
        <View style={[styles.diagonal, styles.diagonalB]} />
      </View>

      {/* Botón de Audio */}
      {audioUrl && (
        <TouchableOpacity style={styles.playButton} onPress={handlePlayAudio}>
          <Text style={styles.playButtonText}>▶ Reproducir Sonido</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.field}>
        <Text style={styles.fieldLabel}>Familia: </Text>{familia}
      </Text>
      <Text style={styles.field}>
        <Text style={styles.fieldLabel}>Nombre: </Text>{nombre}
      </Text>
      <Text style={styles.field}>
        <Text style={styles.fieldLabel}>Ubicación: </Text>{ubicacion}
      </Text>
      <Text style={styles.field}>
        <Text style={styles.fieldLabel}>Descubridor: </Text>{descubridor}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', borderRadius: 10, padding: 16,
    marginHorizontal: 16, marginVertical: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15, shadowRadius: 4, elevation: 3,
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 80, height: 80, backgroundColor: '#f0f0f0',
    borderWidth: 1, borderColor: '#999',
    position: 'relative', overflow: 'hidden', marginBottom: 10,
  },
  diagonal: {
    position: 'absolute', width: 120, height: 2,
    backgroundColor: '#999', left: -20, top: 39,
  },
  diagonalA: { transform: [{ rotate: '45deg' }] },
  diagonalB: { transform: [{ rotate: '-45deg' }] },
  playButton: {
    backgroundColor: '#2196F3', paddingVertical: 8,
    paddingHorizontal: 16, borderRadius: 6, marginBottom: 10,
  },
  playButtonText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  field: { fontSize: 15, color: '#333', marginVertical: 2, textAlign: 'center' },
  fieldLabel: { fontWeight: 'bold', color: '#555' },
});