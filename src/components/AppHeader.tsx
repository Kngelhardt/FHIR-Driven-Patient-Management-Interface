import { Link } from 'react-router-dom';
import './AppHeader.css';

export const AppHeader = () => {
    return (
        <header className="app-header">
            <h1>FHIR Patient Management</h1>
            <Link to="/patients">Patients</Link>
        </header>
    );
};