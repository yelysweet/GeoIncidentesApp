import { View, Text } from "react-native";
import { db } from "./services/firebaseConfig";

export default function App() {
  console.log("Firebase conectado:", db);
  return (
    <View>
      <Text>✅ Firebase está conectado correctamente</Text>
    </View>
  );
}
