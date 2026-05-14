import { createContext } from "react";
import { JuegoItem } from "../models/juego";
import { TarjetaItem } from "../models/tarjeta";

export type JuegoContextType = {
  inicio: boolean;
  final: boolean;
  mensaje: string;
  tarjetas: TarjetaItem[];
  seleccionados: string[];
  partidasJugadas: number;
  historial: JuegoItem[];
  iniciarJuego: () => void;
  voltearTarjeta: (id: string) => void;
};

export const JuegoContext = createContext<JuegoContextType>({
  inicio: false,
  final: false,
  mensaje: "",
  tarjetas: [],
  seleccionados: [],
  partidasJugadas: 0,
  historial: [],
  iniciarJuego: () => {},
  voltearTarjeta: () => {},
});
