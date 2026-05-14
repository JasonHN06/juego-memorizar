export type Resultado = "Gana" | "Pierde";

export type JuegoItem = {
  id: string;
  resultado: Resultado;
  tiempo: string;
};
