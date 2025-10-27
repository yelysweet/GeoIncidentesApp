import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../services/firebaseConfig";
import { useRouter } from "expo-router";

export default function ReportScreen() {
  const router = useRouter();
  const [tipo, setTipo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [ubicacion, setUbicacion] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permiso denegado", "Se necesita permiso de ubicación para registrar incidentes.");
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      setUbicacion({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
      setLoading(false);
    })();
  }, []);

  const guardarIncidente = async () => {
    if (!tipo || !descripcion || !ubicacion) {
      Alert.alert("Error", "Completa todos los campos antes de guardar.");
      return;
    }

    try {
      await addDoc(collection(db, "incidentes"), {
        tipo,
        descripcion,
        lat: ubicacion.latitude,
        lng: ubicacion.longitude,
        fecha: new Date().toISOString(),
      });

      Alert.alert("Éxito", "Incidente registrado correctamente.");
      router.push("/home/map");
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar el incidente.");
      console.error(error);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Cargando ubicación actual...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          ...ubicacion,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={ubicacion}
          draggable
          onDragEnd={(e) => setUbicacion(e.nativeEvent.coordinate)}
        />
      </MapView>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Tipo de incidente (ej. incendio, robo...)"
          value={tipo}
          onChangeText={setTipo}
        />
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Descripción del incidente"
          multiline
          value={descripcion}
          onChangeText={setDescripcion}
        />

        <TouchableOpacity style={styles.button} onPress={guardarIncidente}>
          <Text style={styles.buttonText}>Guardar incidente</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={() => router.push("/home/map")}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  form: {
    position: "absolute",
    bottom: 0,
    backgroundColor: "white",
    padding: 20,
    width: "100%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  cancelButton: {
    marginTop: 8,
    alignItems: "center",
  },
  cancelText: {
    color: "red",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
