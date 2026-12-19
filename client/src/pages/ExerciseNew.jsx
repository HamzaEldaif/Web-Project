import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import ExerciseForm from '../components/ExerciseForm';

function ExerciseNew() {
  const navigate = useNavigate();

  async function handleCreate(data) {
    await api.post('/exercises', data);
    navigate('/', { state: { message: 'Exercise added.' } });
  }

  return <ExerciseForm title="Add Exercise" submitLabel="Add exercise" onSubmit={handleCreate} />;
}

export default ExerciseNew;
