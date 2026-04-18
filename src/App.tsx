/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Companies from './pages/Companies';
import CompanyDetail from './pages/CompanyDetail';
import SkillSetComparison from './pages/SkillSetComparison';
import HiringRoundsHome from './pages/HiringRoundsHome';
import InnovXHome from './pages/InnovXHome';

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50 font-sans text-gray-900">
        <Sidebar />
        <main className="ml-64 flex-1 p-8 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/companies/:companyId/*" element={<CompanyDetail />} />
            <Route path="/skill-sets" element={<SkillSetComparison />} />
            <Route path="/hiring-rounds" element={<HiringRoundsHome />} />
            <Route path="/innovx" element={<InnovXHome />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

