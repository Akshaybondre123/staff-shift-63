import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import BranchDetails from './pages/BranchDetails';
import Reports from './pages/Reports';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/branch-details" element={<BranchDetails />} />
        <Route path="/branch-details/:branchId" element={<BranchDetails />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </div>
  );
}

export default App;