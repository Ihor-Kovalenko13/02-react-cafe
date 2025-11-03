import styles from "./VoteOptions.module.css";

interface VoteOptionsProps {
  onVote: (vote: "good" | "neutral" | "bad") => void;
  onReset: () => void;
  canReset: boolean;
}

export default function VoteOptions({ onVote, onReset, canReset }: VoteOptionsProps) {
  return (
    <div className={styles.container}>
      <button className={styles.button} onClick={() => onVote("good")}>
        Good
      </button>
      <button className={styles.button} onClick={() => onVote("neutral")}>
        Neutral
      </button>
      <button className={styles.button} onClick={() => onVote("bad")}>
        Bad
      </button>
      {canReset && (
        <button className={`${styles.button} ${styles.reset}`} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}