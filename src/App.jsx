import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar       from './components/layout/Navbar';
import Footer       from './components/layout/Footer';
import FloatingCall from './components/layout/FloatingCall';
import Home         from './pages/Home';
import Privacy      from './pages/Privacy';
import Disclaimer   from './pages/Disclaimer';
import './styles/globals.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/privacy"    element={<Privacy />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
      </Routes>
      <Footer />
      <FloatingCall />
    </BrowserRouter>
  );
}
