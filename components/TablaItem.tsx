import { View, StyleSheet, FlatList } from "react-native";
import React, { useContext } from "react";
import { JuegoContext } from "../context/JuegoContext";
import TarjetaItem from "./TarjetaItem";

export default function TablaItem() {
  const { tarjetas, voltearTarjeta, inicio, final, seleccionados } =
    useContext(JuegoContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={tarjetas}
        keyExtractor={(item) => item.id}
        numColumns={4}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TarjetaItem
            tarjeta={item}
            deshabilitada={!inicio || final || seleccionados.length >= 2}
            onClick={() => voltearTarjeta(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#111827",
    padding: 10,
    borderRadius: 20,
  },
});
