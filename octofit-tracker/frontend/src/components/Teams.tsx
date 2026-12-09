import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

type Team = {
  _id?: string;
  name: string;
  mascot?: string;
  members: string[];
};

type TeamsResponse = { teams: Team[] };

export default function Teams() {
  const { data, loading, error } = useApiResource<TeamsResponse>('/api/teams');
  const teams = data?.teams ?? [];

  return (
    <CapabilityCard title="Teams" description="Manage teams and members.">
      {loading ? <p role="status">Loading teams...</p> : error ? (
        <p role="alert">Unable to load teams: {error}</p>
      ) : teams.length === 0 ? (
        <p>No teams yet.</p>
      ) : (
        <ul className="list-group">
          {teams.map((team, index) => (
            <li className="list-group-item" key={team._id ?? `${team.name}-${index}`}>
              <strong>{team.name}</strong>
              {team.mascot && <span> — Mascot: {team.mascot}</span>}
              <div>{team.members.length} members</div>
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
