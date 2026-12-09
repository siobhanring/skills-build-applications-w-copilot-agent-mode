import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

type WorkoutSuggestion = {
  title: string;
  focus?: string;
  reason?: string;
};

type WorkoutResponse = { suggestions: WorkoutSuggestion[] };
const userEmail = 'mona@example.com';

export default function Workouts() {
  const path = `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`;
  const { data, loading, error } = useApiResource<WorkoutResponse>(path);
  const suggestions = data?.suggestions ?? [];

  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
      {loading ? <p role="status">Loading workout suggestions...</p> : error ? (
        <p role="alert">Unable to load workout suggestions: {error}</p>
      ) : suggestions.length === 0 ? (
        <p>No workout suggestions yet.</p>
      ) : (
        <ul className="list-group">
          {suggestions.map((suggestion, index) => (
            <li className="list-group-item" key={`${suggestion.title}-${index}`}>
              <strong>{suggestion.title}</strong>
              {suggestion.focus && <div>Focus: {suggestion.focus}</div>}
              {suggestion.reason && <p className="mb-0">{suggestion.reason}</p>}
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
