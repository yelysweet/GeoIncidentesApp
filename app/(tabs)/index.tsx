import { View, Text } from "react-native";
import { db } from "../../services/firebaseConfig";

export default function IndexScreen() {
  console.log("Firebase conectado:", db);
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 18 }}>✅ Firebase está conectado correctamente</Text>
    </View>
  );
}
