import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, StyleSheet, Alert, RefreshControl,
} from 'react-native';
import AveCard from '../components/AveCard';

const API_URL = 'https://xeno-canto.org/api/2/recordings?query=cnt:guatemala';

export default function AvesScreen({ route }) {
  const { nombre, carnet } = route.params || {};
  const [aves, setAves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAves = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      if (data.recordings && data.recordings.length > 0) {
        // Limitamos a 30 para que la lista sea rápida y fluida
        setAves(data.recordings.slice(0, 30));
      } else {
        Alert.alert('Sin datos', 'No se encontraron aves de Guatemala.');
      }
    } catch (error) {
      Alert.alert('Error de Red', 'No se pudo conectar con la API. Verifique su conexión a internet.');
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchAves(); }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Cargando aves de Guatemala...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Estudiante: {nombre} | Carnet: {carnet}</Text>
      </View>
      <FlatList
        data={aves}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => <AveCard ave={item} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => { setRefreshing(true); fetchAves(); }}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0' },
  infoBar: { backgroundColor: '#4CAF50', paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
  infoText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' },
  loadingText: { marginTop: 12, fontSize: 16, color: '#666' },
  listContent: { paddingVertical: 10 },
});