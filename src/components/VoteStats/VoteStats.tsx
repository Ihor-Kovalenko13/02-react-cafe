import styles from "./VoteStats.module.css";
import type { Votes } from "../../types/votes";

interface VoteStatsProps {
  votes: Votes;
}

export default function VoteStats({ votes }: VoteStatsProps) {
  return (
    <div className={styles.container}>
      <p className={styles.stat}>Good: {votes.good}</p>
      <p className={styles.stat}>Neutral: {votes.neutral}</p>
      <p className={styles.stat}>Bad: {votes.bad}</p>
    </div>
  );
}