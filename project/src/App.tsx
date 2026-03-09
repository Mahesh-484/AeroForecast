import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CloudSun } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import Home from './pages/Home';
import Medical from './pages/Medical';
import AgriCare from './pages/AgriCare';
import SOS from './pages/SOS';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen dark:bg-gray-900 transition-colors duration-200">
          <header className="bg-white/90 dark:bg-gray-800/90 shadow-md backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
              <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-700 dark:text-blue-400">
                <CloudSun size={32} />
                <span>AERO FORECAST</span>
              </Link>
            </div>
          </header>

          <Routes>
            <Route path="/" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/medical" element={<Medical />} />
            <Route path="/agri-care" element={<AgriCare />} />
            <Route path="/sos" element={<SOS />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;