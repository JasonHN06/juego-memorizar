import { View, Text, StyleSheet, FlatList } from "react-native";
import React, { useContext } from "react";
import { JuegoContext } from "../context/JuegoContext";

export default function HistorialItem() {
  const { partidasJugadas, historial } = useContext(JuegoContext);

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Historial ({partidasJugadas})</Text>
      {historial.length === 0 ? (
        <Text style={styles.empty}>No has jugado ninguna partida todavía.</Text>
      ) : (
        <FlatList
          data={historial}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View
                style={[
                  styles.status,
                  item.resultado === "Gana" ? styles.win : styles.lose,
                ]}
              />
              <View>
                <Text style={styles.result}>{item.resultado}</Text>
                <Text style={styles.time}>{item.tiempo}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 20,
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 16,
  },
  title: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  empty: {
    color: "#94A3B8",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#1E293B",
  },
  status: {
    width: 12,
    height: 12,
    borderRadius: 20,
    marginRight: 12,
  },
  win: {
    backgroundColor: "#22C55E",
  },
  lose: {
    backgroundColor: "#EF4444",
  },
  result: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
  time: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 2,
  },
});
