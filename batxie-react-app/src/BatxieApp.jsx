
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const puzzles = [
  {
    id: 1,
    question: "¿Qué se esconde en este cifrado César (-3)?\n'Brx duh wkh ihpereb'",
    answer: "you are the femboy",
    reveal: "Y",
  },
  {
    id: 2,
    question: "Descifra este Vigenère con clave 'GATO':\n'LXFOPVEFRNHR'",
    answer: "attackatdawn",
    reveal: "O",
  },
  {
    id: 3,
    question: "Hexadecimal: ¿Qué dice este código?\n'49 20 61 6d 20 66 65 6d 62 6f 79'",
    answer: "i am femboy",
    reveal: "S",
  },
  {
    id: 4,
    question: "Usa el cifrado de Bill Cipher (Gravity Falls):\n⍑ᒷ ∷╎リリ ᒲᓭ ⚍リᒷ∷",
    answer: "this is your test",
    reveal: "O",
  },
  {
    id: 5,
    question: "¿Qué palabra oculta hay en este anagrama?\n'MY ELF BOY'",
    answer: "femboyly",
    reveal: "Y",
  },
  {
    id: 6,
    question: "Vuelve a traducir César (-1):\n'Zpv ibwf dpnqmfufe uif mbtu sjeemf'",
    answer: "you have completed the last riddle",
    reveal: "!",
  },
];

export default function BatxieApp() {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
  const [letters, setLetters] = useState([]);
  const [error, setError] = useState("");

  const current = puzzles[step];

  const checkAnswer = () => {
    if (input.toLowerCase().trim() === current.answer.toLowerCase()) {
      setLetters([...letters, current.reveal]);
      setInput("");
      setError("");
      setStep(step + 1);
    } else {
      setError("Incorrecto. Intenta de nuevo.");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-4"
      style={{ backgroundImage: "url('/batxie-bg.jpg')" }}
    >
      <motion.div
        className="max-w-xl w-full space-y-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-center text-white drop-shadow-md">
          El Último Enigma – Batxie
        </h1>

        {step < puzzles.length ? (
          <Card>
            <CardContent className="p-4 space-y-3">
              <p className="text-lg whitespace-pre-wrap">{current.question}</p>
              <Input
                placeholder="Tu respuesta..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <Button onClick={checkAnswer}>Comprobar</Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-4 text-center space-y-2">
              <p className="text-xl font-semibold">
                Has recolectado las letras: {letters.join(" ")}
              </p>
              <p className="text-2xl font-bold">Mensaje final: Yo soy el femboy</p>
              <p className="text-sm text-gray-500">Descifrado por ti. Enhorabuena.</p>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
