import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import { PatientList } from './components/PatientList'
import { PatientDetail } from './components/PatientDetail'
import { AppHeader } from './components/AppHeader';
import { PatientProvider } from './contexts/PatientProvider';

function App() {
  return (
    <>
      <Router>
        <AppHeader />
        <main>
          <PatientProvider>
            <Routes>
              <Route path="/" element={<Navigate to="/patients" replace />} />
              <Route path="/patients" element={<PatientList />} />
              <Route path="/patients/:id" element={<PatientDetail />} />
            </Routes>
          </PatientProvider>
        </main>
      </Router>
    </>
  )
}

export default App
