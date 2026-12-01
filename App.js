import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  ActivityIndicator, 
  Alert,
  SafeAreaView,
  Platform
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// ==================== Configuración de API ====================
const XENO_CANTO_KEY = '80b40e6fcd51c601b87fd24c7db8093a47bdb718'; 

// Sin barra final para evitar dobles barras al concatenar
const CORS_PROXY_URL = 'https://actividad5.06182151.workers.dev';

// ==================== Pantalla de inicio ====================
function InicioScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [carnet, setCarnet] = useState('');

  const handleCargar = () => {
    if (!nombre || !carnet) {
      Alert.alert("Aviso", "Por favor ingresa tu nombre y número de carnet.");
      return;
    }
    navigation.navigate('Aves');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inicioContainer}>
        <Text style={styles.tituloInicio}>Inicio</Text>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Nombre Completo</Text>
          <TextInput style={styles.input} placeholder="Ej. Juan Pérez" value={nombre} onChangeText={setNombre} />
          <Text style={styles.label}>Número de Carnet</Text>
          <TextInput style={styles.input} placeholder="Ej. 12345678" value={carnet} onChangeText={setCarnet} keyboardType="numeric" />
        </View>
        <TouchableOpacity style={styles.botonCargar} onPress={handleCargar}>
          <Text style={styles.textoBoton}>Cargar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ==================== Pantalla de aves ====================
function AvesScreen() {
  const [aves, setAves] = useState([]);
  const [cargando, setCargando] = useState(true);

  const fetchAves = async () => {
    const query = encodeURIComponent('cnt:"guatemala" grp:birds');
    const apiV3Url = `https://xeno-canto.org/api/3/recordings?query=${query}&key=${XENO_CANTO_KEY}`;

    let finalUrl;
    if (Platform.OS === 'web') {
      // Construcción garantizada: /?url=<URL_ENCODED>
      finalUrl = `${CORS_PROXY_URL}/?url=${encodeURIComponent(apiV3Url)}`;
    } else {
      finalUrl = apiV3Url;
    }

    console.log('🔗 URL final solicitada:', finalUrl);
    console.log('📱 Plataforma:', Platform.OS);

    try {
      const response = await fetch(finalUrl);
      
      console.log('📡 Status HTTP:', response.status);
      console.log('📡 Headers Content-Type:', response.headers.get('content-type'));

      if (!response.ok) {
        const text = await response.text();
        console.error('❌ Respuesta no OK. Cuerpo (primeros 300 chars):', text.substring(0, 300));
        throw new Error(`HTTP ${response.status}: ${text.substring(0, 100)}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('❌ La respuesta NO es JSON. Cuerpo:', text.substring(0, 300));
        throw new Error('La respuesta no es JSON válido. Revisa el proxy.');
      }

      const json = await response.json();
      console.log('✅ JSON recibido. Claves:', Object.keys(json));
      console.log('✅ ¿Tiene recordings?', json.recordings ? `Sí, ${json.recordings.length} registros` : 'No');

      if (json.recordings) {
        setAves(json.recordings);
      } else {
        setAves([]);
      }
    } catch (error) {
      console.error('❌ Error en fetchAves:', error);
      Alert.alert("Error de carga", `No se pudieron obtener los datos: ${error.message}`);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    fetchAves();
  }, []);

  const renderItem = ({ item }) => {
    const iniciales = item.en ? item.en.substring(0, 2).toUpperCase() : '?';
    return (
      <View style={styles.card}>
        <View style={styles.imagenContainer}>
          <View style={styles.placeholderImagen}>
            <Text style={styles.textoPlaceholder}>{iniciales}</Text>
          </View>
          <TouchableOpacity style={styles.botonAudio} onPress={() => Alert.alert("Audio", "Función en desarrollo")}>
             <Text style={styles.iconoAudio}>▶</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.textoInfo}><Text style={styles.negrita}>Familia/Especie:</Text> {item.gen} {item.sp}</Text>
          <Text style={styles.textoInfo}><Text style={styles.negrita}>Nombre:</Text> {item.en}</Text>
          <Text style={styles.textoInfo}><Text style={styles.negrita}>Ubicación:</Text> {item.cnt} - {item.loc}</Text>
          <Text style={styles.textoInfo}><Text style={styles.negrita}>Describidor:</Text> {item.rec} ({item.type})</Text>
        </View>
      </View>
    );
  };

  if (cargando) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando aves de Guatemala...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerAves}>
        <Text style={styles.tituloHeader}>Aves de Guatemala</Text>
      </View>
      <FlatList
        data={aves}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={<Text style={styles.vacio}>No se encontraron aves.</Text>}
      />
    </SafeAreaView>
  );
}

// ==================== Navegación ====================
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={InicioScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Aves" component={AvesScreen} options={{ title: 'Aves de Guatemala', headerStyle: { backgroundColor: '#f4511e' }, headerTintColor: '#fff' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==================== Estilos ====================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inicioContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  tituloInicio: { fontSize: 40, fontWeight: 'bold', marginBottom: 50 },
  formContainer: { width: '100%', marginBottom: 30 },
  label: { fontSize: 14, color: '#333', marginBottom: 5, marginLeft: 5, fontWeight: '600' },
  input: { height: 50, borderColor: '#ccc', borderWidth: 1, borderRadius: 8, paddingHorizontal: 15, marginBottom: 20, backgroundColor: '#f9f9f9' },
  botonCargar: { backgroundColor: '#000', paddingVertical: 15, paddingHorizontal: 60, borderRadius: 8 },
  textoBoton: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  headerAves: { backgroundColor: '#f4511e', padding: 15, alignItems: 'center' },
  tituloHeader: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  listaContainer: { padding: 10 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 10, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: '#eee', shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  imagenContainer: { marginRight: 15, alignItems: 'center', justifyContent: 'center' },
  placeholderImagen: { width: 80, height: 80, backgroundColor: '#e1e1e1', justifyContent: 'center', alignItems: 'center', borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
  textoPlaceholder: { fontSize: 24, fontWeight: 'bold', color: '#888' },
  botonAudio: { marginTop: 5, backgroundColor: '#ddd', padding: 5, borderRadius: 5, width: '100%', alignItems: 'center' },
  iconoAudio: { fontSize: 16 },
  infoContainer: { flex: 1, justifyContent: 'center' },
  textoInfo: { fontSize: 14, marginBottom: 4, color: '#333' },
  negrita: { fontWeight: 'bold' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  vacio: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#666' },
});