import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import PrescriptionAnalyzer from './pages/PrescriptionAnalyzer';
import PatientProfile from './pages/PatientProfile';
import DrugDatabase from './pages/DrugDatabase';
import { PatientProvider } from './context/PatientContext';
import { DrugProvider } from './context/DrugContext';

function App() {
  return (
    <DrugProvider>
      <PatientProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Header />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/analyze" element={<PrescriptionAnalyzer />} />
                <Route path="/patient" element={<PatientProfile />} />
                <Route path="/drugs" element={<DrugDatabase />} />
              </Routes>
            </main>
          </div>
        </Router>
      </PatientProvider>
    </DrugProvider>
  );
}

export default App;