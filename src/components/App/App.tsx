
import { useState } from "react";
import styles from "./App.module.css";

import CafeInfo from "../CafeInfo/CafeInfo";
import VoteOptions from "../VoteOptions/VoteOptions";
import VoteStats from "../VoteStats/VoteStats";
import Notification from "../Notification/Notification";

import type { Votes, VoteType } from "../../types/votes";

export default function App() {
  const [votes, setVotes] = useState<Votes>({ good: 0, neutral: 0, bad: 0 });

  const handleVote = (vote: VoteType) => {
    setVotes((prev) => ({ ...prev, [vote]: prev[vote] + 1 }));
  };

  const handleReset = () => {
    setVotes({ good: 0, neutral: 0, bad: 0 });
  };

  const totalVotes = votes.good + votes.neutral + votes.bad;
  const canReset = totalVotes > 0;

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions onVote={handleVote} onReset={handleReset} canReset={canReset} />
      {totalVotes > 0 ? <VoteStats votes={votes} /> : <Notification />}
    </div>
  );
}
