import { Pressable, Text, View, StyleSheet } from "react-native";
import { TarjetaItem } from "../models/tarjeta";

type Props = {
  tarjeta: TarjetaItem;
  deshabilitada: boolean;
  onClick: () => void;
};

export default function TarjetaItems({
  tarjeta,
  deshabilitada,
  onClick,
}: Props) {
  const mostrarValor = tarjeta.volteada || tarjeta.concuerda;

  return (
    <Pressable
      onPress={onClick}
      disabled={deshabilitada}
      style={styles.wrapper}
    >
      <View
        style={[
          styles.card,
          mostrarValor ? styles.cardOpen : styles.cardClosed,
        ]}
      >
        <Text style={styles.text}>{mostrarValor ? tarjeta.valor : "★"}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "25%",
    padding: 8,
  },
  card: {
    height: 75,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  cardClosed: {
    backgroundColor: "#1E293B",
  },
  cardOpen: {
    backgroundColor: "#3B82F6",
  },
  text: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFF",
  },
});
