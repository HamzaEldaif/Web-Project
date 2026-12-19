import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Calculator from './pages/Calculator';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import ExerciseNew from './pages/ExerciseNew';
import ExerciseEdit from './pages/ExerciseEdit';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/exercises/new"
          element={<ProtectedRoute><ExerciseNew /></ProtectedRoute>}
        />
        <Route
          path="/exercises/:id/edit"
          element={<ProtectedRoute><ExerciseEdit /></ProtectedRoute>}
        />
        <Route path="*" element={<main className="page"><h1>Page not found</h1></main>} />
      </Routes>
    </>
  );
}

export default App;
