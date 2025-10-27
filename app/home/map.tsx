import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, ActivityIndicator } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../services/firebaseConfig";

interface Incidente {
  id: string;
  tipo: string;
  descripcion: string;
  lat: number;
  lng: number;
}

export default function MapScreen() {
  const [incidentes, setIncidentes] = useState<Incidente[]>([]);
  const [loading, setLoading] = useState(true);

  const cargarIncidentes = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "incidentes"));
      const lista: Incidente[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        lista.push({
          id: doc.id,
          tipo: data.tipo,
          descripcion: data.descripcion,
          lat: data.lat,
          lng: data.lng,
        });
      });
      setIncidentes(lista);
    } catch (error) {
      console.error("Error al cargar incidentes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarIncidentes();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Cargando incidentes...</Text>
      </View>
    );
  }

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: -15.8402, // Puno por defecto
        longitude: -70.0219,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      }}
    >
      {incidentes.map((incidente) => (
        <Marker
          key={incidente.id}
          coordinate={{ latitude: incidente.lat, longitude: incidente.lng }}
          title={incidente.tipo}
          description={incidente.descripcion}
          pinColor="#ff0000"
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
