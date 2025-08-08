import styles from "./styles.module.css";

import { Letter } from "../Letter";

export type LetterUserProps = {
  value: string;
  correct: boolean;
};

type Pros = {
  data: LetterUserProps[];
};

export function LettersUsed({ data }: Pros) {
  return (
    <div className={styles.lettersUsed}>
      <h5>Letras Utilizadas</h5>

      <div>
        {data.map(({ value, correct }) => (
          <Letter
            key={value}
            value={value}
            size="small"
            color={correct ? "correct" : "wrong"}
          />
        ))}
      </div>
    </div>
  );
}
