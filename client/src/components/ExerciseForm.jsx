import { useState } from 'react';
import { Link } from 'react-router-dom';

const empty = {
  name: '', type: 'Cardio', level: 'Beginner',
  caloriesPerMinute: '', durationMin: '', targetMuscle: '',
};

// Shared by "Add exercise" and "Edit exercise".
// onSubmit receives the cleaned data and may throw an Error with a message to show.
function ExerciseForm({ title, submitLabel, initialValues, onSubmit }) {
  const [form, setForm] = useState({ ...empty, ...initialValues });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        type: form.type,
        level: form.level,
        targetMuscle: form.targetMuscle.trim(),
        caloriesPerMinute: Number(form.caloriesPerMinute),
        durationMin: Number(form.durationMin),
      });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <section className="scene" aria-label={title}>
      <div className="tile-grid" aria-hidden="true"></div>

      <div className="auth-card calc-card">
        <div className="content">
          <h2>{title}</h2>

          <form className="form" onSubmit={handleSubmit}>
            <div className="inputBox">
              <input name="name" type="text" required minLength="2" maxLength="60" placeholder=" "
                     value={form.name} onChange={handleChange} />
              <i>Name</i>
            </div>

            <div className="inputBox">
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="Cardio">Cardio</option>
                <option value="Strength">Strength</option>
                <option value="Flexibility">Flexibility</option>
              </select>
              <i>Type</i>
            </div>

            <div className="inputBox">
              <select name="level" value={form.level} onChange={handleChange}>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <i>Level</i>
            </div>

            <div className="inputBox">
              <input name="caloriesPerMinute" type="number" required min="1" max="50" step="any" placeholder=" "
                     value={form.caloriesPerMinute} onChange={handleChange} />
              <i>Calories per minute (1-50)</i>
            </div>

            <div className="inputBox">
              <input name="durationMin" type="number" required min="1" max="300" placeholder=" "
                     value={form.durationMin} onChange={handleChange} />
              <i>Suggested minutes (1-300)</i>
            </div>

            <div className="inputBox">
              <input name="targetMuscle" type="text" required maxLength="40" placeholder=" "
                     value={form.targetMuscle} onChange={handleChange} />
              <i>Target muscle</i>
            </div>

            <div className="links">
              <span></span>
              <Link to="/">Cancel</Link>
            </div>

            <div className="inputBox">
              <input type="submit" value={busy ? 'Saving...' : submitLabel} disabled={busy} />
            </div>
          </form>

          <p className="notice error" role="alert">{error}</p>
        </div>
      </div>
    </section>
  );
}

export default ExerciseForm;
