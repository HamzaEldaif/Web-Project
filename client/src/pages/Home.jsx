import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/useAuth';
import FilterControls from '../components/FilterControls';
import ExerciseCard from '../components/ExerciseCard';
import './Home.css';

function sortExercises(list, sortBy) {
  const copy = [...list];

  if (sortBy === 'caloriesHigh') {
    copy.sort((a, b) => b.caloriesPerMinute - a.caloriesPerMinute);
  } else if (sortBy === 'caloriesLow') {
    copy.sort((a, b) => a.caloriesPerMinute - b.caloriesPerMinute);
  } else {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  }

  return copy;
}

function Home() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Records now come from the API: { status: 'loading' | 'ready' | 'error', exercises, error }
  const [data, setData] = useState({ status: 'loading', exercises: [], error: '' });
  const [reloadKey, setReloadKey] = useState(0);
  // Success/error message (for example after adding or editing an exercise).
  const [banner, setBanner] = useState(
    location.state?.message ? { type: 'success', text: location.state.message } : null
  );

  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    let cancelled = false;
    api.get('/exercises')
      .then((result) => {
        if (!cancelled) setData({ status: 'ready', exercises: result.exercises, error: '' });
      })
      .catch((error) => {
        if (!cancelled) setData({ status: 'error', exercises: [], error: error.message });
      });
    return () => { cancelled = true; };
  }, [reloadKey]);

  // Clear the navigation message so it does not come back after a refresh.
  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  function handleRetry() {
    setData({ status: 'loading', exercises: [], error: '' });
    setReloadKey((key) => key + 1);
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/exercises/${id}`);
      setData((current) => ({
        ...current,
        exercises: current.exercises.filter((exercise) => exercise.id !== id),
      }));
      setBanner({ type: 'success', text: 'Exercise deleted.' });
    } catch (error) {
      setBanner({ type: 'error', text: error.message });
    }
  }

  const exercises = data.exercises;

  const filtered = exercises.filter((exercise) => {
    const matchesSearch = exercise.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesType = typeFilter === 'All' || exercise.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const visibleExercises = sortExercises(filtered, sortBy);

  return (
    <main className="home-page">
      <div className="home-inner">
        <div className="home-title-row">
          <h1>Exercises</h1>
          {user ? (
            <Link className="home-btn primary" to="/exercises/new">Add exercise</Link>
          ) : (
            <p className="home-login-hint">
              <Link to="/login">Log in</Link> to add your own exercises.
            </p>
          )}
        </div>
        <p className="home-intro">
          Browse exercises, search by name, filter by type and sort by calories.
        </p>

        {banner && (
          <p className={`home-banner ${banner.type}`} role={banner.type === 'error' ? 'alert' : 'status'}>
            {banner.text}
          </p>
        )}

        <FilterControls
          searchText={searchText}
          onSearchChange={setSearchText}
          typeFilter={typeFilter}
          onTypeChange={setTypeFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {data.status === 'loading' && (
          <p className="home-empty" role="status">Loading exercises...</p>
        )}

        {data.status === 'error' && (
          <div className="home-empty" role="alert">
            <p>{data.error}</p>
            <button type="button" className="home-btn" onClick={handleRetry}>Try again</button>
          </div>
        )}

        {data.status === 'ready' && (
          <>
            <p className="home-count" role="status">
              Showing {visibleExercises.length} of {exercises.length} exercises
            </p>

            {exercises.length === 0 ? (
              <p className="home-empty">No exercises yet. Be the first to add one.</p>
            ) : visibleExercises.length === 0 ? (
              <p className="home-empty">No exercises match your search.</p>
            ) : (
              <div className="home-grid">
                {visibleExercises.map((exercise) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    currentUserId={user?.id}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default Home;
