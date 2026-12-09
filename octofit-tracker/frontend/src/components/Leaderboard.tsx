import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

type LeaderboardEntry = {
  teamName: string;
  totalPoints: number;
  rank: number;
};

type LeaderboardResponse = { leaderboard: LeaderboardEntry[] };

export default function Leaderboard() {
  const { data, loading, error } = useApiResource<LeaderboardResponse>('/api/leaderboard');
  const leaderboard = data?.leaderboard ?? [];

  return (
    <CapabilityCard title="Leaderboard" description="Compare team point totals.">
      {loading ? <p role="status">Loading leaderboard...</p> : error ? (
        <p role="alert">Unable to load leaderboard: {error}</p>
      ) : leaderboard.length === 0 ? (
        <p>No leaderboard rankings yet.</p>
      ) : (
        <ol className="list-group list-group-numbered">
          {leaderboard.map((entry) => (
            <li className="list-group-item d-flex justify-content-between" key={`${entry.rank}-${entry.teamName}`}>
              <span>{entry.teamName} (rank {entry.rank})</span>
              <strong>{entry.totalPoints} points</strong>
            </li>
          ))}
        </ol>
      )}
    </CapabilityCard>
  );
}
