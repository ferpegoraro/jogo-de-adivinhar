import style from "./app.module.css";
import { useEffect, useState } from "react";
import { WORDS } from "./utils/word";
import type { Challenge } from "./utils/word";

import { Header } from "./components/Header";
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { LettersUsed } from "./components/LettersUsed";
import type { LetterUserProps } from "./components/LettersUsed";

export function App() {
  const [score, setScore] = useState(0);
  const [letter, setLetter] = useState<string>("");
  const [challeng, setChalleng] = useState<Challenge | null>(null);
  const [lettersUsed, setLettersUsed] = useState<LetterUserProps[]>([]);

  const attempt_margin = 5;

  function handleRestartGame() {
    alert("Reiniciar o jogo!");
  }

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length);
    const randomWord = WORDS[index];

    setChalleng(randomWord);

    setScore(0);
    setLetter("");
    setLettersUsed([]);
  }

  function handleConfirm() {
    if (!challeng) {
      const isConfirm = window.confirm("Jogo encerrado! Deseja reiniciar?");
      if (isConfirm) {
        startGame();
      }
      return;
    }

    if (!letter.trim()) {
      return alert("Por favor, insira uma letra");
    }

    const value = letter.toUpperCase();

    const exists = lettersUsed.find(
      (used) => used.value.toUpperCase() === value
    );
    if (exists) {
      return alert("Letra já utilizada");
    }

    const hits = challeng.word
      .split("")
      .filter((char) => char === value).length;

    const correct = hits > 0;
    const currentScore = score + hits;

    setLettersUsed((prev) => [...prev, { value, correct }]);
    setScore(currentScore);
    setLetter("");
  }

  useEffect(() => {
    startGame();
  }, []);

  useEffect(() => {
    if (!challeng) {
      return;
    }

    setTimeout(() => {
      if (score === challeng.word.length) {
        alert("Parabéns! Você venceu!");
      }

      if (lettersUsed.length === challeng.word.length + attempt_margin) {
        alert("Game Over!");
      }
    }, 200);
  }, [score, lettersUsed.length]);

  if (!challeng) {
    return;
  }

  return (
    <div className={style.container}>
      <main>
        <Header
          current={lettersUsed.length}
          max={challeng.word.length + attempt_margin}
          onRestart={handleRestartGame}
        />
        <Tip tip={challeng.tip} />
        <div className={style.word}>
          {challeng.word.split("").map((letter, index) => {
            const letterUsed = lettersUsed.find(
              (used) => used.value.toUpperCase() === letter.toUpperCase()
            );
            return (
              <Letter
                key={index}
                value={letterUsed?.value}
                color={letterUsed?.correct ? "correct" : "default"}
              />
            );
          })}
        </div>

        <h4>Palpite</h4>
        <div className={style.guess}>
          <Input
            autoFocus
            maxLength={1}
            placeholder="?"
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
          />
          <Button title="Confirmar" onClick={handleConfirm} />
        </div>

        <LettersUsed data={lettersUsed} />
      </main>
    </div>
  );
}
