import { useState } from 'react';
import { Link } from 'react-router-dom';

function ExerciseCard({ exercise, currentUserId, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const totalCalories = exercise.caloriesPerMinute * exercise.durationMin;
  // Buttons are only a convenience: the server decides who may edit or delete.
  const isOwner = Boolean(currentUserId) && exercise.owner?.id === currentUserId;

  async function handleConfirmDelete() {
    setBusy(true);
    try {
      await onDelete(exercise.id);
    } finally {
      setBusy(false);
      setConfirming(false);
    }
  }

  return (
    <article className="home-card">
      <h3>{exercise.name}</h3>
      <p className="home-meta">{exercise.type} · {exercise.level}</p>
      <ul>
        <li>Target: {exercise.targetMuscle}</li>
        <li>{exercise.caloriesPerMinute} kcal per minute</li>
        <li>Suggested: {exercise.durationMin} min</li>
      </ul>
      <p className="home-total">≈ {totalCalories} kcal</p>
      <p className="home-owner">
        Added by {exercise.owner?.name ?? 'unknown'}{isOwner ? ' (you)' : ''}
      </p>

      {isOwner && !confirming && (
        <div className="home-actions">
          <Link className="home-btn" to={`/exercises/${exercise.id}/edit`}>Edit</Link>
          <button type="button" className="home-btn danger" onClick={() => setConfirming(true)}>
            Delete
          </button>
        </div>
      )}

      {isOwner && confirming && (
        <div className="home-actions" role="group" aria-label="Confirm delete">
          <span className="home-confirm">Delete this exercise?</span>
          <button type="button" className="home-btn danger" onClick={handleConfirmDelete} disabled={busy}>
            {busy ? 'Deleting...' : 'Yes, delete'}
          </button>
          <button type="button" className="home-btn" onClick={() => setConfirming(false)} disabled={busy}>
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}

export default ExerciseCard;
