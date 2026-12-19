import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/useAuth';
import ExerciseForm from '../components/ExerciseForm';

function ExerciseEdit() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  // Remember which id the result belongs to, so a stale result is never shown.
  const [loaded, setLoaded] = useState({ id: null, exercise: null, error: '' });

  useEffect(() => {
    let cancelled = false;
    api.get(`/exercises/${id}`)
      .then((data) => { if (!cancelled) setLoaded({ id, exercise: data.exercise, error: '' }); })
      .catch((error) => { if (!cancelled) setLoaded({ id, exercise: null, error: error.message }); });
    return () => { cancelled = true; };
  }, [id]);

  async function handleUpdate(data) {
    await api.put(`/exercises/${id}`, data);
    navigate('/', { state: { message: 'Exercise updated.' } });
  }

  if (loaded.id !== id) {
    return <main className="page"><p role="status">Loading exercise...</p></main>;
  }
  if (loaded.error) {
    return (
      <main className="page">
        <p className="home-banner error" role="alert">{loaded.error}</p>
        <Link to="/">Back to exercises</Link>
      </main>
    );
  }
  // Courtesy check for the interface. The server rejects non-owners anyway.
  if (loaded.exercise.owner?.id !== user.id) {
    return (
      <main className="page">
        <p className="home-banner error" role="alert">You can only edit your own exercises.</p>
        <Link to="/">Back to exercises</Link>
      </main>
    );
  }

  return (
    <ExerciseForm
      title="Edit Exercise"
      submitLabel="Save changes"
      initialValues={loaded.exercise}
      onSubmit={handleUpdate}
    />
  );
}

export default ExerciseEdit;
