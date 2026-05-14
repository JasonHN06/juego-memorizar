import { View, Text, StyleSheet, Alert, Pressable } from "react-native";
import React, { useContext, useEffect } from "react";
import { JuegoContext } from "../context/JuegoContext";
import TablaItem from "./TablaItem";
import HistorialItem from "./HistorialItem";

export default function JuegoItem() {
  const { iniciarJuego, inicio, mensaje } = useContext(JuegoContext);

  useEffect(() => {
    if (!mensaje) return;
    Alert.alert("Estado de la partida", mensaje);
  }, [mensaje]);

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>Mini Juego</Text>
      <Text style={styles.h1}>Tarjetas de Memoria</Text>
      <Pressable style={styles.button} onPress={iniciarJuego}>
        <Text style={styles.buttonText}>
          {inicio ? "Jugar otra vez" : "Comenzar"}
        </Text>
      </Pressable>
      <TablaItem />
      <HistorialItem />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 60,
    backgroundColor: "#0F172A",
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 14,
    marginBottom: 4,
    letterSpacing: 1,
  },
  h1: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#3B82F6",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 24,
    elevation: 5,
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
  },
});
