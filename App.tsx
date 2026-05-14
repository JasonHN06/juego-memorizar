import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import JuegoProvider from "./providers/JuegoProvider";
import JuegoItem from "./components/JuegoItem";

export default function App() {
  return (
    <JuegoProvider>
      <JuegoItem />
    </JuegoProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
