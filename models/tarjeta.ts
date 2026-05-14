export type Valor = "A" | "B" | "C" | "D";

export type TarjetaItem = {
  id: string;
  valor: Valor;
  volteada: boolean;
  concuerda: boolean;
};
