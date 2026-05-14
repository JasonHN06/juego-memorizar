import { ReactNode, useEffect, useMemo, useState } from "react";
import { TarjetaItem, Valor } from "../models/tarjeta";
import { JuegoItem, Resultado } from "../models/juego";
import { JuegoContext } from "../context/JuegoContext";

type Props = { children: ReactNode };

function tiempoTranscurrido() {
  const i = new Date();
  return i.toLocaleString();
}

function barajar<T>(arr: T[]) {
  const baraja = [...arr];
  for (let i = baraja.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [baraja[i], baraja[j]] = [baraja[j], baraja[i]];
  }
  return baraja;
}

function mazo(randomize: boolean): TarjetaItem[] {
  const values: Valor[] = ["A", "B", "C", "D", "A", "B", "C", "D"];
  const finalValues = randomize ? barajar(values) : values;

  return finalValues.map((v, idx) => ({
    id: String(idx + 1),
    valor: v,
    volteada: false,
    concuerda: false,
  }));
}

export default function GameProvider({ children }: Props) {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [cards, setCards] = useState<TarjetaItem[]>(() => mazo(true));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [history, setHistory] = useState<JuegoItem[]>([]);

  function startGame() {
    setStarted(true);
    setFinished(false);
    setMessage(null);

    setSelectedIds([]);
    setCards(mazo(true));
  }

  function endGame(result: Resultado, msg: string) {
    setFinished(true);
    setMessage(msg);

    setGamesPlayed((p) => p + 1);
    setHistory((prev) => [
      {
        id: String(prev.length + 1),
        resultado: result,
        tiempo: tiempoTranscurrido(),
      },
      ...prev,
    ]);
  }

  function flipCard(id: string) {
    if (!started) return;
    if (finished) return;
    if (selectedIds.length >= 2) return;

    const card = cards.find((c) => c.id === id);
    if (!card) return;
    if (card.concuerda) return;
    if (card.volteada) return;

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, volteada: true } : c)),
    );

    setSelectedIds((prev) => [...prev, id]);
  }

  useEffect(() => {
    if (finished) return;
    if (selectedIds.length !== 2) return;
    const [aId, bId] = selectedIds;
    const a = cards.find((c) => c.id === aId);
    const b = cards.find((c) => c.id === bId);
    if (!a || !b) return;
    if (a.valor === b.valor) {
      setCards((prev) =>
        prev.map((c) =>
          c.id === aId || c.id === bId ? { ...c, concuerda: true } : c,
        ),
      );
      endGame("Gana", "¡Felicidades, ganaste!");
    } else {
      endGame("Pierde", "Las cartas no concuerdan. ¡Perdistes!");
    }
  }, [selectedIds, finished]);

  const value = useMemo(
    () => ({
      inicio: started,
      final: finished,
      mensaje: message ?? "",
      tarjetas: cards,
      seleccionados: selectedIds,
      partidasJugadas: gamesPlayed,
      historial: history,
      iniciarJuego: startGame,
      voltearTarjeta: flipCard,
    }),
    [started, finished, message, cards, selectedIds, gamesPlayed, history],
  );

  return (
    <JuegoContext.Provider value={value}>{children}</JuegoContext.Provider>
  );
}
