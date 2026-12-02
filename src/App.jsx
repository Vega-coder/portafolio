import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PortfolioLayout from './components/layout/PortfolioLayout';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route index element={<Home />} />
          <Route path="sobre-mi" element={<Home initialSection="about-me" />} />
          <Route path="proyectos" element={<Home initialSection="projects" />} />
          <Route path="habilidades" element={<Home initialSection="skills" />} />
          <Route path="contacto" element={<Home initialSection="contact" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
